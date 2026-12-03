-- target-revive 롤백 20261203T054635 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0d41f9af-1120-4bd0-88e9-f46acf187a33'::uuid, 'exhausted', 0),
  ('e84178c3-0296-485b-bb31-3658fa56e88f'::uuid, 'exhausted', 0),
  ('8a88f64f-71c8-4cd0-a5d8-9b5f6de023e7'::uuid, 'exhausted', 0),
  ('2e87f9d1-e5d5-427f-8a14-9fac8ea48a37'::uuid, 'exhausted', 0),
  ('9827c3cf-178c-4fa2-843c-a14a8ac2880d'::uuid, 'exhausted', 0),
  ('338216f4-5af0-4afc-825e-16f635738802'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0d41f9af-1120-4bd0-88e9-f46acf187a33', 'e84178c3-0296-485b-bb31-3658fa56e88f', '8a88f64f-71c8-4cd0-a5d8-9b5f6de023e7', '2e87f9d1-e5d5-427f-8a14-9fac8ea48a37', '9827c3cf-178c-4fa2-843c-a14a8ac2880d', '338216f4-5af0-4afc-825e-16f635738802') AND status = 'active';  -- 기대 0
