-- target-revive 롤백 20261223T220709 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ecc32188-7fd8-47ec-859b-5b0ba0c2901c'::uuid, 'exhausted', 0),
  ('519d3f28-befe-444d-aad7-a097ae7e31a6'::uuid, 'exhausted', 0),
  ('68f0549c-82d8-47a3-b2a4-6f05cb82d01d'::uuid, 'exhausted', 0),
  ('bc26b191-0364-4312-828f-dfe374b50837'::uuid, 'exhausted', 0),
  ('7e132bd9-5b99-4c70-af44-25cfe8c92865'::uuid, 'exhausted', 0),
  ('ad23e00c-5708-4784-9620-ea3bca73ee2e'::uuid, 'exhausted', 0),
  ('d21784b5-6570-4458-81ec-232eb199a4f6'::uuid, 'exhausted', 1),
  ('ed619251-f6fd-48d1-8a02-daf2e0db7acc'::uuid, 'exhausted', 0),
  ('288b732c-3e92-4353-859f-27d427895f37'::uuid, 'exhausted', 1),
  ('21420022-1f05-4c8e-8eab-cbdf450f02dc'::uuid, 'exhausted', 0),
  ('781c6724-10a7-42ee-a64b-4979132e99d7'::uuid, 'exhausted', 0),
  ('c4e9860a-95a8-416e-8718-b1f5af368682'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ecc32188-7fd8-47ec-859b-5b0ba0c2901c', '519d3f28-befe-444d-aad7-a097ae7e31a6', '68f0549c-82d8-47a3-b2a4-6f05cb82d01d', 'bc26b191-0364-4312-828f-dfe374b50837', '7e132bd9-5b99-4c70-af44-25cfe8c92865', 'ad23e00c-5708-4784-9620-ea3bca73ee2e', 'd21784b5-6570-4458-81ec-232eb199a4f6', 'ed619251-f6fd-48d1-8a02-daf2e0db7acc', '288b732c-3e92-4353-859f-27d427895f37', '21420022-1f05-4c8e-8eab-cbdf450f02dc', '781c6724-10a7-42ee-a64b-4979132e99d7', 'c4e9860a-95a8-416e-8718-b1f5af368682') AND status = 'active';  -- 기대 0
