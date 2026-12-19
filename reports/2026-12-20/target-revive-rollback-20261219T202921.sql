-- target-revive 롤백 20261219T202921 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('3110fe90-2e08-45bf-ba8e-348eccb5dc15'::uuid, 'exhausted', 1),
  ('12690917-5439-475c-ba8c-0c1b371c564b'::uuid, 'exhausted', 1),
  ('3f0dcaf7-0413-4fde-846f-34a5ee4d0f93'::uuid, 'exhausted', 1),
  ('a4d0732a-f564-451d-be74-3a577fba2d1b'::uuid, 'exhausted', 1),
  ('fbf5efa7-5552-4058-8d17-3fb49e2e2268'::uuid, 'exhausted', 1),
  ('edeb9e2c-7312-4945-8ead-7f455b6f0111'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('3110fe90-2e08-45bf-ba8e-348eccb5dc15', '12690917-5439-475c-ba8c-0c1b371c564b', '3f0dcaf7-0413-4fde-846f-34a5ee4d0f93', 'a4d0732a-f564-451d-be74-3a577fba2d1b', 'fbf5efa7-5552-4058-8d17-3fb49e2e2268', 'edeb9e2c-7312-4945-8ead-7f455b6f0111') AND status = 'active';  -- 기대 0
