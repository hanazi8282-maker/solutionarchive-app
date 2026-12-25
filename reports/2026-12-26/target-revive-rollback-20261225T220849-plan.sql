-- target-revive 롤백 20261225T220849 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('179d572e-2157-4979-b2d3-0e9bd04ee85b'::uuid, 'exhausted', 0),
  ('a88ecfb3-bbe1-4384-b61f-cd25789a90f0'::uuid, 'exhausted', 1),
  ('0d7a46fb-92c2-4b90-8bf7-81cd53f7483c'::uuid, 'exhausted', 0),
  ('74553988-c08e-4974-8a40-9796d63efc1e'::uuid, 'exhausted', 1),
  ('2666602c-ad64-4bf3-8012-6454d40273ef'::uuid, 'exhausted', 1),
  ('7588e448-2abb-4387-97e0-ffdcf88bb348'::uuid, 'exhausted', 0),
  ('04ead340-b25d-4f4b-8d0d-0411bddc1a2f'::uuid, 'exhausted', 0),
  ('fd17ef4d-e526-4f5d-8ccd-0dacf4e638a4'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('179d572e-2157-4979-b2d3-0e9bd04ee85b', 'a88ecfb3-bbe1-4384-b61f-cd25789a90f0', '0d7a46fb-92c2-4b90-8bf7-81cd53f7483c', '74553988-c08e-4974-8a40-9796d63efc1e', '2666602c-ad64-4bf3-8012-6454d40273ef', '7588e448-2abb-4387-97e0-ffdcf88bb348', '04ead340-b25d-4f4b-8d0d-0411bddc1a2f', 'fd17ef4d-e526-4f5d-8ccd-0dacf4e638a4') AND status = 'active';  -- 기대 0
