-- target-revive 롤백 20261207T103349 — 10행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8fe2db70-df18-492e-9e89-ded9674ef8dc'::uuid, 'exhausted', 0),
  ('8d4477af-21bc-43a0-bd3c-c4ea6755e4c2'::uuid, 'exhausted', 0),
  ('340b9f95-5138-4b41-9456-b3549ac3407a'::uuid, 'exhausted', 0),
  ('503469da-6893-444b-b4cb-2948a39e0c4c'::uuid, 'exhausted', 1),
  ('05295a42-eafa-4d77-815c-23b66a254e7f'::uuid, 'exhausted', 1),
  ('c64e5667-7a17-4fac-82fc-ea46092c210d'::uuid, 'exhausted', 1),
  ('b0ccbed6-c2bf-489f-845f-baed4d85f764'::uuid, 'exhausted', 0),
  ('d5957a54-948a-40af-af41-fd366b7718e0'::uuid, 'exhausted', 0),
  ('4eb89003-8b43-4d64-b66c-a1625cd22e2e'::uuid, 'exhausted', 0),
  ('4c429a82-11b4-4c63-99e1-8dffd413a587'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8fe2db70-df18-492e-9e89-ded9674ef8dc', '8d4477af-21bc-43a0-bd3c-c4ea6755e4c2', '340b9f95-5138-4b41-9456-b3549ac3407a', '503469da-6893-444b-b4cb-2948a39e0c4c', '05295a42-eafa-4d77-815c-23b66a254e7f', 'c64e5667-7a17-4fac-82fc-ea46092c210d', 'b0ccbed6-c2bf-489f-845f-baed4d85f764', 'd5957a54-948a-40af-af41-fd366b7718e0', '4eb89003-8b43-4d64-b66c-a1625cd22e2e', '4c429a82-11b4-4c63-99e1-8dffd413a587') AND status = 'active';  -- 기대 0
