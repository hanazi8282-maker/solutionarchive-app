-- target-revive 롤백 20261218T211749 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f323165a-7eac-454f-976b-b91dbd7f22bd'::uuid, 'exhausted', 1),
  ('c2f68bde-e80b-4675-8cbd-044bf2fb3067'::uuid, 'exhausted', 1),
  ('c6167fd7-d13b-4807-b6f3-5904f3e84107'::uuid, 'exhausted', 1),
  ('2a78c134-e500-463d-b778-0b4bb3ed7c54'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f323165a-7eac-454f-976b-b91dbd7f22bd', 'c2f68bde-e80b-4675-8cbd-044bf2fb3067', 'c6167fd7-d13b-4807-b6f3-5904f3e84107', '2a78c134-e500-463d-b778-0b4bb3ed7c54') AND status = 'active';  -- 기대 0
