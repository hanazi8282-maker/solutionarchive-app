-- target-revive 롤백 20261223T124015 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7b4a17e8-927a-47e3-b3a6-fbff19bef970'::uuid, 'exhausted', 0),
  ('1d12891d-384a-499a-adcd-08bb3af9128a'::uuid, 'exhausted', 0),
  ('5787eac1-cec7-4792-a92f-e67747c552e7'::uuid, 'exhausted', 0),
  ('1a0f3911-a641-467e-a5d0-d0842305df6e'::uuid, 'exhausted', 0),
  ('126b5908-964c-42a6-b923-d9f2f400f56d'::uuid, 'exhausted', 0),
  ('848cde21-913c-4ed4-8ddd-ee7f1813cae2'::uuid, 'exhausted', 5),
  ('1968dd06-16f0-4630-82fb-f17f7b4d1148'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7b4a17e8-927a-47e3-b3a6-fbff19bef970', '1d12891d-384a-499a-adcd-08bb3af9128a', '5787eac1-cec7-4792-a92f-e67747c552e7', '1a0f3911-a641-467e-a5d0-d0842305df6e', '126b5908-964c-42a6-b923-d9f2f400f56d', '848cde21-913c-4ed4-8ddd-ee7f1813cae2', '1968dd06-16f0-4630-82fb-f17f7b4d1148') AND status = 'active';  -- 기대 0
