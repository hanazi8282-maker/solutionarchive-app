-- target-revive 롤백 20261223T164641 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('3ee0f078-d052-43db-a51a-df8bca20e4dd'::uuid, 'exhausted', 0),
  ('eee9b13e-037d-4ec8-a1d5-ba6d6a6db251'::uuid, 'exhausted', 0),
  ('d320f9d7-0616-4446-b8b9-7cdc6684a48d'::uuid, 'exhausted', 0),
  ('995a69c1-9960-4c33-be98-0faee957319a'::uuid, 'exhausted', 0),
  ('5ad81a47-5d4f-4442-950c-ed484f17aa91'::uuid, 'exhausted', 0),
  ('ec31dbdd-9642-4768-936c-e090f1ed9946'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('3ee0f078-d052-43db-a51a-df8bca20e4dd', 'eee9b13e-037d-4ec8-a1d5-ba6d6a6db251', 'd320f9d7-0616-4446-b8b9-7cdc6684a48d', '995a69c1-9960-4c33-be98-0faee957319a', '5ad81a47-5d4f-4442-950c-ed484f17aa91', 'ec31dbdd-9642-4768-936c-e090f1ed9946') AND status = 'active';  -- 기대 0
