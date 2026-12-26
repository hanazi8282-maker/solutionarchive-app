-- target-revive 롤백 20261226T075012 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('a892280c-5fb0-4ab6-89db-705290b73a15'::uuid, 'exhausted', 0),
  ('fdb55a19-5668-4cc8-815f-c5193ff928ed'::uuid, 'exhausted', 1),
  ('b0df8ccc-fead-4e9a-98d1-389dab8dd196'::uuid, 'exhausted', 0),
  ('e2199b77-f256-4791-8e72-8354e7792fc2'::uuid, 'exhausted', 0),
  ('ad26bcff-d7e0-4d58-a05d-3b2d74220dba'::uuid, 'exhausted', 1),
  ('78f5167c-d139-4e15-a087-4f06ebd7b07a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('a892280c-5fb0-4ab6-89db-705290b73a15', 'fdb55a19-5668-4cc8-815f-c5193ff928ed', 'b0df8ccc-fead-4e9a-98d1-389dab8dd196', 'e2199b77-f256-4791-8e72-8354e7792fc2', 'ad26bcff-d7e0-4d58-a05d-3b2d74220dba', '78f5167c-d139-4e15-a087-4f06ebd7b07a') AND status = 'active';  -- 기대 0
