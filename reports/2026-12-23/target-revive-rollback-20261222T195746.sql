-- target-revive 롤백 20261222T195746 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('54adfb14-958b-49a2-9826-57b0a0c2e32d'::uuid, 'exhausted', 0),
  ('e2e05319-8f3a-431d-9376-7b9b1f28961e'::uuid, 'exhausted', 1),
  ('22c435ee-f150-4a66-9805-a4dc70fd3e09'::uuid, 'exhausted', 1),
  ('2ec39b87-e0ae-4011-8519-0bc5c1ae18ba'::uuid, 'exhausted', 1),
  ('40f1b1ec-3a1f-4ff0-a482-ee660622287e'::uuid, 'exhausted', 0),
  ('8062e446-85e6-454a-a9b1-284b19e7a1a5'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('54adfb14-958b-49a2-9826-57b0a0c2e32d', 'e2e05319-8f3a-431d-9376-7b9b1f28961e', '22c435ee-f150-4a66-9805-a4dc70fd3e09', '2ec39b87-e0ae-4011-8519-0bc5c1ae18ba', '40f1b1ec-3a1f-4ff0-a482-ee660622287e', '8062e446-85e6-454a-a9b1-284b19e7a1a5') AND status = 'active';  -- 기대 0
