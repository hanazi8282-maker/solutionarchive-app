-- target-revive 롤백 20261220T110806 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0ca0f36f-10ae-44f8-9615-79d50af68853'::uuid, 'exhausted', 0),
  ('6b0b6e8f-6e15-402f-8bf1-7a855d36495a'::uuid, 'exhausted', 0),
  ('45b17478-557d-4a74-b766-41a6c1c24680'::uuid, 'exhausted', 0),
  ('72bbd623-f501-45bd-9d40-2574529f5f36'::uuid, 'exhausted', 0),
  ('3943ed52-4622-4d72-8590-2f0d1fa7d1b0'::uuid, 'exhausted', 0),
  ('13e4bb92-af34-4043-82c8-cde594d626f5'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0ca0f36f-10ae-44f8-9615-79d50af68853', '6b0b6e8f-6e15-402f-8bf1-7a855d36495a', '45b17478-557d-4a74-b766-41a6c1c24680', '72bbd623-f501-45bd-9d40-2574529f5f36', '3943ed52-4622-4d72-8590-2f0d1fa7d1b0', '13e4bb92-af34-4043-82c8-cde594d626f5') AND status = 'active';  -- 기대 0
