-- target-revive 롤백 20261214T091203 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('a62388ae-720d-44c7-8aaf-be918b39bc72'::uuid, 'exhausted', 0),
  ('9ddc4aec-7778-4bdb-9947-f344ee3bf9ea'::uuid, 'exhausted', 2),
  ('3fbdc913-b78b-414e-a034-cdca7f366d04'::uuid, 'exhausted', 0),
  ('34311a9a-1364-40ac-be1a-767ccb0a5834'::uuid, 'exhausted', 0),
  ('47c980aa-f3fa-4d77-bc21-e71fe3e4bf8c'::uuid, 'exhausted', 2),
  ('4980da39-7d2c-4568-a72f-983aa12af990'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('a62388ae-720d-44c7-8aaf-be918b39bc72', '9ddc4aec-7778-4bdb-9947-f344ee3bf9ea', '3fbdc913-b78b-414e-a034-cdca7f366d04', '34311a9a-1364-40ac-be1a-767ccb0a5834', '47c980aa-f3fa-4d77-bc21-e71fe3e4bf8c', '4980da39-7d2c-4568-a72f-983aa12af990') AND status = 'active';  -- 기대 0
