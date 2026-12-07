-- target-revive 롤백 20261207T160824 — 10행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('dc09983d-e350-44d5-9c83-fa90c990c708'::uuid, 'exhausted', 1),
  ('7b9551aa-ef6e-4849-a603-01d3676c47e0'::uuid, 'exhausted', 1),
  ('1ebe8733-2e5d-49e4-9cb3-b8e1b94222c4'::uuid, 'exhausted', 1),
  ('f9ad591c-5e29-46b4-ba39-6b76aea50695'::uuid, 'exhausted', 1),
  ('f16dfccc-7be1-46f8-9938-2f6e6aa4a1f9'::uuid, 'exhausted', 1),
  ('a6e8a562-e921-4b0f-8dc6-6220576b0e8e'::uuid, 'exhausted', 1),
  ('3f5b77d3-afef-4f36-afa2-f587d8ba7539'::uuid, 'exhausted', 0),
  ('0b11bb73-babc-4654-8775-6d68fa35e9dd'::uuid, 'exhausted', 0),
  ('35568cbe-9a37-4f01-81be-33a740cff3c8'::uuid, 'exhausted', 0),
  ('ebd45b7e-8118-44de-8c98-f49c0ce067a3'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('dc09983d-e350-44d5-9c83-fa90c990c708', '7b9551aa-ef6e-4849-a603-01d3676c47e0', '1ebe8733-2e5d-49e4-9cb3-b8e1b94222c4', 'f9ad591c-5e29-46b4-ba39-6b76aea50695', 'f16dfccc-7be1-46f8-9938-2f6e6aa4a1f9', 'a6e8a562-e921-4b0f-8dc6-6220576b0e8e', '3f5b77d3-afef-4f36-afa2-f587d8ba7539', '0b11bb73-babc-4654-8775-6d68fa35e9dd', '35568cbe-9a37-4f01-81be-33a740cff3c8', 'ebd45b7e-8118-44de-8c98-f49c0ce067a3') AND status = 'active';  -- 기대 0
