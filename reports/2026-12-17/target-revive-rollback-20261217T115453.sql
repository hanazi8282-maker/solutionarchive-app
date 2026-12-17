-- target-revive 롤백 20261217T115453 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('75bb4c68-590d-4d49-b387-9d65799121b4'::uuid, 'exhausted', 1),
  ('02f29729-a39f-4c10-91a7-6fa7cef9b728'::uuid, 'exhausted', 1),
  ('d68fc3d7-54d5-4e2e-8223-615be1158ff1'::uuid, 'exhausted', 0),
  ('ba0a3d58-2882-4196-b51b-c7fc836e02ac'::uuid, 'exhausted', 1),
  ('d708d5ad-efff-4ee4-b3bc-cbd34ae81983'::uuid, 'exhausted', 1),
  ('88b79c3c-ebf2-4565-a4a6-942095967b57'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('75bb4c68-590d-4d49-b387-9d65799121b4', '02f29729-a39f-4c10-91a7-6fa7cef9b728', 'd68fc3d7-54d5-4e2e-8223-615be1158ff1', 'ba0a3d58-2882-4196-b51b-c7fc836e02ac', 'd708d5ad-efff-4ee4-b3bc-cbd34ae81983', '88b79c3c-ebf2-4565-a4a6-942095967b57') AND status = 'active';  -- 기대 0
