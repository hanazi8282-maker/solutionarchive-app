-- target-revive 롤백 20261216T080911 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('498c6e1b-99ed-4f6c-8df3-1488f2187578'::uuid, 'exhausted', 1),
  ('785708d0-425e-4765-a467-261183f611f3'::uuid, 'exhausted', 0),
  ('f7807832-0eb3-4262-a11c-39a852050379'::uuid, 'exhausted', 1),
  ('2ead7a96-5f21-4920-8c3f-b87c2adad632'::uuid, 'exhausted', 1),
  ('cb89d8dc-6a18-4fa9-bdf3-4f3f04f9faa7'::uuid, 'exhausted', 1),
  ('678be2ac-a6ae-4b57-b96d-2e02c9410310'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('498c6e1b-99ed-4f6c-8df3-1488f2187578', '785708d0-425e-4765-a467-261183f611f3', 'f7807832-0eb3-4262-a11c-39a852050379', '2ead7a96-5f21-4920-8c3f-b87c2adad632', 'cb89d8dc-6a18-4fa9-bdf3-4f3f04f9faa7', '678be2ac-a6ae-4b57-b96d-2e02c9410310') AND status = 'active';  -- 기대 0
