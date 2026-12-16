-- target-revive 롤백 20261216T214927 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('1b0af983-4a33-43a7-99f9-c1f46675cc99'::uuid, 'exhausted', 0),
  ('cc65474c-fb03-445a-a063-111f055a4cac'::uuid, 'exhausted', 0),
  ('99d5a67c-d490-475f-9afc-3bacb44614cf'::uuid, 'exhausted', 0),
  ('435e9fdd-1e18-4a16-88bb-15a94ec5d383'::uuid, 'exhausted', 1),
  ('9b8a50cd-3cf1-4fbd-8797-06405983beff'::uuid, 'exhausted', 0),
  ('dd878b2d-995a-4872-af4b-dc964dfffdd8'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('1b0af983-4a33-43a7-99f9-c1f46675cc99', 'cc65474c-fb03-445a-a063-111f055a4cac', '99d5a67c-d490-475f-9afc-3bacb44614cf', '435e9fdd-1e18-4a16-88bb-15a94ec5d383', '9b8a50cd-3cf1-4fbd-8797-06405983beff', 'dd878b2d-995a-4872-af4b-dc964dfffdd8') AND status = 'active';  -- 기대 0
