-- target-revive 롤백 20261216T193242 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0520da69-4b18-44c1-bac6-d05c94a27a72'::uuid, 'exhausted', 1),
  ('69a34ca7-8fe7-43a5-9662-68f098cfaa2e'::uuid, 'exhausted', 1),
  ('a2f7267b-c2b7-418b-8fab-8a5ef096f5dd'::uuid, 'exhausted', 0),
  ('87ab1f50-9b6a-4bbe-a3a3-26b7dc0e032a'::uuid, 'exhausted', 0),
  ('3a26a450-0079-46b6-b87d-591eea60d348'::uuid, 'exhausted', 0),
  ('07997d30-a713-4fbe-990b-2b3f35e7d5f4'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0520da69-4b18-44c1-bac6-d05c94a27a72', '69a34ca7-8fe7-43a5-9662-68f098cfaa2e', 'a2f7267b-c2b7-418b-8fab-8a5ef096f5dd', '87ab1f50-9b6a-4bbe-a3a3-26b7dc0e032a', '3a26a450-0079-46b6-b87d-591eea60d348', '07997d30-a713-4fbe-990b-2b3f35e7d5f4') AND status = 'active';  -- 기대 0
