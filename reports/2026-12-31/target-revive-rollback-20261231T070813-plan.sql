-- target-revive 롤백 20261231T070813 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('3a3b3a81-5c45-4330-af50-62cb8577a6dc'::uuid, 'exhausted', 1),
  ('f55b6fbd-622b-476b-b65b-4e65f4b0387e'::uuid, 'exhausted', 1),
  ('edce8b2b-e69a-405e-a13b-c40ab69c2f7c'::uuid, 'exhausted', 4),
  ('35b22aad-759f-4e5e-a21d-6684fe11090e'::uuid, 'exhausted', 4),
  ('390b32ad-a86e-4044-b9c3-9e17007f3d1f'::uuid, 'exhausted', 1),
  ('28f43a50-9670-470b-aa45-b1ebba736b22'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('3a3b3a81-5c45-4330-af50-62cb8577a6dc', 'f55b6fbd-622b-476b-b65b-4e65f4b0387e', 'edce8b2b-e69a-405e-a13b-c40ab69c2f7c', '35b22aad-759f-4e5e-a21d-6684fe11090e', '390b32ad-a86e-4044-b9c3-9e17007f3d1f', '28f43a50-9670-470b-aa45-b1ebba736b22') AND status = 'active';  -- 기대 0
