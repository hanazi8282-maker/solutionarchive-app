-- target-revive 롤백 20261214T150838 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('91b349ae-94c9-4f6d-8d16-ad335b2fb681'::uuid, 'exhausted', 0),
  ('575b248a-d4d1-4b60-b1e2-36d7387b2837'::uuid, 'exhausted', 0),
  ('6f63880e-0926-4dd3-bb9f-c08e78706d60'::uuid, 'exhausted', 0),
  ('4bc34ebf-cd97-4025-8b2c-72cd4e5c4100'::uuid, 'exhausted', 0),
  ('029b77dd-1f94-4e34-b619-2a3a2f43bf07'::uuid, 'exhausted', 0),
  ('085c44e4-e39f-4b34-aa31-eb71ad0d9609'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('91b349ae-94c9-4f6d-8d16-ad335b2fb681', '575b248a-d4d1-4b60-b1e2-36d7387b2837', '6f63880e-0926-4dd3-bb9f-c08e78706d60', '4bc34ebf-cd97-4025-8b2c-72cd4e5c4100', '029b77dd-1f94-4e34-b619-2a3a2f43bf07', '085c44e4-e39f-4b34-aa31-eb71ad0d9609') AND status = 'active';  -- 기대 0
