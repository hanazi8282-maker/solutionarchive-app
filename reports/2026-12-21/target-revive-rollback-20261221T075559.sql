-- target-revive 롤백 20261221T075559 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('44f88ad2-cdd6-478c-a0a3-ed72850424d7'::uuid, 'exhausted', 0),
  ('5a7004ec-0ca0-4cbc-8f7b-afda957cb3a8'::uuid, 'exhausted', 0),
  ('749c0f2d-cd81-4b87-ad70-95ad29abd591'::uuid, 'exhausted', 0),
  ('793352b9-b057-4f82-a117-e5c582479ba1'::uuid, 'exhausted', 0),
  ('8eaa96e1-758c-4830-8410-a706d6204dd6'::uuid, 'exhausted', 0),
  ('8106e817-cffc-411e-a442-a57f64a80dd0'::uuid, 'exhausted', 0),
  ('da207957-1d68-4f4c-9ed4-c62632f18eb5'::uuid, 'exhausted', 1),
  ('2aa1c4f2-2b94-4d4a-b72d-845c88158bb0'::uuid, 'exhausted', 1),
  ('df9f8d3b-4a5e-485b-836c-da3c5549ba61'::uuid, 'exhausted', 1),
  ('2b618fe9-f59e-4f2b-b7b4-19126d609c72'::uuid, 'exhausted', 1),
  ('24b4596a-685e-4afd-bd3d-a4a514bd6e8e'::uuid, 'exhausted', 1),
  ('bb4f363e-6f6f-42bb-9d4e-1a4530405cdd'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('44f88ad2-cdd6-478c-a0a3-ed72850424d7', '5a7004ec-0ca0-4cbc-8f7b-afda957cb3a8', '749c0f2d-cd81-4b87-ad70-95ad29abd591', '793352b9-b057-4f82-a117-e5c582479ba1', '8eaa96e1-758c-4830-8410-a706d6204dd6', '8106e817-cffc-411e-a442-a57f64a80dd0', 'da207957-1d68-4f4c-9ed4-c62632f18eb5', '2aa1c4f2-2b94-4d4a-b72d-845c88158bb0', 'df9f8d3b-4a5e-485b-836c-da3c5549ba61', '2b618fe9-f59e-4f2b-b7b4-19126d609c72', '24b4596a-685e-4afd-bd3d-a4a514bd6e8e', 'bb4f363e-6f6f-42bb-9d4e-1a4530405cdd') AND status = 'active';  -- 기대 0
