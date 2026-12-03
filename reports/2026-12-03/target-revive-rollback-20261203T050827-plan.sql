-- target-revive 롤백 20261203T050827 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4fca2d18-e047-4428-b9c5-3b612010850d'::uuid, 'exhausted', 30),
  ('17a5f476-131b-4d03-823f-5b6a18d89653'::uuid, 'exhausted', 0),
  ('e1dd548f-0ac8-4ec1-b78b-600ce1ba5daf'::uuid, 'exhausted', 0),
  ('04cbca92-05d4-4da0-b07d-9ea7dda94df1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4fca2d18-e047-4428-b9c5-3b612010850d', '17a5f476-131b-4d03-823f-5b6a18d89653', 'e1dd548f-0ac8-4ec1-b78b-600ce1ba5daf', '04cbca92-05d4-4da0-b07d-9ea7dda94df1') AND status = 'active';  -- 기대 0
