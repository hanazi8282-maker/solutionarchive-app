-- target-revive 롤백 20261225T123553 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('bc4377fe-47b0-4418-88df-b3d100642c73'::uuid, 'exhausted', 1),
  ('0c816381-ef3f-4dfe-94be-ad81714d244d'::uuid, 'exhausted', 1),
  ('2a9f47dc-7000-4af1-9db1-a07cc2fbed64'::uuid, 'exhausted', 1),
  ('5b2a8558-70a1-43b8-b55c-f306bdf92ad2'::uuid, 'exhausted', 0),
  ('15a626bc-ac58-48fc-a940-b97ca055aa7d'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('bc4377fe-47b0-4418-88df-b3d100642c73', '0c816381-ef3f-4dfe-94be-ad81714d244d', '2a9f47dc-7000-4af1-9db1-a07cc2fbed64', '5b2a8558-70a1-43b8-b55c-f306bdf92ad2', '15a626bc-ac58-48fc-a940-b97ca055aa7d') AND status = 'active';  -- 기대 0
