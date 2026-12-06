-- target-revive 롤백 20261206T212135 — 11행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('130844ba-249e-4e27-8acb-f667962b19ae'::uuid, 'exhausted', 1),
  ('bb291c61-677d-4ce7-9b28-08f0c2090bea'::uuid, 'exhausted', 0),
  ('7e1be496-f204-4e1f-aa80-4d2f504ccb96'::uuid, 'exhausted', 0),
  ('b346a7d9-05cd-4ddf-990a-6a12e86c8f00'::uuid, 'exhausted', 0),
  ('37209189-b119-4073-83f2-d43f6d673b0e'::uuid, 'exhausted', 0),
  ('2b998a95-7b8c-4630-9068-6aed3f0edaf6'::uuid, 'exhausted', 1),
  ('c544d608-7de2-46df-96e7-829e51f4a8cf'::uuid, 'exhausted', 1),
  ('f34e1ca0-175f-451b-ad7b-15447649c975'::uuid, 'exhausted', 2),
  ('71330b7b-7c06-477f-ac4f-7f95568971cf'::uuid, 'exhausted', 2),
  ('8d3b21d4-c6d1-4703-bbac-52de758fef64'::uuid, 'exhausted', 1),
  ('fb7f2fda-0071-442f-bd9e-d101a91f1b09'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('130844ba-249e-4e27-8acb-f667962b19ae', 'bb291c61-677d-4ce7-9b28-08f0c2090bea', '7e1be496-f204-4e1f-aa80-4d2f504ccb96', 'b346a7d9-05cd-4ddf-990a-6a12e86c8f00', '37209189-b119-4073-83f2-d43f6d673b0e', '2b998a95-7b8c-4630-9068-6aed3f0edaf6', 'c544d608-7de2-46df-96e7-829e51f4a8cf', 'f34e1ca0-175f-451b-ad7b-15447649c975', '71330b7b-7c06-477f-ac4f-7f95568971cf', '8d3b21d4-c6d1-4703-bbac-52de758fef64', 'fb7f2fda-0071-442f-bd9e-d101a91f1b09') AND status = 'active';  -- 기대 0
