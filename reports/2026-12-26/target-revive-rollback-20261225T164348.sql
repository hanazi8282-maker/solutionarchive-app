-- target-revive 롤백 20261225T164348 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('963fd542-d630-4270-abff-50b19dda2168'::uuid, 'exhausted', 1),
  ('8fa6f26c-923f-4a97-b052-3984e471b12e'::uuid, 'exhausted', 0),
  ('8ea69c79-1e6e-4e0f-b7d3-430c73fa7e9d'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('963fd542-d630-4270-abff-50b19dda2168', '8fa6f26c-923f-4a97-b052-3984e471b12e', '8ea69c79-1e6e-4e0f-b7d3-430c73fa7e9d') AND status = 'active';  -- 기대 0
