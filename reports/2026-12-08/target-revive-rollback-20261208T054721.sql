-- target-revive 롤백 20261208T054721 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('eaaf2d54-877b-4e5b-80bf-03b5becf0c72'::uuid, 'exhausted', 1),
  ('6d1f7bf2-d055-4808-ab2a-53dcfb1b542e'::uuid, 'exhausted', 1),
  ('de350aba-8ae9-4c91-a7b2-3b22be7c653e'::uuid, 'exhausted', 1),
  ('08a6ce1b-4d65-4c84-b4cf-a8c0aff2307c'::uuid, 'exhausted', 1),
  ('c5bbcfc9-45f0-4f42-af81-310a981409a7'::uuid, 'exhausted', 1),
  ('bfaed419-098e-4b2a-895d-c7429b411ee6'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('eaaf2d54-877b-4e5b-80bf-03b5becf0c72', '6d1f7bf2-d055-4808-ab2a-53dcfb1b542e', 'de350aba-8ae9-4c91-a7b2-3b22be7c653e', '08a6ce1b-4d65-4c84-b4cf-a8c0aff2307c', 'c5bbcfc9-45f0-4f42-af81-310a981409a7', 'bfaed419-098e-4b2a-895d-c7429b411ee6') AND status = 'active';  -- 기대 0
