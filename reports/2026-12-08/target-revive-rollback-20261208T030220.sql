-- target-revive 롤백 20261208T030220 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('6e3ec008-38f4-44af-9971-7039f3b790ce'::uuid, 'exhausted', 1),
  ('5c0eb015-5a2e-4a81-b060-650de6dbc80d'::uuid, 'exhausted', 0),
  ('5b461602-bef3-498d-8a7e-0261955d5b4a'::uuid, 'exhausted', 1),
  ('76de6efe-7800-4f49-a063-8ad8c015d2b7'::uuid, 'exhausted', 1),
  ('4e7aac99-9a4a-4ef7-be71-5b2320811a8a'::uuid, 'exhausted', 1),
  ('8ce9bf0c-3f82-4e11-98e1-554065eba325'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('6e3ec008-38f4-44af-9971-7039f3b790ce', '5c0eb015-5a2e-4a81-b060-650de6dbc80d', '5b461602-bef3-498d-8a7e-0261955d5b4a', '76de6efe-7800-4f49-a063-8ad8c015d2b7', '4e7aac99-9a4a-4ef7-be71-5b2320811a8a', '8ce9bf0c-3f82-4e11-98e1-554065eba325') AND status = 'active';  -- 기대 0
