-- target-revive 롤백 20261209T192453 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7b91d490-eb8c-4676-9183-454d6f082511'::uuid, 'exhausted', 0),
  ('3bb9cc9b-6976-4622-b8a0-4665495d66f7'::uuid, 'exhausted', 2),
  ('abb55c64-ae87-4f85-a0cf-ac887fd6ac53'::uuid, 'exhausted', 2),
  ('e63413dd-d818-4596-8d75-d3bdca14a35b'::uuid, 'exhausted', 0),
  ('2b49c14a-a7dc-4d4f-ac69-3a59d06b6832'::uuid, 'exhausted', 0),
  ('bd2cf657-e888-4afb-bb93-f72650e581f0'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7b91d490-eb8c-4676-9183-454d6f082511', '3bb9cc9b-6976-4622-b8a0-4665495d66f7', 'abb55c64-ae87-4f85-a0cf-ac887fd6ac53', 'e63413dd-d818-4596-8d75-d3bdca14a35b', '2b49c14a-a7dc-4d4f-ac69-3a59d06b6832', 'bd2cf657-e888-4afb-bb93-f72650e581f0') AND status = 'active';  -- 기대 0
