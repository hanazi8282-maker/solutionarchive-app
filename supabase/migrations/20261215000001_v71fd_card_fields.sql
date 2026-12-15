-- v71fd 단계 D·E 결과 저장(추가 전용 새 표 3개, 기존 표·값은 건드리지 않음). 상태: 적용 대기(서브에이전트 작성, 적용은 역할 세션).
-- RLS 켜고 정책 없음 = service_role 전용. 가역: 20261215000001_v71fd_card_fields_rollback.sql
-- card_id = 풀 카드 id(local:slug#idx · nl:… · feed:… · failory:… · cb:…). 같은 카드를 지시문 버전별로 여러 번 쌓을 수 있다(덮어쓰기 없음).

-- D: 칸마다 {v, q(원문 글자 그대로)} 또는 NULL(원문 없음). inferred 는 "추론" — 매칭 점수에 쓰지 않는다.
CREATE TABLE IF NOT EXISTS public.card_fields_v2 (
  card_id      text        NOT NULL,
  d_prompt     text        NOT NULL,
  d_model      text        NOT NULL,
  goal         jsonb, method jsonb, result jsonb, industry jsonb, size jsonb, context jsonb,
  why          jsonb, works_if jsonb, fails_if jsonb,
  scene        jsonb,
  inferred     jsonb       NOT NULL DEFAULT '{}'::jsonb,
  field_status jsonb       NOT NULL DEFAULT '{}'::jsonb,
  fail_same_method_n          integer,
  fail_same_method_rule       text,
  internal_same_method_win_n  integer,   -- 내부 전용
  internal_success_rate       numeric,   -- 내부 전용: 표본이 성공 쪽으로 쏠림, 고객 화면 금지(v71fd §6-4·§12)
  sensitivity  text        NOT NULL DEFAULT 'internal',
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (card_id, d_prompt)
);

-- E-1: 헉 후보(임시). 남헌 판정은 human_* 칸에 나중에 쓴다(AI 값은 그대로 둔다).
CREATE TABLE IF NOT EXISTS public.card_huk_candidates (
  card_id      text        NOT NULL,
  def_version  text        NOT NULL DEFAULT 'huk-definition-v1',
  judge_model  text        NOT NULL,
  huk          boolean     NOT NULL,
  label        text        CHECK (label IS NULL OR label = '헉 후보(임시)'),
  verdict      jsonb       NOT NULL,   -- new_view·concrete·convince·efficient·contrarian·device·live·principle·worst_loss·generic·reason
  human_verdict text,
  human_at     timestamptz,
  sensitivity  text        NOT NULL DEFAULT 'internal',
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (card_id, def_version, judge_model)
);

-- E-2·3: 대조 쌍 판정. source = 'outcome_pairs_repeated'(기존 2,615쌍) | 'new_fail_cards'(단계 C 실패 카드로 만든 쌍).
CREATE TABLE IF NOT EXISTS public.outcome_pair_verdicts (
  pair_id         text        NOT NULL,
  source          text        NOT NULL CHECK (source IN ('outcome_pairs_repeated','new_fail_cards')),
  win_card_id     text        NOT NULL,
  lose_card_id    text        NOT NULL,
  judge_model     text        NOT NULL,
  same_action     boolean     NOT NULL,
  opposite_result boolean     NOT NULL,
  diff_in_source  boolean     NOT NULL,
  verified        boolean     GENERATED ALWAYS AS (same_action AND opposite_result AND diff_in_source) STORED,
  diff            text,
  diff_field      text,
  reason          text,
  sensitivity     text        NOT NULL DEFAULT 'internal',
  created_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (pair_id, judge_model)
);

ALTER TABLE public.card_fields_v2 ENABLE ROW LEVEL SECURITY;      ALTER TABLE public.card_fields_v2 FORCE ROW LEVEL SECURITY;
ALTER TABLE public.card_huk_candidates ENABLE ROW LEVEL SECURITY; ALTER TABLE public.card_huk_candidates FORCE ROW LEVEL SECURITY;
ALTER TABLE public.outcome_pair_verdicts ENABLE ROW LEVEL SECURITY; ALTER TABLE public.outcome_pair_verdicts FORCE ROW LEVEL SECURITY;
REVOKE ALL ON public.card_fields_v2, public.card_huk_candidates, public.outcome_pair_verdicts FROM anon, authenticated;

-- 확인(양성): SELECT relname, relrowsecurity FROM pg_class WHERE relname IN ('card_fields_v2','card_huk_candidates','outcome_pair_verdicts');
-- 확인(음성, 롤백되는 형태): BEGIN; INSERT INTO public.card_huk_candidates(card_id,judge_model,huk,label,verdict) VALUES ('x','m',true,'헉',' {}'); ROLLBACK;  -- CHECK 위반이어야 함
--                          SELECT has_table_privilege('anon','public.card_fields_v2','SELECT');  -- false
