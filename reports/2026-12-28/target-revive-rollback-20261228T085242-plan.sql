-- target-revive 롤백 20261228T085242 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('afd88daa-5b0f-4970-8618-cc23689757be'::uuid, 'exhausted', 1),
  ('86f0c58f-dd02-4213-9d68-dfbbe809ab09'::uuid, 'exhausted', 1),
  ('8f19f5f9-6ce6-4a04-a124-be60a04b733d'::uuid, 'exhausted', 1),
  ('3e5c1129-b5a2-4c39-b228-8a12fba92bed'::uuid, 'exhausted', 1),
  ('86e293ce-5cad-4605-baf4-4a1b5856128c'::uuid, 'exhausted', 1),
  ('15c6b312-859a-4605-87e7-363e1e5f2ec8'::uuid, 'exhausted', 1),
  ('014488fe-4244-4fd5-a4b4-66bf5fe98288'::uuid, 'exhausted', 0),
  ('108170d6-72ac-4cc8-9a2a-edec7092c627'::uuid, 'exhausted', 0),
  ('24f3638c-35eb-42c8-8721-cb26014db80e'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('afd88daa-5b0f-4970-8618-cc23689757be', '86f0c58f-dd02-4213-9d68-dfbbe809ab09', '8f19f5f9-6ce6-4a04-a124-be60a04b733d', '3e5c1129-b5a2-4c39-b228-8a12fba92bed', '86e293ce-5cad-4605-baf4-4a1b5856128c', '15c6b312-859a-4605-87e7-363e1e5f2ec8', '014488fe-4244-4fd5-a4b4-66bf5fe98288', '108170d6-72ac-4cc8-9a2a-edec7092c627', '24f3638c-35eb-42c8-8721-cb26014db80e') AND status = 'active';  -- 기대 0
