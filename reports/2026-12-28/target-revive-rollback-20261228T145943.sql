-- target-revive 롤백 20261228T145943 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c6dfa3fb-6cc1-4d3a-ae97-57663a1203a8'::uuid, 'exhausted', 1),
  ('5a762ff6-d81e-42a7-a605-3f0c223054ba'::uuid, 'exhausted', 1),
  ('bbd4cf3f-3365-4d4e-ba16-3be4d226c818'::uuid, 'exhausted', 1),
  ('ef95c547-485e-4806-9336-f06a9d7645f6'::uuid, 'exhausted', 1),
  ('b9525528-c163-4f06-90f3-7549f05a1c31'::uuid, 'exhausted', 1),
  ('3ec667e0-bc80-4826-a20c-375cb4f82e60'::uuid, 'exhausted', 1),
  ('a55b3aff-b559-4775-8ac4-ad268c84ca4f'::uuid, 'exhausted', 0),
  ('66092091-97b9-44c2-8b82-9684d11ba940'::uuid, 'exhausted', 0),
  ('fcf56c75-0c5a-4c69-9f3d-1adbb7907791'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c6dfa3fb-6cc1-4d3a-ae97-57663a1203a8', '5a762ff6-d81e-42a7-a605-3f0c223054ba', 'bbd4cf3f-3365-4d4e-ba16-3be4d226c818', 'ef95c547-485e-4806-9336-f06a9d7645f6', 'b9525528-c163-4f06-90f3-7549f05a1c31', '3ec667e0-bc80-4826-a20c-375cb4f82e60', 'a55b3aff-b559-4775-8ac4-ad268c84ca4f', '66092091-97b9-44c2-8b82-9684d11ba940', 'fcf56c75-0c5a-4c69-9f3d-1adbb7907791') AND status = 'active';  -- 기대 0
