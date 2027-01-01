-- target-revive 롤백 20261229T085115 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0d2f621d-6a6d-44e1-91aa-fbbecb834e03'::uuid, 'exhausted', 1),
  ('1e576332-c965-4b14-8cc7-10937b169a6d'::uuid, 'exhausted', 1),
  ('541b659a-10e1-4ae1-8df1-02e1e30686b2'::uuid, 'exhausted', 1),
  ('60beacba-a7eb-4f6b-ba26-34fc1026aec6'::uuid, 'exhausted', 0),
  ('1cb46dad-60cf-4e33-bfa1-cd30786d244c'::uuid, 'exhausted', 0),
  ('7b1cec6e-7b25-44aa-985f-03cef47b0541'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0d2f621d-6a6d-44e1-91aa-fbbecb834e03', '1e576332-c965-4b14-8cc7-10937b169a6d', '541b659a-10e1-4ae1-8df1-02e1e30686b2', '60beacba-a7eb-4f6b-ba26-34fc1026aec6', '1cb46dad-60cf-4e33-bfa1-cd30786d244c', '7b1cec6e-7b25-44aa-985f-03cef47b0541') AND status = 'active';  -- 기대 0
