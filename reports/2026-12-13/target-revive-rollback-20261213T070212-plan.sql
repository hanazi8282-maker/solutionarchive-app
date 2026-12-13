-- target-revive 롤백 20261213T070212 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c22835ba-5a01-4371-bd49-78bb916601d9'::uuid, 'exhausted', 1),
  ('f94e9ffc-30c7-426d-82a7-3dfc44402a1b'::uuid, 'exhausted', 1),
  ('96da377d-cb03-4fc6-94bd-f6c12ceff385'::uuid, 'exhausted', 0),
  ('ceebd0d9-4f8e-4c21-aecb-c082a2ff254b'::uuid, 'exhausted', 0),
  ('d96403a4-3742-4cf9-90e7-e18b92d6318f'::uuid, 'exhausted', 3),
  ('eded2458-2889-4dd6-a7b4-225428d578b0'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c22835ba-5a01-4371-bd49-78bb916601d9', 'f94e9ffc-30c7-426d-82a7-3dfc44402a1b', '96da377d-cb03-4fc6-94bd-f6c12ceff385', 'ceebd0d9-4f8e-4c21-aecb-c082a2ff254b', 'd96403a4-3742-4cf9-90e7-e18b92d6318f', 'eded2458-2889-4dd6-a7b4-225428d578b0') AND status = 'active';  -- 기대 0
