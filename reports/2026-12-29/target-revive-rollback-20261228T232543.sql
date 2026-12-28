-- target-revive 롤백 20261228T232543 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('5047c779-f0fb-4fda-831a-53bee9259c8a'::uuid, 'exhausted', 0),
  ('4625486a-c48d-4186-98d3-c9ad1f494cbb'::uuid, 'exhausted', 0),
  ('8145e13a-0bf5-4749-9ac1-8619e6f59b75'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('5047c779-f0fb-4fda-831a-53bee9259c8a', '4625486a-c48d-4186-98d3-c9ad1f494cbb', '8145e13a-0bf5-4749-9ac1-8619e6f59b75') AND status = 'active';  -- 기대 0
