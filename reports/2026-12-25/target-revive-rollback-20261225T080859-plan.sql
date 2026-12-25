-- target-revive 롤백 20261225T080859 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8911038d-f040-45b2-b024-e2fef50a1391'::uuid, 'exhausted', 1),
  ('fc26344e-7fd0-4e62-b4eb-73c11a4548c5'::uuid, 'exhausted', 1),
  ('2d53dc0f-98dc-457f-9cfd-b6607cca0942'::uuid, 'exhausted', 1),
  ('dbf14447-216e-46bc-b669-ceb6ec6e7897'::uuid, 'exhausted', 1),
  ('4cb99774-f26c-4402-9a70-4121235fc010'::uuid, 'exhausted', 0),
  ('d5b50bd7-918b-417f-b57d-f70d1738134c'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8911038d-f040-45b2-b024-e2fef50a1391', 'fc26344e-7fd0-4e62-b4eb-73c11a4548c5', '2d53dc0f-98dc-457f-9cfd-b6607cca0942', 'dbf14447-216e-46bc-b669-ceb6ec6e7897', '4cb99774-f26c-4402-9a70-4121235fc010', 'd5b50bd7-918b-417f-b57d-f70d1738134c') AND status = 'active';  -- 기대 0
