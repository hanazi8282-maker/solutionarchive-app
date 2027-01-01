-- target-revive 롤백 20261229T205114 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('5fc59408-7325-4607-ac65-ed3cc4c683d8'::uuid, 'exhausted', 2),
  ('cbaf404e-71d6-45e7-8764-8ecc484c5a05'::uuid, 'exhausted', 0),
  ('8984a16c-c0ec-4919-aef4-3d2e6057c520'::uuid, 'exhausted', 0),
  ('609f863b-16a6-49eb-9e67-06ba5a9ee176'::uuid, 'exhausted', 2),
  ('8961d26b-a843-4f8b-9e06-732fd053ccfb'::uuid, 'exhausted', 0),
  ('e18bfc40-3829-49f9-a7f2-c6b67a31b45d'::uuid, 'exhausted', 0),
  ('7c812ce1-ab48-4817-90b0-e8956dee23e3'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('5fc59408-7325-4607-ac65-ed3cc4c683d8', 'cbaf404e-71d6-45e7-8764-8ecc484c5a05', '8984a16c-c0ec-4919-aef4-3d2e6057c520', '609f863b-16a6-49eb-9e67-06ba5a9ee176', '8961d26b-a843-4f8b-9e06-732fd053ccfb', 'e18bfc40-3829-49f9-a7f2-c6b67a31b45d', '7c812ce1-ab48-4817-90b0-e8956dee23e3') AND status = 'active';  -- 기대 0
