-- target-revive 롤백 20270102T162829 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fdcdd93f-2bdd-4087-a641-64d72d7ec150'::uuid, 'exhausted', 0),
  ('f34b1027-a367-4559-9a5d-0ecbe50ec21c'::uuid, 'exhausted', 0),
  ('3b75dcb3-ac15-428e-b7e5-32bf491228e1'::uuid, 'exhausted', 0),
  ('9da9ee45-9ccf-4a9e-8b9a-fd72a8ec5928'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fdcdd93f-2bdd-4087-a641-64d72d7ec150', 'f34b1027-a367-4559-9a5d-0ecbe50ec21c', '3b75dcb3-ac15-428e-b7e5-32bf491228e1', '9da9ee45-9ccf-4a9e-8b9a-fd72a8ec5928') AND status = 'active';  -- 기대 0
