-- target-revive 롤백 20261213T201949 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('53ebb0ff-e3fe-4c87-a807-52694df52c93'::uuid, 'exhausted', 0),
  ('4a4687c3-0952-4272-9ab0-26941d82d901'::uuid, 'exhausted', 1),
  ('7a8baa0d-2c67-40c8-81cd-336f3045a654'::uuid, 'exhausted', 0),
  ('3aada1e3-80ba-46b6-934d-cc2727d8fdda'::uuid, 'exhausted', 1),
  ('c0ab9a4c-313f-4e1e-8fc9-4a311e79e142'::uuid, 'exhausted', 0),
  ('0bb2498f-6064-437b-b3ef-b561a02397c9'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('53ebb0ff-e3fe-4c87-a807-52694df52c93', '4a4687c3-0952-4272-9ab0-26941d82d901', '7a8baa0d-2c67-40c8-81cd-336f3045a654', '3aada1e3-80ba-46b6-934d-cc2727d8fdda', 'c0ab9a4c-313f-4e1e-8fc9-4a311e79e142', '0bb2498f-6064-437b-b3ef-b561a02397c9') AND status = 'active';  -- 기대 0
