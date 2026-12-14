-- target-revive 롤백 20261214T232209 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f75529e5-d498-443e-99c0-94ac6f82bd04'::uuid, 'exhausted', 0),
  ('c7d69c93-2b19-47f9-a2ad-1988a828ff6b'::uuid, 'exhausted', 1),
  ('14a4e9a2-c3ef-444c-874d-100c67e67ce0'::uuid, 'exhausted', 0),
  ('f64f1992-a88e-41e8-ac4b-12f1456d8630'::uuid, 'exhausted', 0),
  ('bb8a3a5c-44d4-45a6-accc-4f5d9e08837a'::uuid, 'exhausted', 0),
  ('1e9c2681-0a36-4380-98a8-c37422633e2a'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f75529e5-d498-443e-99c0-94ac6f82bd04', 'c7d69c93-2b19-47f9-a2ad-1988a828ff6b', '14a4e9a2-c3ef-444c-874d-100c67e67ce0', 'f64f1992-a88e-41e8-ac4b-12f1456d8630', 'bb8a3a5c-44d4-45a6-accc-4f5d9e08837a', '1e9c2681-0a36-4380-98a8-c37422633e2a') AND status = 'active';  -- 기대 0
