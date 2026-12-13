-- target-revive 롤백 20261213T085545 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('37e79ffa-c7e7-4b54-8779-750645873ca2'::uuid, 'exhausted', 1),
  ('2be706da-71e2-4958-89aa-bbce8d917cb6'::uuid, 'exhausted', 1),
  ('a4f4a1af-ea2b-4577-875a-cd1f5292c4e9'::uuid, 'exhausted', 0),
  ('701d8a81-d670-4e86-831e-acb7c3d67269'::uuid, 'exhausted', 3),
  ('1e92a901-740d-426e-ad16-046e4e6330e7'::uuid, 'exhausted', 3),
  ('5c44b723-2c33-4057-9190-9bc7eca6ccc9'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('37e79ffa-c7e7-4b54-8779-750645873ca2', '2be706da-71e2-4958-89aa-bbce8d917cb6', 'a4f4a1af-ea2b-4577-875a-cd1f5292c4e9', '701d8a81-d670-4e86-831e-acb7c3d67269', '1e92a901-740d-426e-ad16-046e4e6330e7', '5c44b723-2c33-4057-9190-9bc7eca6ccc9') AND status = 'active';  -- 기대 0
