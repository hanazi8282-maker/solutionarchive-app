-- target-revive 롤백 20261228T060825 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ec3fd702-f1b4-47c2-a264-0d3af1a18693'::uuid, 'exhausted', 1),
  ('50d27782-19a1-40b4-ac50-9ecbbba53886'::uuid, 'exhausted', 1),
  ('8d1f5dc7-f8c0-4a85-ac35-46ec04014474'::uuid, 'exhausted', 1),
  ('e1804d14-9515-48aa-9be8-b90ab86807e0'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ec3fd702-f1b4-47c2-a264-0d3af1a18693', '50d27782-19a1-40b4-ac50-9ecbbba53886', '8d1f5dc7-f8c0-4a85-ac35-46ec04014474', 'e1804d14-9515-48aa-9be8-b90ab86807e0') AND status = 'active';  -- 기대 0
