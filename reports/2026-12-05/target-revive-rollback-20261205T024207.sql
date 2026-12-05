-- target-revive 롤백 20261205T024207 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('fc240947-cc2e-4d52-b58c-9139ed2138ab'::uuid, 'exhausted', 0),
  ('62726b81-b49b-4786-90a2-1cc6722b5b09'::uuid, 'exhausted', 0),
  ('551d564d-435b-436a-ba6c-2c5902a934e3'::uuid, 'exhausted', 0),
  ('3ff1a17b-e3c4-4e37-91db-e928aeb3b4a0'::uuid, 'exhausted', 0),
  ('7ebddc51-ce96-40a7-bd6f-1ef61acd4c63'::uuid, 'exhausted', 0),
  ('76528c12-38b5-4635-a8fc-ad43dd2269a5'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('fc240947-cc2e-4d52-b58c-9139ed2138ab', '62726b81-b49b-4786-90a2-1cc6722b5b09', '551d564d-435b-436a-ba6c-2c5902a934e3', '3ff1a17b-e3c4-4e37-91db-e928aeb3b4a0', '7ebddc51-ce96-40a7-bd6f-1ef61acd4c63', '76528c12-38b5-4635-a8fc-ad43dd2269a5') AND status = 'active';  -- 기대 0
