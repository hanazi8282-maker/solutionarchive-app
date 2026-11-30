-- target-revive 롤백 20261130T172520 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('5a762ff6-d81e-42a7-a605-3f0c223054ba'::uuid, 'exhausted', 0),
  ('bbd4cf3f-3365-4d4e-ba16-3be4d226c818'::uuid, 'exhausted', 0),
  ('ef95c547-485e-4806-9336-f06a9d7645f6'::uuid, 'exhausted', 0),
  ('b9525528-c163-4f06-90f3-7549f05a1c31'::uuid, 'exhausted', 0),
  ('3ec667e0-bc80-4826-a20c-375cb4f82e60'::uuid, 'exhausted', 0),
  ('1ba8e5e0-c689-4dd4-85ea-3ad7bd12f589'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('5a762ff6-d81e-42a7-a605-3f0c223054ba', 'bbd4cf3f-3365-4d4e-ba16-3be4d226c818', 'ef95c547-485e-4806-9336-f06a9d7645f6', 'b9525528-c163-4f06-90f3-7549f05a1c31', '3ec667e0-bc80-4826-a20c-375cb4f82e60', '1ba8e5e0-c689-4dd4-85ea-3ad7bd12f589') AND status = 'active';  -- 기대 0
