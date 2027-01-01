-- target-revive 롤백 20261230T225522 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('998e297a-9af5-4368-a9bc-a485ee8d7354'::uuid, 'exhausted', 4),
  ('22b3e5e4-fd9a-4d9e-bec9-5c3970ed3974'::uuid, 'exhausted', 4),
  ('d1622847-8988-4d21-b389-7969a484e4ac'::uuid, 'exhausted', 4),
  ('3e27b97a-51a4-46b1-a216-1f77b1354f63'::uuid, 'exhausted', 4),
  ('9b8ef541-4343-400a-9082-5c8a4b91b1c5'::uuid, 'exhausted', 4),
  ('8e9d98da-eca5-4725-9946-270a5aae347d'::uuid, 'exhausted', 4),
  ('4d3acb93-2f4d-4116-b8e3-dafb066a804c'::uuid, 'exhausted', 0),
  ('90ec0b32-cee1-4ced-9237-301f89bb6a61'::uuid, 'exhausted', 0),
  ('759f6661-5bad-43b4-a1cc-f69632b80bc8'::uuid, 'exhausted', 4),
  ('baf9bafc-0de5-498f-b257-fd0b619087c6'::uuid, 'exhausted', 0),
  ('deda7247-0d84-453f-ade6-c31fe88f17ff'::uuid, 'exhausted', 2),
  ('121c39df-40b5-4b2e-881b-b08f0467f248'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('998e297a-9af5-4368-a9bc-a485ee8d7354', '22b3e5e4-fd9a-4d9e-bec9-5c3970ed3974', 'd1622847-8988-4d21-b389-7969a484e4ac', '3e27b97a-51a4-46b1-a216-1f77b1354f63', '9b8ef541-4343-400a-9082-5c8a4b91b1c5', '8e9d98da-eca5-4725-9946-270a5aae347d', '4d3acb93-2f4d-4116-b8e3-dafb066a804c', '90ec0b32-cee1-4ced-9237-301f89bb6a61', '759f6661-5bad-43b4-a1cc-f69632b80bc8', 'baf9bafc-0de5-498f-b257-fd0b619087c6', 'deda7247-0d84-453f-ade6-c31fe88f17ff', '121c39df-40b5-4b2e-881b-b08f0467f248') AND status = 'active';  -- 기대 0
