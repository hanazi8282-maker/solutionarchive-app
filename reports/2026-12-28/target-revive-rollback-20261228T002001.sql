-- target-revive 롤백 20261228T002001 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0084dc95-ef91-4131-ad15-17a6a935f8e6'::uuid, 'exhausted', 1),
  ('186d458e-73ee-44e9-a231-cbdad23719ce'::uuid, 'exhausted', 1),
  ('f883a540-e801-4a33-8368-a93a11b5ed32'::uuid, 'exhausted', 1),
  ('28ec18d6-a1d0-4c7d-b525-525cba5c9b72'::uuid, 'exhausted', 1),
  ('a8b8c718-aa65-4a2d-8e33-48371a802234'::uuid, 'exhausted', 1),
  ('43c166ca-859c-4906-81ba-2990824b0cb6'::uuid, 'exhausted', 1),
  ('c6c1c231-ffbf-4cee-9b14-68a0b61a8166'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0084dc95-ef91-4131-ad15-17a6a935f8e6', '186d458e-73ee-44e9-a231-cbdad23719ce', 'f883a540-e801-4a33-8368-a93a11b5ed32', '28ec18d6-a1d0-4c7d-b525-525cba5c9b72', 'a8b8c718-aa65-4a2d-8e33-48371a802234', '43c166ca-859c-4906-81ba-2990824b0cb6', 'c6c1c231-ffbf-4cee-9b14-68a0b61a8166') AND status = 'active';  -- 기대 0
