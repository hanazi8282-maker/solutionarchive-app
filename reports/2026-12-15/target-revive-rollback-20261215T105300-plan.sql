-- target-revive 롤백 20261215T105300 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c37488d3-3743-47a0-8759-718d1dd28bd2'::uuid, 'exhausted', 0),
  ('4e2f9493-fde7-4317-8b1c-c6320457de48'::uuid, 'exhausted', 1),
  ('ffd06af9-b3a1-462a-8785-f2f768330b82'::uuid, 'exhausted', 1),
  ('f7d50e3f-64fb-4d20-93c7-3dee7798a4d6'::uuid, 'exhausted', 1),
  ('686cf8b1-86d0-4062-ae98-e6374caad885'::uuid, 'exhausted', 0),
  ('b630d013-9a5c-47f8-afdb-8ec1b285835a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c37488d3-3743-47a0-8759-718d1dd28bd2', '4e2f9493-fde7-4317-8b1c-c6320457de48', 'ffd06af9-b3a1-462a-8785-f2f768330b82', 'f7d50e3f-64fb-4d20-93c7-3dee7798a4d6', '686cf8b1-86d0-4062-ae98-e6374caad885', 'b630d013-9a5c-47f8-afdb-8ec1b285835a') AND status = 'active';  -- 기대 0
