-- target-revive 롤백 20261216T233216 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4e4bbeb0-54a3-4284-832c-854bc5a0b1b6'::uuid, 'exhausted', 0),
  ('db8c14e4-5849-48bf-817a-34360d0b3d2d'::uuid, 'exhausted', 0),
  ('808ff080-a6c4-43e8-8702-905eac147874'::uuid, 'exhausted', 1),
  ('aed2c823-e9d7-4617-ab35-f89d04ab15e3'::uuid, 'exhausted', 0),
  ('e866ee52-172f-4a9c-b445-5293f4605e7e'::uuid, 'exhausted', 1),
  ('f4513f9b-b23d-4626-90b0-4ff4b708c89c'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4e4bbeb0-54a3-4284-832c-854bc5a0b1b6', 'db8c14e4-5849-48bf-817a-34360d0b3d2d', '808ff080-a6c4-43e8-8702-905eac147874', 'aed2c823-e9d7-4617-ab35-f89d04ab15e3', 'e866ee52-172f-4a9c-b445-5293f4605e7e', 'f4513f9b-b23d-4626-90b0-4ff4b708c89c') AND status = 'active';  -- 기대 0
