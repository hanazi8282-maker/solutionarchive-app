-- target-revive 롤백 20261218T053817 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('6fd48bd5-7a00-49e1-b0d3-55e796d7083b'::uuid, 'exhausted', 1),
  ('dbe954a5-e932-4eb2-baa6-0e61bac11fd2'::uuid, 'exhausted', 1),
  ('4394b137-1116-4d37-a478-776e8aef97a2'::uuid, 'exhausted', 1),
  ('2d05a775-6a24-4d2b-a964-0881e5969bf9'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('6fd48bd5-7a00-49e1-b0d3-55e796d7083b', 'dbe954a5-e932-4eb2-baa6-0e61bac11fd2', '4394b137-1116-4d37-a478-776e8aef97a2', '2d05a775-6a24-4d2b-a964-0881e5969bf9') AND status = 'active';  -- 기대 0
