-- target-revive 롤백 20261228T143835 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('41d7e307-a7f2-4571-9b96-56b18a446920'::uuid, 'exhausted', 1),
  ('6f35d7f2-1395-4be3-beee-cb355f48c9b8'::uuid, 'exhausted', 1),
  ('92c86a59-a4cf-4d2e-a369-c799b99e998c'::uuid, 'exhausted', 0),
  ('a810d0a0-f2f1-4936-aa43-0b9a581b7190'::uuid, 'exhausted', 0),
  ('7bf36aeb-60e1-4f62-901c-c29fa37edc73'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('41d7e307-a7f2-4571-9b96-56b18a446920', '6f35d7f2-1395-4be3-beee-cb355f48c9b8', '92c86a59-a4cf-4d2e-a369-c799b99e998c', 'a810d0a0-f2f1-4936-aa43-0b9a581b7190', '7bf36aeb-60e1-4f62-901c-c29fa37edc73') AND status = 'active';  -- 기대 0
