-- target-revive 롤백 20261222T222215 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('248ffb19-0f35-43e7-a94d-a9aac353c566'::uuid, 'exhausted', 1),
  ('01dcab8d-e971-4032-8094-699a1114114d'::uuid, 'exhausted', 1),
  ('fe76c570-ef44-4209-a79a-29388c9ef9a1'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('248ffb19-0f35-43e7-a94d-a9aac353c566', '01dcab8d-e971-4032-8094-699a1114114d', 'fe76c570-ef44-4209-a79a-29388c9ef9a1') AND status = 'active';  -- 기대 0
