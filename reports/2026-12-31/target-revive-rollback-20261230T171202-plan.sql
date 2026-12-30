-- target-revive 롤백 20261230T171202 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('0c240248-ce90-4cfd-9386-6842700ac193'::uuid, 'exhausted', 0),
  ('100e9429-e31e-47ee-ad69-6354bfcc00ef'::uuid, 'exhausted', 0),
  ('25ff375e-f958-4ebe-92ed-4f2c139d1a6a'::uuid, 'exhausted', 0),
  ('857f7729-065e-4e75-8bef-4f1ac654a8f7'::uuid, 'exhausted', 0),
  ('bdc1ec4a-e450-4b50-a61a-19d4d7787338'::uuid, 'exhausted', 0),
  ('e0c1b77b-2ec7-4e2f-bf46-f5d272c61f3b'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('0c240248-ce90-4cfd-9386-6842700ac193', '100e9429-e31e-47ee-ad69-6354bfcc00ef', '25ff375e-f958-4ebe-92ed-4f2c139d1a6a', '857f7729-065e-4e75-8bef-4f1ac654a8f7', 'bdc1ec4a-e450-4b50-a61a-19d4d7787338', 'e0c1b77b-2ec7-4e2f-bf46-f5d272c61f3b') AND status = 'active';  -- 기대 0
