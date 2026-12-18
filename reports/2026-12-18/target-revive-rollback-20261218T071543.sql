-- target-revive 롤백 20261218T071543 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e549d723-d911-49bd-902c-e1ab665bc892'::uuid, 'exhausted', 1),
  ('817e5547-9e4d-4e47-b91c-8a384f19961b'::uuid, 'exhausted', 1),
  ('9e529c67-6f51-4989-9928-fb9ba4c31f6c'::uuid, 'exhausted', 1),
  ('e307279b-71de-40bc-925a-0bce2808ad2d'::uuid, 'exhausted', 1),
  ('30620d87-9a76-4fcf-bd48-b3d37f6e073f'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e549d723-d911-49bd-902c-e1ab665bc892', '817e5547-9e4d-4e47-b91c-8a384f19961b', '9e529c67-6f51-4989-9928-fb9ba4c31f6c', 'e307279b-71de-40bc-925a-0bce2808ad2d', '30620d87-9a76-4fcf-bd48-b3d37f6e073f') AND status = 'active';  -- 기대 0
