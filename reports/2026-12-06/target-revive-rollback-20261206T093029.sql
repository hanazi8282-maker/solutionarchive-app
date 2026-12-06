-- target-revive 롤백 20261206T093029 — 13행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fa4d38cb-91af-49aa-b4e4-eb232be69823'::uuid, 'exhausted', 2),
  ('3c3f4679-25d4-4646-9bbc-9c5c2f7bc031'::uuid, 'exhausted', 2),
  ('0c97f01a-43e3-47c0-98fa-f57163b5e5f2'::uuid, 'exhausted', 2),
  ('9644d75d-4def-4ba9-b52d-0b1de1da407a'::uuid, 'exhausted', 2),
  ('6cfbb1ca-2a8b-44ed-886b-355cc4575e4b'::uuid, 'exhausted', 2),
  ('e3ee01f9-f252-4260-915f-5e4238450000'::uuid, 'exhausted', 1),
  ('66239563-a8dc-470a-8d4a-5477e0e5fa94'::uuid, 'exhausted', 1),
  ('90ec0b32-cee1-4ced-9237-301f89bb6a61'::uuid, 'exhausted', 0),
  ('759f6661-5bad-43b4-a1cc-f69632b80bc8'::uuid, 'exhausted', 3),
  ('baf9bafc-0de5-498f-b257-fd0b619087c6'::uuid, 'exhausted', 1),
  ('deda7247-0d84-453f-ade6-c31fe88f17ff'::uuid, 'exhausted', 1),
  ('121c39df-40b5-4b2e-881b-b08f0467f248'::uuid, 'exhausted', 0),
  ('b5c05224-d9f1-49a3-9299-3f73d5314c16'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fa4d38cb-91af-49aa-b4e4-eb232be69823', '3c3f4679-25d4-4646-9bbc-9c5c2f7bc031', '0c97f01a-43e3-47c0-98fa-f57163b5e5f2', '9644d75d-4def-4ba9-b52d-0b1de1da407a', '6cfbb1ca-2a8b-44ed-886b-355cc4575e4b', 'e3ee01f9-f252-4260-915f-5e4238450000', '66239563-a8dc-470a-8d4a-5477e0e5fa94', '90ec0b32-cee1-4ced-9237-301f89bb6a61', '759f6661-5bad-43b4-a1cc-f69632b80bc8', 'baf9bafc-0de5-498f-b257-fd0b619087c6', 'deda7247-0d84-453f-ade6-c31fe88f17ff', '121c39df-40b5-4b2e-881b-b08f0467f248', 'b5c05224-d9f1-49a3-9299-3f73d5314c16') AND status = 'active';  -- 기대 0
