-- target-revive 롤백 20270102T083214 — 10행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('86a77dd7-34e4-4741-8515-0d11b9783b3b'::uuid, 'exhausted', 1),
  ('42a5bf9f-f953-48ec-9683-e278cb68bc0f'::uuid, 'exhausted', 3),
  ('6827ddd3-5e0e-4fe2-abd5-94a2ed0175c1'::uuid, 'exhausted', 0),
  ('1836f5f0-74b9-44dd-9431-cf476d8877b1'::uuid, 'exhausted', 0),
  ('ddb58fe6-e512-463a-b591-c141e12fc604'::uuid, 'exhausted', 0),
  ('d227e17d-ae4f-42fc-a621-61a2df1bcec6'::uuid, 'exhausted', 0),
  ('fe28d8de-1ab9-4e04-a5c7-692373ed9fe2'::uuid, 'exhausted', 0),
  ('671d1d28-9bc9-4574-8524-81d220d9af44'::uuid, 'exhausted', 1),
  ('e9a803d4-744f-4433-a4e2-9d69e0854312'::uuid, 'exhausted', 1),
  ('e0570857-966a-4a21-9d5b-7618aaebef5a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('86a77dd7-34e4-4741-8515-0d11b9783b3b', '42a5bf9f-f953-48ec-9683-e278cb68bc0f', '6827ddd3-5e0e-4fe2-abd5-94a2ed0175c1', '1836f5f0-74b9-44dd-9431-cf476d8877b1', 'ddb58fe6-e512-463a-b591-c141e12fc604', 'd227e17d-ae4f-42fc-a621-61a2df1bcec6', 'fe28d8de-1ab9-4e04-a5c7-692373ed9fe2', '671d1d28-9bc9-4574-8524-81d220d9af44', 'e9a803d4-744f-4433-a4e2-9d69e0854312', 'e0570857-966a-4a21-9d5b-7618aaebef5a') AND status = 'active';  -- 기대 0
