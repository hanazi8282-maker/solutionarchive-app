-- target-revive 롤백 20261215T050801 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('168aa141-59f9-4e59-a01d-6aaecd197961'::uuid, 'exhausted', 0),
  ('5f0da99c-e18d-4598-a87f-e713deeba446'::uuid, 'exhausted', 0),
  ('8d6a94c1-734f-4e3f-86cf-6756c7b0c2c8'::uuid, 'exhausted', 1),
  ('2d32a1a5-3d47-4f72-9cfa-f060912542c5'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('168aa141-59f9-4e59-a01d-6aaecd197961', '5f0da99c-e18d-4598-a87f-e713deeba446', '8d6a94c1-734f-4e3f-86cf-6756c7b0c2c8', '2d32a1a5-3d47-4f72-9cfa-f060912542c5') AND status = 'active';  -- 기대 0
