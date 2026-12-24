-- target-revive 롤백 20261224T193514 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('53c22c28-dfc3-452b-bc75-450cfecff0f8'::uuid, 'exhausted', 1),
  ('9dea328c-0530-41d7-9249-f5ceb57d512a'::uuid, 'exhausted', 4),
  ('989f5bc2-3291-4866-993a-3fb6ed5b1857'::uuid, 'exhausted', 0),
  ('caa94fe9-c16c-428c-a8b3-1382181dac10'::uuid, 'exhausted', 3),
  ('9002d842-6f38-4d28-b4ac-0654785f76ec'::uuid, 'exhausted', 4)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('53c22c28-dfc3-452b-bc75-450cfecff0f8', '9dea328c-0530-41d7-9249-f5ceb57d512a', '989f5bc2-3291-4866-993a-3fb6ed5b1857', 'caa94fe9-c16c-428c-a8b3-1382181dac10', '9002d842-6f38-4d28-b4ac-0654785f76ec') AND status = 'active';  -- 기대 0
