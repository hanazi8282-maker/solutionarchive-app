-- target-revive 롤백 20261217T155532 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f3092af1-ef1f-401f-8c2c-c8c601d17548'::uuid, 'exhausted', 1),
  ('061389f3-eb6d-4578-b25d-de1f4b3623cd'::uuid, 'exhausted', 1),
  ('de656bc2-4155-44f0-9e41-9017a913f0a3'::uuid, 'exhausted', 1),
  ('d0850e3e-f803-4408-8461-517eeaa27acb'::uuid, 'exhausted', 1),
  ('d0f98ead-aefa-409c-958c-d9f91f473d91'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f3092af1-ef1f-401f-8c2c-c8c601d17548', '061389f3-eb6d-4578-b25d-de1f4b3623cd', 'de656bc2-4155-44f0-9e41-9017a913f0a3', 'd0850e3e-f803-4408-8461-517eeaa27acb', 'd0f98ead-aefa-409c-958c-d9f91f473d91') AND status = 'active';  -- 기대 0
