-- target-revive 롤백 20261204T181216 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c68855b3-afe6-4df1-92bc-8d6869de3403'::uuid, 'exhausted', 0),
  ('8aca9640-1423-4cc7-a0a1-cfe36d8b9ca2'::uuid, 'exhausted', 0),
  ('59ec4f93-a9ea-4274-a41d-b56dd8c94a74'::uuid, 'exhausted', 0),
  ('48a707d6-53fc-44e4-99af-8f698c7a29f6'::uuid, 'exhausted', 0),
  ('21a2b333-0918-4add-8913-55a67fca1239'::uuid, 'exhausted', 0),
  ('b043385e-5d1f-49bd-8236-124a7362824c'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c68855b3-afe6-4df1-92bc-8d6869de3403', '8aca9640-1423-4cc7-a0a1-cfe36d8b9ca2', '59ec4f93-a9ea-4274-a41d-b56dd8c94a74', '48a707d6-53fc-44e4-99af-8f698c7a29f6', '21a2b333-0918-4add-8913-55a67fca1239', 'b043385e-5d1f-49bd-8236-124a7362824c') AND status = 'active';  -- 기대 0
