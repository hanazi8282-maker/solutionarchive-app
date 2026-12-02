-- target-revive 롤백 20261202T115239 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c63357c4-7e45-475a-8738-362b73275df2'::uuid, 'exhausted', 0),
  ('c86ab6f5-763e-4221-b309-b0fca0030598'::uuid, 'exhausted', 0),
  ('7f1968c1-cabe-4036-aa90-0addaf996bbf'::uuid, 'exhausted', 0),
  ('2d554436-a4e1-4bf7-8882-c6aa456b8bcf'::uuid, 'exhausted', 0),
  ('db45f42a-a3df-49f6-a5ec-33dffd758167'::uuid, 'exhausted', 0),
  ('106a72a7-e5ad-40c6-8a4c-5c20e24f86e1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c63357c4-7e45-475a-8738-362b73275df2', 'c86ab6f5-763e-4221-b309-b0fca0030598', '7f1968c1-cabe-4036-aa90-0addaf996bbf', '2d554436-a4e1-4bf7-8882-c6aa456b8bcf', 'db45f42a-a3df-49f6-a5ec-33dffd758167', '106a72a7-e5ad-40c6-8a4c-5c20e24f86e1') AND status = 'active';  -- 기대 0
