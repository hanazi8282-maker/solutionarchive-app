-- target-revive 롤백 20261217T183026 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8fa70cf8-2689-4305-86b1-678d0586dd1e'::uuid, 'exhausted', 1),
  ('e5a30ed5-5ec9-43b9-8717-0937672f9df8'::uuid, 'exhausted', 1),
  ('74a2a7d6-c801-437f-9523-fbc2e5891320'::uuid, 'exhausted', 1),
  ('0d853920-bbf0-43ba-8b1b-5cf525e8359b'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8fa70cf8-2689-4305-86b1-678d0586dd1e', 'e5a30ed5-5ec9-43b9-8717-0937672f9df8', '74a2a7d6-c801-437f-9523-fbc2e5891320', '0d853920-bbf0-43ba-8b1b-5cf525e8359b') AND status = 'active';  -- 기대 0
