-- target-revive 롤백 20261223T063834 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('76a6048e-7898-4044-ae87-1375c6e311c5'::uuid, 'exhausted', 1),
  ('fb447a9f-8d11-4dc7-9fd6-19893badf3bd'::uuid, 'exhausted', 1),
  ('4765d36b-eda4-4bbd-b2a0-1fc86f180107'::uuid, 'exhausted', 1),
  ('b5815000-c84b-44db-a250-3b09272a5ae9'::uuid, 'exhausted', 1),
  ('7c7968cf-7e53-47cd-aaed-72f25b4fb112'::uuid, 'exhausted', 0),
  ('fdb1a864-0b5f-4395-96ee-a6e48c492e52'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('76a6048e-7898-4044-ae87-1375c6e311c5', 'fb447a9f-8d11-4dc7-9fd6-19893badf3bd', '4765d36b-eda4-4bbd-b2a0-1fc86f180107', 'b5815000-c84b-44db-a250-3b09272a5ae9', '7c7968cf-7e53-47cd-aaed-72f25b4fb112', 'fdb1a864-0b5f-4395-96ee-a6e48c492e52') AND status = 'active';  -- 기대 0
