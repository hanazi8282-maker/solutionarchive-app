-- target-revive 롤백 20261224T075418 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('deefc6fc-c901-4033-98f5-509d22dd00ea'::uuid, 'exhausted', 1),
  ('f509f58e-2ebb-402e-8b9f-99697a60636a'::uuid, 'exhausted', 1),
  ('e5f01a10-f4cb-4bb2-ba40-0c596faa8f94'::uuid, 'exhausted', 1),
  ('e92035ba-be21-47aa-a71a-9b5d07f129de'::uuid, 'exhausted', 1),
  ('21b9d82f-9a81-4f8f-838b-6eec98553099'::uuid, 'exhausted', 1),
  ('6a4cc3c1-adc8-4d15-a7cf-1551a4d09b30'::uuid, 'exhausted', 1),
  ('562b81f8-61f6-4c2e-9a65-5869478d2fc9'::uuid, 'exhausted', 0),
  ('84278950-9ea8-4455-a8e5-7b7a67cee0aa'::uuid, 'exhausted', 0),
  ('48044a03-bed9-42f9-8514-bae287b5cb9a'::uuid, 'exhausted', 0),
  ('df323192-3d31-43cf-b2d5-b986004374a9'::uuid, 'exhausted', 0),
  ('523fc0ed-dd58-479e-b221-e6917ff49ebe'::uuid, 'exhausted', 0),
  ('4970351d-c583-4d2e-8874-217a82417a42'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('deefc6fc-c901-4033-98f5-509d22dd00ea', 'f509f58e-2ebb-402e-8b9f-99697a60636a', 'e5f01a10-f4cb-4bb2-ba40-0c596faa8f94', 'e92035ba-be21-47aa-a71a-9b5d07f129de', '21b9d82f-9a81-4f8f-838b-6eec98553099', '6a4cc3c1-adc8-4d15-a7cf-1551a4d09b30', '562b81f8-61f6-4c2e-9a65-5869478d2fc9', '84278950-9ea8-4455-a8e5-7b7a67cee0aa', '48044a03-bed9-42f9-8514-bae287b5cb9a', 'df323192-3d31-43cf-b2d5-b986004374a9', '523fc0ed-dd58-479e-b221-e6917ff49ebe', '4970351d-c583-4d2e-8874-217a82417a42') AND status = 'active';  -- 기대 0
