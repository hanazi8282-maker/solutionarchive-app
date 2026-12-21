-- target-revive 롤백 20261221T053816 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e6075600-a63b-4eb1-a006-b3717d16c92c'::uuid, 'exhausted', 1),
  ('a3076d73-b3fa-4669-97fb-a3b0e3f526a4'::uuid, 'exhausted', 1),
  ('1beac325-c400-4979-8e90-5281189083bc'::uuid, 'exhausted', 1),
  ('f2ded8b1-7352-489f-8fb4-2f8128079652'::uuid, 'exhausted', 1),
  ('4069e2e6-1265-4aec-b573-998366443df6'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e6075600-a63b-4eb1-a006-b3717d16c92c', 'a3076d73-b3fa-4669-97fb-a3b0e3f526a4', '1beac325-c400-4979-8e90-5281189083bc', 'f2ded8b1-7352-489f-8fb4-2f8128079652', '4069e2e6-1265-4aec-b573-998366443df6') AND status = 'active';  -- 기대 0
