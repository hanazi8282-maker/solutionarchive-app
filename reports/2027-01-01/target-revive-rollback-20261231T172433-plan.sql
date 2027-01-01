-- target-revive 롤백 20261231T172433 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ae45b7fb-1311-42ae-91bb-13187538b891'::uuid, 'exhausted', 3),
  ('c87397f5-3823-4a50-8e21-f661546cca8b'::uuid, 'exhausted', 0),
  ('60eb4db9-62b3-4e7a-947c-b03b40e0bc4b'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ae45b7fb-1311-42ae-91bb-13187538b891', 'c87397f5-3823-4a50-8e21-f661546cca8b', '60eb4db9-62b3-4e7a-947c-b03b40e0bc4b') AND status = 'active';  -- 기대 0
