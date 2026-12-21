-- target-revive 롤백 20261221T214333 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('b7c302fc-d2d3-467e-bef1-845f3d587b69'::uuid, 'exhausted', 0),
  ('0e9366d2-116a-48b0-b752-6093ac7b8307'::uuid, 'exhausted', 0),
  ('3afb0ed1-275f-4fe0-ad96-9482274b03a9'::uuid, 'exhausted', 0),
  ('e686ec3d-9512-4e21-920e-2d6660261606'::uuid, 'exhausted', 0),
  ('3a1efaef-50c4-44f6-9584-f7fa5e18d61a'::uuid, 'exhausted', 0),
  ('f32e2eef-7802-4a1c-9e18-b05c86fd73fe'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('b7c302fc-d2d3-467e-bef1-845f3d587b69', '0e9366d2-116a-48b0-b752-6093ac7b8307', '3afb0ed1-275f-4fe0-ad96-9482274b03a9', 'e686ec3d-9512-4e21-920e-2d6660261606', '3a1efaef-50c4-44f6-9584-f7fa5e18d61a', 'f32e2eef-7802-4a1c-9e18-b05c86fd73fe') AND status = 'active';  -- 기대 0
