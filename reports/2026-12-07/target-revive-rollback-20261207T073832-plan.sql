-- target-revive 롤백 20261207T073832 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('908bfd7f-242e-498c-92b9-9cd18dbd9837'::uuid, 'exhausted', 0),
  ('82f3a55a-f3ca-4703-baf9-bd1f635469a3'::uuid, 'exhausted', 2),
  ('d097ddfc-a59b-4525-8475-f803c6bff6da'::uuid, 'exhausted', 0),
  ('ea516666-a494-4ec4-b56c-276486898f55'::uuid, 'exhausted', 3),
  ('c90f10a3-b0f0-4b61-83fd-2d10cd7fec4b'::uuid, 'exhausted', 2),
  ('4cfc57a3-befc-4b9e-951d-0840fc26ef38'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('908bfd7f-242e-498c-92b9-9cd18dbd9837', '82f3a55a-f3ca-4703-baf9-bd1f635469a3', 'd097ddfc-a59b-4525-8475-f803c6bff6da', 'ea516666-a494-4ec4-b56c-276486898f55', 'c90f10a3-b0f0-4b61-83fd-2d10cd7fec4b', '4cfc57a3-befc-4b9e-951d-0840fc26ef38') AND status = 'active';  -- 기대 0
