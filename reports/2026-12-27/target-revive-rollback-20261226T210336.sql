-- target-revive 롤백 20261226T210336 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('caf6efde-877d-46ad-8529-3b7621a7e265'::uuid, 'exhausted', 1),
  ('5a42231e-72fb-42d7-a036-81619f354546'::uuid, 'exhausted', 0),
  ('3567b8ee-e9ff-4c63-8f34-c847b758d2b7'::uuid, 'exhausted', 1),
  ('02746647-b068-4753-8da5-6ab0ada093f7'::uuid, 'exhausted', 0),
  ('6801872a-ebcc-4f38-a00c-e24b2b24875c'::uuid, 'exhausted', 1),
  ('4779b4d8-8790-4ac0-b75a-641937532bf1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('caf6efde-877d-46ad-8529-3b7621a7e265', '5a42231e-72fb-42d7-a036-81619f354546', '3567b8ee-e9ff-4c63-8f34-c847b758d2b7', '02746647-b068-4753-8da5-6ab0ada093f7', '6801872a-ebcc-4f38-a00c-e24b2b24875c', '4779b4d8-8790-4ac0-b75a-641937532bf1') AND status = 'active';  -- 기대 0
