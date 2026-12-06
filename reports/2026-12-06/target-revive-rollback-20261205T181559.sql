-- target-revive 롤백 20261205T181559 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e8645905-61a8-4b2a-82c1-bd72afd16162'::uuid, 'exhausted', 2),
  ('71e7d045-f598-482a-915b-9f330c6a0531'::uuid, 'exhausted', 2),
  ('4b50f7d1-5c66-42f8-be1c-141452e001d9'::uuid, 'exhausted', 3),
  ('cd0e012b-10cf-4475-898b-acc3d75a038a'::uuid, 'exhausted', 2),
  ('e494487e-958f-4128-921c-c3c76efddfa3'::uuid, 'exhausted', 1),
  ('5cd4c7fc-d9cd-4c9e-bde5-ea397dd460eb'::uuid, 'exhausted', 4)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e8645905-61a8-4b2a-82c1-bd72afd16162', '71e7d045-f598-482a-915b-9f330c6a0531', '4b50f7d1-5c66-42f8-be1c-141452e001d9', 'cd0e012b-10cf-4475-898b-acc3d75a038a', 'e494487e-958f-4128-921c-c3c76efddfa3', '5cd4c7fc-d9cd-4c9e-bde5-ea397dd460eb') AND status = 'active';  -- 기대 0
