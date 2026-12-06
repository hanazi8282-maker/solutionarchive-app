-- target-revive 롤백 20261205T094839 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e37e653b-13e7-4ad9-8143-8fb515f2e9df'::uuid, 'exhausted', 3),
  ('c13cc476-68c4-4769-ae23-f26b18ea9a5d'::uuid, 'exhausted', 3),
  ('004b622d-0934-4c37-90bd-583010ecc4df'::uuid, 'exhausted', 1),
  ('0733a1f6-1e3d-4444-937c-aa2df08d609b'::uuid, 'exhausted', 2),
  ('4a93b57a-59b9-4d36-9dc9-19c68bf268a9'::uuid, 'exhausted', 3),
  ('6d740cb0-6985-4c6e-840e-def87ebe73b3'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e37e653b-13e7-4ad9-8143-8fb515f2e9df', 'c13cc476-68c4-4769-ae23-f26b18ea9a5d', '004b622d-0934-4c37-90bd-583010ecc4df', '0733a1f6-1e3d-4444-937c-aa2df08d609b', '4a93b57a-59b9-4d36-9dc9-19c68bf268a9', '6d740cb0-6985-4c6e-840e-def87ebe73b3') AND status = 'active';  -- 기대 0
