-- target-revive 롤백 20261211T063959 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('520b3df0-2cdb-4ae8-9db1-b1d1a7097bae'::uuid, 'exhausted', 3),
  ('1877add5-ebaa-4445-934d-d1f3daa4b063'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('520b3df0-2cdb-4ae8-9db1-b1d1a7097bae', '1877add5-ebaa-4445-934d-d1f3daa4b063') AND status = 'active';  -- 기대 0
