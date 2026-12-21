-- target-revive 롤백 20261221T193848 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('2bac77ac-5102-4c35-897a-7cb57c0ebaa8'::uuid, 'exhausted', 0),
  ('bdc0e98e-d8db-4720-acb8-348808d2c3fa'::uuid, 'exhausted', 0),
  ('345fbe9e-c3f0-4518-ba18-f3875315bae1'::uuid, 'exhausted', 0),
  ('9bfa87bd-41b2-40af-8e56-26829994364b'::uuid, 'exhausted', 0),
  ('d4f7e659-8b43-410c-8e0a-fe5e8a59d001'::uuid, 'exhausted', 0),
  ('ef4ad208-f0d6-4353-9862-bad118d855c0'::uuid, 'exhausted', 0),
  ('bac8b7b6-0e7b-4099-bbdb-52ba013d33c3'::uuid, 'exhausted', 1),
  ('6e6fff8a-dd2b-4129-a59b-7b5ceada1f2a'::uuid, 'exhausted', 1),
  ('705a3315-8092-44d8-bfe3-06ec30061b57'::uuid, 'exhausted', 1),
  ('efc2b591-18fa-4192-8642-1e69dde5767f'::uuid, 'exhausted', 1),
  ('107b46dd-a0cd-497d-a585-ca8af2571260'::uuid, 'exhausted', 1),
  ('3b226c95-27a1-48bf-9cea-d7f8080da4d9'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('2bac77ac-5102-4c35-897a-7cb57c0ebaa8', 'bdc0e98e-d8db-4720-acb8-348808d2c3fa', '345fbe9e-c3f0-4518-ba18-f3875315bae1', '9bfa87bd-41b2-40af-8e56-26829994364b', 'd4f7e659-8b43-410c-8e0a-fe5e8a59d001', 'ef4ad208-f0d6-4353-9862-bad118d855c0', 'bac8b7b6-0e7b-4099-bbdb-52ba013d33c3', '6e6fff8a-dd2b-4129-a59b-7b5ceada1f2a', '705a3315-8092-44d8-bfe3-06ec30061b57', 'efc2b591-18fa-4192-8642-1e69dde5767f', '107b46dd-a0cd-497d-a585-ca8af2571260', '3b226c95-27a1-48bf-9cea-d7f8080da4d9') AND status = 'active';  -- 기대 0
