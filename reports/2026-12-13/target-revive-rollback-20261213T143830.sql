-- target-revive 롤백 20261213T143830 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('24175894-7083-4aca-b2ff-ab6266906744'::uuid, 'exhausted', 3),
  ('e9b7e398-278a-4e7a-8e54-c1d30c361716'::uuid, 'exhausted', 3),
  ('1abe44ac-c905-4efd-8d09-8b92b3bfbe1a'::uuid, 'exhausted', 3),
  ('46e698fb-b5b7-4c98-9d5d-c4c4679f5b05'::uuid, 'exhausted', 0),
  ('b4109e76-745b-48cc-b67d-6fb86286696d'::uuid, 'exhausted', 2),
  ('fafe1a8e-dd42-41d1-b838-b133a18377b3'::uuid, 'exhausted', 0),
  ('1edd90ae-7975-4ee5-86e1-1412505f41a6'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('24175894-7083-4aca-b2ff-ab6266906744', 'e9b7e398-278a-4e7a-8e54-c1d30c361716', '1abe44ac-c905-4efd-8d09-8b92b3bfbe1a', '46e698fb-b5b7-4c98-9d5d-c4c4679f5b05', 'b4109e76-745b-48cc-b67d-6fb86286696d', 'fafe1a8e-dd42-41d1-b838-b133a18377b3', '1edd90ae-7975-4ee5-86e1-1412505f41a6') AND status = 'active';  -- 기대 0
