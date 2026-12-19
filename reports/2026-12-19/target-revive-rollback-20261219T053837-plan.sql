-- target-revive 롤백 20261219T053837 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('a9832d68-d04f-47e5-88d0-06c08b8825d1'::uuid, 'exhausted', 1),
  ('1e02b216-0e1b-46ac-8b77-175028c43339'::uuid, 'exhausted', 1),
  ('49e7de22-3e79-4b3b-82ab-7579cf9f0218'::uuid, 'exhausted', 1),
  ('ad34e6e4-096a-4426-a6d7-5c61297357a1'::uuid, 'exhausted', 1),
  ('7c704a39-a929-417d-9ab5-9d523567456b'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('a9832d68-d04f-47e5-88d0-06c08b8825d1', '1e02b216-0e1b-46ac-8b77-175028c43339', '49e7de22-3e79-4b3b-82ab-7579cf9f0218', 'ad34e6e4-096a-4426-a6d7-5c61297357a1', '7c704a39-a929-417d-9ab5-9d523567456b') AND status = 'active';  -- 기대 0
