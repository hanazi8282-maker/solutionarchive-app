-- target-revive 롤백 20261205T212029 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('13c1551c-ade6-4fd4-8443-222aa1c02c27'::uuid, 'exhausted', 1),
  ('fa90d340-0631-46b1-9a01-c7fe8916430f'::uuid, 'exhausted', 2),
  ('0319d18e-9ace-471a-b823-e74001734e28'::uuid, 'exhausted', 3),
  ('5d7fd436-e71a-4e88-89ce-489315d9b59e'::uuid, 'exhausted', 1),
  ('b135a704-19ca-4717-b55e-62e91b85fd55'::uuid, 'exhausted', 0),
  ('6d33ce10-5c52-419a-8d6a-26bc37f938dd'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('13c1551c-ade6-4fd4-8443-222aa1c02c27', 'fa90d340-0631-46b1-9a01-c7fe8916430f', '0319d18e-9ace-471a-b823-e74001734e28', '5d7fd436-e71a-4e88-89ce-489315d9b59e', 'b135a704-19ca-4717-b55e-62e91b85fd55', '6d33ce10-5c52-419a-8d6a-26bc37f938dd') AND status = 'active';  -- 기대 0
