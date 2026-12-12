-- target-revive 롤백 20261212T210113 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('a5d2139a-561c-4f0f-844e-960e0c63d424'::uuid, 'exhausted', 1),
  ('ce829cb1-0694-4c6c-9f55-e54946e115ac'::uuid, 'exhausted', 0),
  ('c37b3b17-d8f7-4af6-b8b3-00d3a7e4d303'::uuid, 'exhausted', 1),
  ('e7f3b01f-d897-4d67-a1ad-3c5e4daa9fa7'::uuid, 'exhausted', 0),
  ('7472b4d5-1d09-4ac1-b3aa-819f5a8799a2'::uuid, 'exhausted', 0),
  ('cd7b4212-bb06-4dea-8210-9ccbcfb5b4f3'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('a5d2139a-561c-4f0f-844e-960e0c63d424', 'ce829cb1-0694-4c6c-9f55-e54946e115ac', 'c37b3b17-d8f7-4af6-b8b3-00d3a7e4d303', 'e7f3b01f-d897-4d67-a1ad-3c5e4daa9fa7', '7472b4d5-1d09-4ac1-b3aa-819f5a8799a2', 'cd7b4212-bb06-4dea-8210-9ccbcfb5b4f3') AND status = 'active';  -- 기대 0
