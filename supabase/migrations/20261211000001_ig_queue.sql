-- 승인 예약 발행 큐(v71ey, 남헌 2026-12-11) — PC 업로더가 넣고 Vercel Cron 이 게시한다.
-- RLS 켜고 정책 없음 = service_role 전용. 가역: 20261211000001_ig_queue_rollback.sql
CREATE TABLE IF NOT EXISTS public.ig_queue (
  id                uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  set_name          text        NOT NULL,
  caption           text        NOT NULL,
  images            jsonb       NOT NULL,
  approved_at       timestamptz NOT NULL,
  approved_hash     text        NOT NULL,
  scheduled_at      timestamptz NOT NULL,
  is_ai_generated   boolean     NOT NULL DEFAULT false,
  status            text        NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','processing','done','failed','expired','cancelled')),
  runner            text        CHECK (runner IN ('cloud','pc')),
  media_id          text,
  permalink         text,
  published_at      timestamptz,
  threads_status    text        CHECK (threads_status IN ('attempting','published','failed','unknown')),
  threads_media_id  text,
  threads_permalink text,
  reason            text,
  sensitivity       text        NOT NULL DEFAULT 'internal',
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);
-- 같은 승인 내용이 동시에 두 번 큐에 있거나 이미 올라간 것을 다시 넣는 것을 막는다.
CREATE UNIQUE INDEX IF NOT EXISTS ig_queue_live_hash ON public.ig_queue (approved_hash) WHERE status IN ('queued','processing','done');
ALTER TABLE public.ig_queue ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ig_queue FORCE ROW LEVEL SECURITY;

-- 확인: SELECT relrowsecurity, relforcerowsecurity FROM pg_class WHERE oid = 'public.ig_queue'::regclass;
