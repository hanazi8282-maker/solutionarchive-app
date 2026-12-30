-- target-revive 롤백 20261230T084159 — 13행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fdc1fa05-5a62-478b-9c5b-9a9b3fa2f957'::uuid, 'exhausted', 1),
  ('9330b698-eccd-452b-b53e-1e3bd652eedc'::uuid, 'exhausted', 1),
  ('fcd97548-b8ac-4d70-8b1e-faccff315fb1'::uuid, 'exhausted', 1),
  ('3d75619f-5bfd-4cb4-8ceb-fcb614488095'::uuid, 'exhausted', 2),
  ('68e23c87-23de-4dc3-a70a-2b8e6b0fb944'::uuid, 'exhausted', 3),
  ('19bc2c00-2518-448f-9cfe-7073704d927d'::uuid, 'exhausted', 3),
  ('63b75d14-8dfc-4971-b469-14175ee14193'::uuid, 'exhausted', 4),
  ('d25aae0d-9ee0-403b-b765-d6a49a0fc9e3'::uuid, 'exhausted', 0),
  ('59f1d846-6bce-49bf-b66f-9bd819e3189e'::uuid, 'exhausted', 0),
  ('9164c83c-fab6-4675-b494-b74897c5103d'::uuid, 'exhausted', 0),
  ('c02a74c9-0947-4f0c-9490-da044e6bed8c'::uuid, 'exhausted', 0),
  ('5efe0bd1-a357-459a-be29-3e69abd4366e'::uuid, 'exhausted', 0),
  ('88a220a7-a964-4062-aaed-61c5542d7cd1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fdc1fa05-5a62-478b-9c5b-9a9b3fa2f957', '9330b698-eccd-452b-b53e-1e3bd652eedc', 'fcd97548-b8ac-4d70-8b1e-faccff315fb1', '3d75619f-5bfd-4cb4-8ceb-fcb614488095', '68e23c87-23de-4dc3-a70a-2b8e6b0fb944', '19bc2c00-2518-448f-9cfe-7073704d927d', '63b75d14-8dfc-4971-b469-14175ee14193', 'd25aae0d-9ee0-403b-b765-d6a49a0fc9e3', '59f1d846-6bce-49bf-b66f-9bd819e3189e', '9164c83c-fab6-4675-b494-b74897c5103d', 'c02a74c9-0947-4f0c-9490-da044e6bed8c', '5efe0bd1-a357-459a-be29-3e69abd4366e', '88a220a7-a964-4062-aaed-61c5542d7cd1') AND status = 'active';  -- 기대 0
