-- target-revive 롤백 20261229T031645 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7157d58c-cdb3-4238-9161-be79b7987b56'::uuid, 'exhausted', 0),
  ('0666bd60-9732-4eac-9e62-fb4f411dda46'::uuid, 'exhausted', 0),
  ('731c3eca-222d-4ac9-9868-f701306ad450'::uuid, 'exhausted', 1),
  ('1637caba-1eea-4a55-98b0-f883d87de10f'::uuid, 'exhausted', 1),
  ('44cd640c-1673-4f54-adaf-9eb981c8d853'::uuid, 'exhausted', 1),
  ('ebd809c1-8de7-4f0a-b5f3-a11ab048f788'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7157d58c-cdb3-4238-9161-be79b7987b56', '0666bd60-9732-4eac-9e62-fb4f411dda46', '731c3eca-222d-4ac9-9868-f701306ad450', '1637caba-1eea-4a55-98b0-f883d87de10f', '44cd640c-1673-4f54-adaf-9eb981c8d853', 'ebd809c1-8de7-4f0a-b5f3-a11ab048f788') AND status = 'active';  -- 기대 0
