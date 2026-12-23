-- target-revive 롤백 20261223T193852 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fa4d38cb-91af-49aa-b4e4-eb232be69823'::uuid, 'exhausted', 3),
  ('1343b9f6-67e9-4aaf-9f0d-8ada8675a279'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fa4d38cb-91af-49aa-b4e4-eb232be69823', '1343b9f6-67e9-4aaf-9f0d-8ada8675a279') AND status = 'active';  -- 기대 0
