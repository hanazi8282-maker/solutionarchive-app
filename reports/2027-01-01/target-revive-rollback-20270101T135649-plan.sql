-- target-revive 롤백 20270101T135649 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8a88f64f-71c8-4cd0-a5d8-9b5f6de023e7'::uuid, 'exhausted', 1),
  ('2e87f9d1-e5d5-427f-8a14-9fac8ea48a37'::uuid, 'exhausted', 1),
  ('9827c3cf-178c-4fa2-843c-a14a8ac2880d'::uuid, 'exhausted', 1),
  ('338216f4-5af0-4afc-825e-16f635738802'::uuid, 'exhausted', 1),
  ('2d981709-7c6e-4739-8aec-d25e8ea12ef9'::uuid, 'exhausted', 3),
  ('6c1eaa98-6c4c-4196-8441-8b7e05b23ed9'::uuid, 'exhausted', 3),
  ('c544d608-7de2-46df-96e7-829e51f4a8cf'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8a88f64f-71c8-4cd0-a5d8-9b5f6de023e7', '2e87f9d1-e5d5-427f-8a14-9fac8ea48a37', '9827c3cf-178c-4fa2-843c-a14a8ac2880d', '338216f4-5af0-4afc-825e-16f635738802', '2d981709-7c6e-4739-8aec-d25e8ea12ef9', '6c1eaa98-6c4c-4196-8441-8b7e05b23ed9', 'c544d608-7de2-46df-96e7-829e51f4a8cf') AND status = 'active';  -- 기대 0
