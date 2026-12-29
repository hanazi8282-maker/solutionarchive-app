-- target-revive 롤백 20261229T172749 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('eb14a7a6-2896-48b3-8d00-2555677cfe82'::uuid, 'exhausted', 0),
  ('2a1a301d-4cd5-4a88-b83b-6909cde7a229'::uuid, 'exhausted', 0),
  ('3ec331cf-f993-480c-89f3-e871114b7357'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('eb14a7a6-2896-48b3-8d00-2555677cfe82', '2a1a301d-4cd5-4a88-b83b-6909cde7a229', '3ec331cf-f993-480c-89f3-e871114b7357') AND status = 'active';  -- 기대 0
