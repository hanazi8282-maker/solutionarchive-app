-- target-revive 롤백 20261230T201833 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8d631d07-963e-42bb-9c3e-bcab274b0823'::uuid, 'exhausted', 0),
  ('399cb7c8-ed78-472e-9d29-3aa9e9a2469b'::uuid, 'exhausted', 0),
  ('1810aed8-70fd-47c6-9046-9743c03cb4f1'::uuid, 'exhausted', 0),
  ('75de475b-9cc0-4c58-89e9-a5436b504e9f'::uuid, 'exhausted', 0),
  ('506204db-a650-44d6-9cc6-0995f806bb6b'::uuid, 'exhausted', 0),
  ('4256ba45-1834-40b1-af60-aad2808ac7b6'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8d631d07-963e-42bb-9c3e-bcab274b0823', '399cb7c8-ed78-472e-9d29-3aa9e9a2469b', '1810aed8-70fd-47c6-9046-9743c03cb4f1', '75de475b-9cc0-4c58-89e9-a5436b504e9f', '506204db-a650-44d6-9cc6-0995f806bb6b', '4256ba45-1834-40b1-af60-aad2808ac7b6') AND status = 'active';  -- 기대 0
