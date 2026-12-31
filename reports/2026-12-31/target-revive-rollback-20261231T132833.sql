-- target-revive 롤백 20261231T132833 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('83e2493f-8499-4945-8fd0-02f7ba03bb59'::uuid, 'exhausted', 4),
  ('db45f42a-a3df-49f6-a5ec-33dffd758167'::uuid, 'exhausted', 1),
  ('106a72a7-e5ad-40c6-8a4c-5c20e24f86e1'::uuid, 'exhausted', 1),
  ('b5c05224-d9f1-49a3-9299-3f73d5314c16'::uuid, 'exhausted', 3),
  ('0f95526b-34fe-4e27-bc33-09237a725826'::uuid, 'exhausted', 3),
  ('eb0ab296-6a76-48a1-85c1-c714719634b9'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('83e2493f-8499-4945-8fd0-02f7ba03bb59', 'db45f42a-a3df-49f6-a5ec-33dffd758167', '106a72a7-e5ad-40c6-8a4c-5c20e24f86e1', 'b5c05224-d9f1-49a3-9299-3f73d5314c16', '0f95526b-34fe-4e27-bc33-09237a725826', 'eb0ab296-6a76-48a1-85c1-c714719634b9') AND status = 'active';  -- 기대 0
