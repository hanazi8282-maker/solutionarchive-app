-- target-revive 롤백 20261219T174138 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('db6525e5-7932-4fe2-a1d8-c25e75134be1'::uuid, 'exhausted', 0),
  ('246b9888-5baf-48dc-92aa-a4bb39cea6ee'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('db6525e5-7932-4fe2-a1d8-c25e75134be1', '246b9888-5baf-48dc-92aa-a4bb39cea6ee') AND status = 'active';  -- 기대 0
