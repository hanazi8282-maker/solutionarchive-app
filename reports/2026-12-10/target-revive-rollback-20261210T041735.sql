-- target-revive 롤백 20261210T041735 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0c5f87cd-d2c0-4257-a79c-a9649eae3ae2'::uuid, 'exhausted', 0),
  ('7cb105d5-ecca-4017-b5a8-e4a977bff86c'::uuid, 'exhausted', 0),
  ('65808a90-4d67-424f-b036-7d6e46635990'::uuid, 'exhausted', 0),
  ('7eda1056-9037-4483-b204-d6103823d8a1'::uuid, 'exhausted', 0),
  ('27f71556-e9f4-495c-85a2-6778dc029a13'::uuid, 'exhausted', 0),
  ('8bcdfe7f-70ce-4320-ab5c-9e74d8c2d96f'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0c5f87cd-d2c0-4257-a79c-a9649eae3ae2', '7cb105d5-ecca-4017-b5a8-e4a977bff86c', '65808a90-4d67-424f-b036-7d6e46635990', '7eda1056-9037-4483-b204-d6103823d8a1', '27f71556-e9f4-495c-85a2-6778dc029a13', '8bcdfe7f-70ce-4320-ab5c-9e74d8c2d96f') AND status = 'active';  -- 기대 0
