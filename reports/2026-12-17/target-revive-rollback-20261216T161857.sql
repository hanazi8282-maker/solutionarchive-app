-- target-revive 롤백 20261216T161857 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('d52c8e04-0775-4848-a336-17341c6b963b'::uuid, 'exhausted', 0),
  ('3a1f070c-eb86-427d-b865-cd1fe8587dd0'::uuid, 'exhausted', 0),
  ('17bdb482-abea-4d4a-bba0-26fcecfd0651'::uuid, 'exhausted', 1),
  ('3fc7d5dd-95bc-40f8-93d3-f704f0369a64'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('d52c8e04-0775-4848-a336-17341c6b963b', '3a1f070c-eb86-427d-b865-cd1fe8587dd0', '17bdb482-abea-4d4a-bba0-26fcecfd0651', '3fc7d5dd-95bc-40f8-93d3-f704f0369a64') AND status = 'active';  -- 기대 0
