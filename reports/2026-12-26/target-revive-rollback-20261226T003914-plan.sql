-- target-revive 롤백 20261226T003914 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7502972e-6a17-4ec1-925f-bb511617c1d8'::uuid, 'exhausted', 1),
  ('aead09d8-21ed-4525-8741-7c857b502180'::uuid, 'exhausted', 0),
  ('3f4e3f91-382a-4336-b7d7-9cccb64e28ee'::uuid, 'exhausted', 1),
  ('6c849b3d-77d3-4548-85e9-07ec6cbb6775'::uuid, 'exhausted', 1),
  ('31275d77-2b6b-42df-be95-390927473117'::uuid, 'exhausted', 1),
  ('bb9de02e-2a55-44c2-8d8e-33b9b292fd49'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7502972e-6a17-4ec1-925f-bb511617c1d8', 'aead09d8-21ed-4525-8741-7c857b502180', '3f4e3f91-382a-4336-b7d7-9cccb64e28ee', '6c849b3d-77d3-4548-85e9-07ec6cbb6775', '31275d77-2b6b-42df-be95-390927473117', 'bb9de02e-2a55-44c2-8d8e-33b9b292fd49') AND status = 'active';  -- 기대 0
