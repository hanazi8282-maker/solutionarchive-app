-- target-revive 롤백 20261224T005545 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('427a88d3-cb07-4066-a8e5-5220415e80ad'::uuid, 'exhausted', 1),
  ('ba7bb75d-3b9a-4e9b-92ff-8128294fed88'::uuid, 'exhausted', 1),
  ('3728bc0b-b14f-4fe9-a187-c542ba29c524'::uuid, 'exhausted', 1),
  ('032633a0-de71-4b61-beb7-072bbb111c11'::uuid, 'exhausted', 1),
  ('97112709-27cc-4a92-8e92-e9b34abe9324'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('427a88d3-cb07-4066-a8e5-5220415e80ad', 'ba7bb75d-3b9a-4e9b-92ff-8128294fed88', '3728bc0b-b14f-4fe9-a187-c542ba29c524', '032633a0-de71-4b61-beb7-072bbb111c11', '97112709-27cc-4a92-8e92-e9b34abe9324') AND status = 'active';  -- 기대 0
