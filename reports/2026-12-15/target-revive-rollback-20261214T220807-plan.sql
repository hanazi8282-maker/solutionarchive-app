-- target-revive 롤백 20261214T220807 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('6f8690ca-dc94-427d-a37c-5107d1c3bf30'::uuid, 'exhausted', 1),
  ('60f5e5c0-d257-4988-8989-2f2620918b2d'::uuid, 'exhausted', 0),
  ('34344d8f-5197-4588-85b4-42a15274cf64'::uuid, 'exhausted', 1),
  ('65e03834-0c15-4e97-ba66-d1841ac3a564'::uuid, 'exhausted', 0),
  ('c3fb61ea-f639-49fd-9ad1-012cf8dc8570'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('6f8690ca-dc94-427d-a37c-5107d1c3bf30', '60f5e5c0-d257-4988-8989-2f2620918b2d', '34344d8f-5197-4588-85b4-42a15274cf64', '65e03834-0c15-4e97-ba66-d1841ac3a564', 'c3fb61ea-f639-49fd-9ad1-012cf8dc8570') AND status = 'active';  -- 기대 0
