-- target-revive 롤백 20261130T163817 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f54cdf2d-3edd-4ed5-9bdf-670b0677525f'::uuid, 'exhausted', 30),
  ('3e5c1129-b5a2-4c39-b228-8a12fba92bed'::uuid, 'exhausted', 0),
  ('86e293ce-5cad-4605-baf4-4a1b5856128c'::uuid, 'exhausted', 0),
  ('15c6b312-859a-4605-87e7-363e1e5f2ec8'::uuid, 'exhausted', 0),
  ('41d7e307-a7f2-4571-9b96-56b18a446920'::uuid, 'exhausted', 0),
  ('6f35d7f2-1395-4be3-beee-cb355f48c9b8'::uuid, 'exhausted', 0),
  ('c6dfa3fb-6cc1-4d3a-ae97-57663a1203a8'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f54cdf2d-3edd-4ed5-9bdf-670b0677525f', '3e5c1129-b5a2-4c39-b228-8a12fba92bed', '86e293ce-5cad-4605-baf4-4a1b5856128c', '15c6b312-859a-4605-87e7-363e1e5f2ec8', '41d7e307-a7f2-4571-9b96-56b18a446920', '6f35d7f2-1395-4be3-beee-cb355f48c9b8', 'c6dfa3fb-6cc1-4d3a-ae97-57663a1203a8') AND status = 'active';  -- 기대 0
