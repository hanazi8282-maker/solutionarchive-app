-- target-revive 롤백 20261226T063838 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('d8f5af7d-0950-4c67-9940-781b6a2bb657'::uuid, 'exhausted', 0),
  ('288b29f2-9098-4880-aeb9-a545f24b41db'::uuid, 'exhausted', 1),
  ('f4865a0f-9a04-410e-8003-0d2ef82807a8'::uuid, 'exhausted', 1),
  ('ec647031-bb29-4ff8-8969-2472d695ed97'::uuid, 'exhausted', 0),
  ('3c605afe-f33d-49a7-a869-e3d63ce03017'::uuid, 'exhausted', 0),
  ('f41fcdf7-2f7f-4598-af47-f653acffdfb5'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('d8f5af7d-0950-4c67-9940-781b6a2bb657', '288b29f2-9098-4880-aeb9-a545f24b41db', 'f4865a0f-9a04-410e-8003-0d2ef82807a8', 'ec647031-bb29-4ff8-8969-2472d695ed97', '3c605afe-f33d-49a7-a869-e3d63ce03017', 'f41fcdf7-2f7f-4598-af47-f653acffdfb5') AND status = 'active';  -- 기대 0
