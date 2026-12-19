-- target-revive 롤백 20261219T070015 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('bd08ad8f-6d45-4151-8237-d1d83dff9dbb'::uuid, 'exhausted', 1),
  ('71b0299a-6941-4487-85a0-82f7898e36ce'::uuid, 'exhausted', 1),
  ('3d588b47-c4eb-4aab-a092-14ecf0809bb7'::uuid, 'exhausted', 1),
  ('4dc1329f-b0ef-492b-82b5-add89eb9e016'::uuid, 'exhausted', 1),
  ('63d6538b-6d14-4604-8a5e-23b6902fad0c'::uuid, 'exhausted', 1),
  ('e3026628-f19d-4332-a118-c67840f2e5e1'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('bd08ad8f-6d45-4151-8237-d1d83dff9dbb', '71b0299a-6941-4487-85a0-82f7898e36ce', '3d588b47-c4eb-4aab-a092-14ecf0809bb7', '4dc1329f-b0ef-492b-82b5-add89eb9e016', '63d6538b-6d14-4604-8a5e-23b6902fad0c', 'e3026628-f19d-4332-a118-c67840f2e5e1') AND status = 'active';  -- 기대 0
