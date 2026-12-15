-- target-revive 롤백 20261215T150903 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8768c485-290b-4a97-8807-f889bf9f3969'::uuid, 'exhausted', 2),
  ('96ca4f59-b46c-4ce4-8cbf-78e47f583b67'::uuid, 'exhausted', 0),
  ('7d8ecf8b-65d3-431d-a86a-07592fc67af9'::uuid, 'exhausted', 1),
  ('d1160c96-dca6-4f0f-82a0-d34cd326da12'::uuid, 'exhausted', 1),
  ('9fa18276-7fae-4f88-a37c-a1e8e86470bc'::uuid, 'exhausted', 1),
  ('a6c6fad6-90d8-473a-bc6b-51e384124b61'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8768c485-290b-4a97-8807-f889bf9f3969', '96ca4f59-b46c-4ce4-8cbf-78e47f583b67', '7d8ecf8b-65d3-431d-a86a-07592fc67af9', 'd1160c96-dca6-4f0f-82a0-d34cd326da12', '9fa18276-7fae-4f88-a37c-a1e8e86470bc', 'a6c6fad6-90d8-473a-bc6b-51e384124b61') AND status = 'active';  -- 기대 0
