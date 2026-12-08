-- target-revive 롤백 20261208T065505 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('9a13a09a-df5a-4415-be38-da6ec1404838'::uuid, 'exhausted', 1),
  ('1da9acd6-81d7-48d7-a5c1-5a5d16062f5a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('9a13a09a-df5a-4415-be38-da6ec1404838', '1da9acd6-81d7-48d7-a5c1-5a5d16062f5a') AND status = 'active';  -- 기대 0
