-- target-revive 롤백 20261224T220957 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e3b0eeaa-b928-4b36-89e5-a1f90edd8698'::uuid, 'exhausted', 0),
  ('68232e24-b18b-464f-bc0d-adb320c7def9'::uuid, 'exhausted', 1),
  ('ab3e9d96-6ec2-4421-9280-99d57c84ab63'::uuid, 'exhausted', 1),
  ('034832dc-d2c9-4d53-9ce0-381dcfeec148'::uuid, 'exhausted', 0),
  ('baa71e69-9918-4b4e-ba24-1d689989db1d'::uuid, 'exhausted', 0),
  ('a83b0ac7-4c9a-4970-897c-3d1caa0e0bf2'::uuid, 'exhausted', 1),
  ('c4028ed8-b821-4954-8f6f-e7e2d5ad02fe'::uuid, 'exhausted', 0),
  ('31345884-1ed0-444b-b0e5-5374cd179dda'::uuid, 'exhausted', 1),
  ('6d5e4f00-6ac6-48f5-bffa-5cde76d10743'::uuid, 'exhausted', 0),
  ('e20382bf-1a86-48d0-8bba-308e47de2262'::uuid, 'exhausted', 0),
  ('06c5b997-ec84-441b-a654-86833e2744fc'::uuid, 'exhausted', 0),
  ('d18c8a3b-1e99-49a3-a5e5-73fd22c399c4'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e3b0eeaa-b928-4b36-89e5-a1f90edd8698', '68232e24-b18b-464f-bc0d-adb320c7def9', 'ab3e9d96-6ec2-4421-9280-99d57c84ab63', '034832dc-d2c9-4d53-9ce0-381dcfeec148', 'baa71e69-9918-4b4e-ba24-1d689989db1d', 'a83b0ac7-4c9a-4970-897c-3d1caa0e0bf2', 'c4028ed8-b821-4954-8f6f-e7e2d5ad02fe', '31345884-1ed0-444b-b0e5-5374cd179dda', '6d5e4f00-6ac6-48f5-bffa-5cde76d10743', 'e20382bf-1a86-48d0-8bba-308e47de2262', '06c5b997-ec84-441b-a654-86833e2744fc', 'd18c8a3b-1e99-49a3-a5e5-73fd22c399c4') AND status = 'active';  -- 기대 0
