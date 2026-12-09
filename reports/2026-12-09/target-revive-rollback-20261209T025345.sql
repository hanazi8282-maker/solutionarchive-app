-- target-revive 롤백 20261209T025345 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('51f418ca-37d2-4678-a861-0dfbfbb1d744'::uuid, 'exhausted', 31),
  ('4dabbbc0-63b8-41f0-91ce-769cfc33d724'::uuid, 'exhausted', 1),
  ('a0ea7b58-2bcf-40a3-b409-72e4ee30137c'::uuid, 'exhausted', 1),
  ('2d543037-30f5-43c8-bed4-6360d3066432'::uuid, 'exhausted', 1),
  ('25583880-8a30-4424-bb03-8741d3fa035c'::uuid, 'exhausted', 1),
  ('06653e11-de84-48f2-8a52-10713ce1783d'::uuid, 'exhausted', 1),
  ('c57416c7-1851-4a13-a6ce-3edc733b49f9'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('51f418ca-37d2-4678-a861-0dfbfbb1d744', '4dabbbc0-63b8-41f0-91ce-769cfc33d724', 'a0ea7b58-2bcf-40a3-b409-72e4ee30137c', '2d543037-30f5-43c8-bed4-6360d3066432', '25583880-8a30-4424-bb03-8741d3fa035c', '06653e11-de84-48f2-8a52-10713ce1783d', 'c57416c7-1851-4a13-a6ce-3edc733b49f9') AND status = 'active';  -- 기대 0
