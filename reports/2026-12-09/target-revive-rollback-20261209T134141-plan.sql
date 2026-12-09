-- target-revive 롤백 20261209T134141 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7e087afc-3e16-437b-a9b1-7cc6de953133'::uuid, 'exhausted', 1),
  ('ac24f54c-699a-4d59-b11f-f3189548e145'::uuid, 'exhausted', 1),
  ('7b1c6b2e-37d3-4224-9c33-62063b3c7399'::uuid, 'exhausted', 0),
  ('ad2a5c15-4319-43ef-8a45-264a37057599'::uuid, 'exhausted', 0),
  ('06d9a429-1cb9-4a72-b220-e9b98e45b590'::uuid, 'exhausted', 0),
  ('4a3096f4-6c9d-415d-8227-5b9b69afe6d1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7e087afc-3e16-437b-a9b1-7cc6de953133', 'ac24f54c-699a-4d59-b11f-f3189548e145', '7b1c6b2e-37d3-4224-9c33-62063b3c7399', 'ad2a5c15-4319-43ef-8a45-264a37057599', '06d9a429-1cb9-4a72-b220-e9b98e45b590', '4a3096f4-6c9d-415d-8227-5b9b69afe6d1') AND status = 'active';  -- 기대 0
