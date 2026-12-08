-- target-revive 롤백 20261207T230526 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7e0ddd91-2209-457b-8123-ff1cafc78d90'::uuid, 'exhausted', 1),
  ('a2709f3f-0247-424a-89ef-a0cde6995415'::uuid, 'exhausted', 1),
  ('58e5f4f6-869c-49f6-b667-64911a422047'::uuid, 'exhausted', 1),
  ('ea2ed23a-595f-4937-91a6-184325947f89'::uuid, 'exhausted', 1),
  ('c9160a90-d48b-44a2-968b-b081f44ba4a0'::uuid, 'exhausted', 1),
  ('b2f94853-e09e-4851-9779-a0649ed40362'::uuid, 'exhausted', 1),
  ('62c81e5e-e973-4ab2-ab36-78e79e7aa56a'::uuid, 'exhausted', 0),
  ('9f4e1f7b-6e5d-4024-bce4-b317c22db49d'::uuid, 'exhausted', 0),
  ('4c7df51e-788e-46cb-9f78-de9c3985b894'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7e0ddd91-2209-457b-8123-ff1cafc78d90', 'a2709f3f-0247-424a-89ef-a0cde6995415', '58e5f4f6-869c-49f6-b667-64911a422047', 'ea2ed23a-595f-4937-91a6-184325947f89', 'c9160a90-d48b-44a2-968b-b081f44ba4a0', 'b2f94853-e09e-4851-9779-a0649ed40362', '62c81e5e-e973-4ab2-ab36-78e79e7aa56a', '9f4e1f7b-6e5d-4024-bce4-b317c22db49d', '4c7df51e-788e-46cb-9f78-de9c3985b894') AND status = 'active';  -- 기대 0
