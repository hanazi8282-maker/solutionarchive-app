-- target-revive 롤백 20261221T234738 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('618bee8a-a95d-4d8a-b776-3ba32f179423'::uuid, 'exhausted', 0),
  ('f7b2962a-390b-4920-a5cd-5d8a055b967c'::uuid, 'exhausted', 0),
  ('e5c88ad2-2630-4bf4-9543-fa5a1bd2cbaf'::uuid, 'exhausted', 0),
  ('467fffbe-3099-443d-825e-174e81b1ab85'::uuid, 'exhausted', 0),
  ('67049c59-bada-468a-b69e-b0dd65eec60d'::uuid, 'exhausted', 0),
  ('046cc889-2d03-40b7-b86d-95a8b27fce10'::uuid, 'exhausted', 0),
  ('3cac2a9e-e226-42dd-88f1-86c29f648362'::uuid, 'exhausted', 1),
  ('08a0829b-1d2f-437b-912b-7a888c3635e5'::uuid, 'exhausted', 1),
  ('4ca46c08-36e7-419d-9137-0a6adc1a59ce'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('618bee8a-a95d-4d8a-b776-3ba32f179423', 'f7b2962a-390b-4920-a5cd-5d8a055b967c', 'e5c88ad2-2630-4bf4-9543-fa5a1bd2cbaf', '467fffbe-3099-443d-825e-174e81b1ab85', '67049c59-bada-468a-b69e-b0dd65eec60d', '046cc889-2d03-40b7-b86d-95a8b27fce10', '3cac2a9e-e226-42dd-88f1-86c29f648362', '08a0829b-1d2f-437b-912b-7a888c3635e5', '4ca46c08-36e7-419d-9137-0a6adc1a59ce') AND status = 'active';  -- 기대 0
