-- target-revive 롤백 20261204T102722 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('be293f89-9e7c-4327-82e7-c6e30a8d28a0'::uuid, 'exhausted', 0),
  ('8fcc2101-74b6-4a4a-92a7-191db4c9b017'::uuid, 'exhausted', 0),
  ('a38e1ef4-cf11-482e-9793-a20fe608382a'::uuid, 'exhausted', 0),
  ('0a2863aa-9463-448b-bb32-318dfab88b6e'::uuid, 'exhausted', 0),
  ('49a3914e-2377-400c-9177-e15873b916a4'::uuid, 'exhausted', 0),
  ('febe49d7-8978-46d0-972d-4dd523f2c454'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('be293f89-9e7c-4327-82e7-c6e30a8d28a0', '8fcc2101-74b6-4a4a-92a7-191db4c9b017', 'a38e1ef4-cf11-482e-9793-a20fe608382a', '0a2863aa-9463-448b-bb32-318dfab88b6e', '49a3914e-2377-400c-9177-e15873b916a4', 'febe49d7-8978-46d0-972d-4dd523f2c454') AND status = 'active';  -- 기대 0
