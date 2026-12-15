-- v71fd 단계 G-4·G-5 — 결론서·메일의 한 번 클릭 응답, 실행 결과 1문항, 무응답 기록, 나쁜 카드 고장 지점.
-- 추가 전용 새 표 3개 + 보기 2개. 기존 표·값은 건드리지 않는다. 상태: 적용 대기(서브에이전트 작성, 적용은 역할 세션).
-- RLS 켜고 정책 없음 = service_role 전용(앱 경로 /d/fb/<token> 이 service_role 로 쓴다). 가역: 20261215000002_v71fd_solution_feedback_rollback.sql
-- 기능 스위치 SOLUTION_FEEDBACK_ENABLED(기본 꺼짐)가 꺼져 있으면 아무 경로도 이 표를 쓰지 않는다.

-- 보낸 묶음 1건 = 1행. token 은 응답 링크에 들어가는 추측 불가 32자리 hex. sent_at 이 NULL 이면 "발송 전"(지금은 전부 이 상태 — 고객 발송 금지).
CREATE TABLE IF NOT EXISTS public.solution_sends (
  id           uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  token        text        NOT NULL UNIQUE CHECK (token ~ '^[0-9a-f]{32}$'),
  company_key  text        NOT NULL,
  channel      text        NOT NULL CHECK (channel IN ('mail','report')),
  compose_ver  text        NOT NULL,          -- 구성 규칙 버전(lib/solution/compose.ts COMPOSE_VERSION)
  huk_card_id  text,                          -- 헉 1장(장면 카드). 없으면 NULL
  basic_card_ids text[]    NOT NULL DEFAULT '{}',
  fix_first    jsonb       NOT NULL DEFAULT '[]'::jsonb,  -- 먼저 고칠 것(기술형) 목록
  sent_at      timestamptz,
  created_at   timestamptz NOT NULL DEFAULT now(),
  sensitivity  text        NOT NULL DEFAULT 'internal'
);

-- 응답. 한 번 클릭 3종(몰랐던 것 / 이미 해 본 것 / 이번 주에 해 볼 것)은 카드마다, 실행 결과 1문항(result)은 묶음마다.
-- 같은 묶음·카드·선택은 한 번만(두 번 눌러도 첫 행 유지 — 덮어쓰기 없음). result 는 여러 번 낼 수 있다(나중 결과 추가).
CREATE TABLE IF NOT EXISTS public.solution_feedback (
  id           bigserial   PRIMARY KEY,
  send_id      uuid        NOT NULL REFERENCES public.solution_sends(id) ON DELETE NO ACTION,
  card_id      text,
  choice       text        NOT NULL CHECK (choice IN ('unknown','tried','will_try','result')),
  result_text  text        CHECK (result_text IS NULL OR char_length(result_text) <= 2000),
  ua_hash      text,                          -- 같은 사람 중복 구분용(원문 UA 는 저장하지 않음)
  created_at   timestamptz NOT NULL DEFAULT now(),
  sensitivity  text        NOT NULL DEFAULT 'internal',
  CHECK ((choice = 'result') = (result_text IS NOT NULL)),
  CHECK (choice = 'result' OR card_id IS NOT NULL)
);
-- result 는 card_id 가 NULL 이라 NULL 끼리 서로 다르게 취급되어 여러 번 들어간다. 부분 색인이 아니라 일반 UNIQUE 인 이유: PostgREST on_conflict 가 부분 색인을 못 쓴다.
ALTER TABLE public.solution_feedback ADD CONSTRAINT solution_feedback_once UNIQUE (send_id, card_id, choice);
CREATE INDEX IF NOT EXISTS solution_feedback_send ON public.solution_feedback (send_id);

-- G-5 나쁜 카드 고장 지점. 같은 카드·회사에 판정자별 1행(AI 값은 남겨 두고 사람이 따로 행을 쓴다).
CREATE TABLE IF NOT EXISTS public.card_failure_points (
  card_id      text        NOT NULL,
  company_key  text        NOT NULL,
  judge        text        NOT NULL,          -- 'rule:v1' | 모델 id | 'human'
  cause        text        NOT NULL CHECK (cause IN ('no_case','wrong_diagnosis','empty_field','search_miss')),
  evidence     jsonb       NOT NULL DEFAULT '{}'::jsonb,
  send_id      uuid        REFERENCES public.solution_sends(id) ON DELETE NO ACTION,
  created_at   timestamptz NOT NULL DEFAULT now(),
  sensitivity  text        NOT NULL DEFAULT 'internal',
  PRIMARY KEY (card_id, company_key, judge)
);

-- 무응답 기록: 보낸 지 7일이 지나도 응답이 0건이면 no_response. 발송 전은 not_sent.
CREATE OR REPLACE VIEW public.solution_send_status WITH (security_invoker = true) AS
SELECT s.id, s.company_key, s.channel, s.sent_at,
       count(f.id) AS responses,
       CASE WHEN s.sent_at IS NULL THEN 'not_sent'
            WHEN count(f.id) > 0 THEN 'responded'
            WHEN s.sent_at < now() - interval '7 days' THEN 'no_response'
            ELSE 'waiting' END AS status
FROM public.solution_sends s LEFT JOIN public.solution_feedback f ON f.send_id = s.id
GROUP BY s.id;

-- 새 사례 후보: 실행 결과 답(result) 과 "이번 주에 해 볼 것"을 누른 카드. 후속 확인 대상 목록.
CREATE OR REPLACE VIEW public.solution_case_candidates WITH (security_invoker = true) AS
SELECT f.id, s.company_key, f.card_id, f.choice, f.result_text, f.created_at
FROM public.solution_feedback f JOIN public.solution_sends s ON s.id = f.send_id
WHERE f.choice IN ('result','will_try');

ALTER TABLE public.solution_sends ENABLE ROW LEVEL SECURITY;      ALTER TABLE public.solution_sends FORCE ROW LEVEL SECURITY;
ALTER TABLE public.solution_feedback ENABLE ROW LEVEL SECURITY;   ALTER TABLE public.solution_feedback FORCE ROW LEVEL SECURITY;
ALTER TABLE public.card_failure_points ENABLE ROW LEVEL SECURITY; ALTER TABLE public.card_failure_points FORCE ROW LEVEL SECURITY;
REVOKE ALL ON public.solution_sends, public.solution_feedback, public.card_failure_points, public.solution_send_status, public.solution_case_candidates FROM anon, authenticated;

-- 확인(양성): SELECT relname, relrowsecurity, relforcerowsecurity FROM pg_class WHERE relname IN ('solution_sends','solution_feedback','card_failure_points');
--            SELECT has_table_privilege('anon','public.solution_feedback','INSERT');  -- false
-- 확인(음성, 롤백되는 형태):
--   BEGIN; INSERT INTO public.solution_sends(token,company_key,channel,compose_ver) VALUES ('NOTHEX','x','mail','g1'); ROLLBACK;            -- CHECK 위반
--   BEGIN; WITH s AS (INSERT INTO public.solution_sends(token,company_key,channel,compose_ver) VALUES (repeat('a',32),'x','mail','g1') RETURNING id)
--          INSERT INTO public.solution_feedback(send_id,card_id,choice) SELECT id,'c','result' FROM s; ROLLBACK;                          -- result 인데 글 없음 → CHECK 위반
--   BEGIN; INSERT INTO public.card_failure_points(card_id,company_key,judge,cause) VALUES ('c','x','human','other'); ROLLBACK;             -- CHECK 위반
