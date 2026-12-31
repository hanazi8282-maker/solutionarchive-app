-- target-revive 롤백 20261231T083815 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4009d85c-984c-4ce8-bd53-a1f11a63af6e'::uuid, 'exhausted', 1),
  ('11d86731-57f0-4f61-9e2d-e62b7c2e31bc'::uuid, 'exhausted', 1),
  ('c63357c4-7e45-475a-8738-362b73275df2'::uuid, 'exhausted', 1),
  ('c86ab6f5-763e-4221-b309-b0fca0030598'::uuid, 'exhausted', 1),
  ('7f1968c1-cabe-4036-aa90-0addaf996bbf'::uuid, 'exhausted', 1),
  ('2d554436-a4e1-4bf7-8882-c6aa456b8bcf'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4009d85c-984c-4ce8-bd53-a1f11a63af6e', '11d86731-57f0-4f61-9e2d-e62b7c2e31bc', 'c63357c4-7e45-475a-8738-362b73275df2', 'c86ab6f5-763e-4221-b309-b0fca0030598', '7f1968c1-cabe-4036-aa90-0addaf996bbf', '2d554436-a4e1-4bf7-8882-c6aa456b8bcf') AND status = 'active';  -- 기대 0
