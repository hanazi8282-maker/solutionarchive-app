-- target-revive 롤백 20261211T083950 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('eaeff3fc-3aa5-496b-9dc8-b9ee511fa0c1'::uuid, 'exhausted', 0),
  ('34c092f3-387b-44ab-9a59-c468e5721e08'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('eaeff3fc-3aa5-496b-9dc8-b9ee511fa0c1', '34c092f3-387b-44ab-9a59-c468e5721e08') AND status = 'active';  -- 기대 0
