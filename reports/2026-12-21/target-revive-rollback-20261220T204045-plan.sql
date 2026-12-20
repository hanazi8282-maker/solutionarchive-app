-- target-revive 롤백 20261220T204045 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('18e1ad22-57fd-43af-a71f-2eb1af0ead05'::uuid, 'exhausted', 0),
  ('b706b0c3-bb97-49b6-a292-d191d9b311bd'::uuid, 'exhausted', 0),
  ('873264e4-b627-4202-aca1-b780abc82c7a'::uuid, 'exhausted', 0),
  ('831ef4cf-eac6-4d3b-aaba-af4398d70e1d'::uuid, 'exhausted', 0),
  ('bafbf2a4-8f7c-42a0-8373-342f91efac98'::uuid, 'exhausted', 0),
  ('f72c7243-e4f3-44cf-b925-f1a63871e32e'::uuid, 'exhausted', 0),
  ('c1d1f81f-b9ab-4bf6-8110-00cac67647a2'::uuid, 'exhausted', 1),
  ('2768f925-38d9-49b8-9c0c-284cac24e275'::uuid, 'exhausted', 1),
  ('ad8b7e02-28c7-4fbb-951e-e2d1167d3041'::uuid, 'exhausted', 1),
  ('d128e68c-4521-45e9-85bf-056fa099b2df'::uuid, 'exhausted', 1),
  ('31274c52-de8c-4ca6-b126-46775f92b563'::uuid, 'exhausted', 1),
  ('625108f7-9d4c-4ef8-a352-a77bb9ff8b63'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('18e1ad22-57fd-43af-a71f-2eb1af0ead05', 'b706b0c3-bb97-49b6-a292-d191d9b311bd', '873264e4-b627-4202-aca1-b780abc82c7a', '831ef4cf-eac6-4d3b-aaba-af4398d70e1d', 'bafbf2a4-8f7c-42a0-8373-342f91efac98', 'f72c7243-e4f3-44cf-b925-f1a63871e32e', 'c1d1f81f-b9ab-4bf6-8110-00cac67647a2', '2768f925-38d9-49b8-9c0c-284cac24e275', 'ad8b7e02-28c7-4fbb-951e-e2d1167d3041', 'd128e68c-4521-45e9-85bf-056fa099b2df', '31274c52-de8c-4ca6-b126-46775f92b563', '625108f7-9d4c-4ef8-a352-a77bb9ff8b63') AND status = 'active';  -- 기대 0
