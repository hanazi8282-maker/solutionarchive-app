-- target-revive 롤백 20261214T162354 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('d57a7963-e50d-4dd6-9d60-878641158a50'::uuid, 'exhausted', 1),
  ('43c1305c-93be-454e-b6fc-767fff64a885'::uuid, 'exhausted', 0),
  ('9147aa05-a5ff-4c4a-b505-5ca7a4f08e42'::uuid, 'exhausted', 1),
  ('79509364-932a-451e-ba26-e305ad872a11'::uuid, 'exhausted', 1),
  ('1adcda6c-68cc-4d66-977f-3d798194eca7'::uuid, 'exhausted', 1),
  ('ef6b0810-a41d-47a7-a2f6-733daf08dce3'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('d57a7963-e50d-4dd6-9d60-878641158a50', '43c1305c-93be-454e-b6fc-767fff64a885', '9147aa05-a5ff-4c4a-b505-5ca7a4f08e42', '79509364-932a-451e-ba26-e305ad872a11', '1adcda6c-68cc-4d66-977f-3d798194eca7', 'ef6b0810-a41d-47a7-a2f6-733daf08dce3') AND status = 'active';  -- 기대 0
