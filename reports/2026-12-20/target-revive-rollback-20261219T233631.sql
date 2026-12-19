-- target-revive 롤백 20261219T233631 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fbd43b69-e2d1-4617-a122-5f98644d9a4d'::uuid, 'exhausted', 1),
  ('6f7676ab-16ed-4497-9323-1cbbf4779fdd'::uuid, 'exhausted', 1),
  ('fbaf47e7-30dd-4324-80af-fcf04025ca82'::uuid, 'exhausted', 1),
  ('2ec5a377-508b-40e2-a2fa-aeb7c0630064'::uuid, 'exhausted', 1),
  ('9a578d22-4a72-41f2-a636-17b3d1d5c14a'::uuid, 'exhausted', 1),
  ('d3276838-dfb3-4e25-b305-b3712bfb477a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fbd43b69-e2d1-4617-a122-5f98644d9a4d', '6f7676ab-16ed-4497-9323-1cbbf4779fdd', 'fbaf47e7-30dd-4324-80af-fcf04025ca82', '2ec5a377-508b-40e2-a2fa-aeb7c0630064', '9a578d22-4a72-41f2-a636-17b3d1d5c14a', 'd3276838-dfb3-4e25-b305-b3712bfb477a') AND status = 'active';  -- 기대 0
