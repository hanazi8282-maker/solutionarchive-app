-- target-revive 롤백 20261221T133042 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('39592c88-0528-47e7-9e0e-c7f3b5a38a81'::uuid, 'exhausted', 0),
  ('b50f7fdc-c678-436d-8e64-a10f37efde13'::uuid, 'exhausted', 0),
  ('edc016bb-c76d-4737-aa2b-14d049fe5697'::uuid, 'exhausted', 0),
  ('f076d9f6-caa2-453d-90ba-47da41de0857'::uuid, 'exhausted', 0),
  ('cd9c1391-9f3c-473c-bfc6-f8ee857184dd'::uuid, 'exhausted', 0),
  ('2bcc40a5-2e24-47a3-a8b8-78c954a07747'::uuid, 'exhausted', 0),
  ('3ee97bb2-797c-4f90-b24a-e340a82580f1'::uuid, 'exhausted', 1),
  ('f7301486-1652-4d04-897f-618053e9a880'::uuid, 'exhausted', 1),
  ('873a7030-2f5d-45eb-99d1-b2b6ea90cae0'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('39592c88-0528-47e7-9e0e-c7f3b5a38a81', 'b50f7fdc-c678-436d-8e64-a10f37efde13', 'edc016bb-c76d-4737-aa2b-14d049fe5697', 'f076d9f6-caa2-453d-90ba-47da41de0857', 'cd9c1391-9f3c-473c-bfc6-f8ee857184dd', '2bcc40a5-2e24-47a3-a8b8-78c954a07747', '3ee97bb2-797c-4f90-b24a-e340a82580f1', 'f7301486-1652-4d04-897f-618053e9a880', '873a7030-2f5d-45eb-99d1-b2b6ea90cae0') AND status = 'active';  -- 기대 0
