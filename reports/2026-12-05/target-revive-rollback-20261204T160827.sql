-- target-revive 롤백 20261204T160827 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ea6cc496-a4bd-4a57-a620-0c7012e84825'::uuid, 'exhausted', 0),
  ('07680ca3-d001-42ff-8e22-ad8f8700b2be'::uuid, 'exhausted', 0),
  ('a4f70f65-e5c0-4f0d-921b-1543acde9f9b'::uuid, 'exhausted', 0),
  ('3138f0ea-78ea-45a5-ad97-8c10f02f3044'::uuid, 'exhausted', 0),
  ('549272a0-c5d5-4d32-844c-5373b7ae9774'::uuid, 'exhausted', 0),
  ('fd2b7783-16cb-4dfa-b0ca-af953652a894'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ea6cc496-a4bd-4a57-a620-0c7012e84825', '07680ca3-d001-42ff-8e22-ad8f8700b2be', 'a4f70f65-e5c0-4f0d-921b-1543acde9f9b', '3138f0ea-78ea-45a5-ad97-8c10f02f3044', '549272a0-c5d5-4d32-844c-5373b7ae9774', 'fd2b7783-16cb-4dfa-b0ca-af953652a894') AND status = 'active';  -- 기대 0
