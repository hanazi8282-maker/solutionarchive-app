-- target-revive 롤백 20261230T130837 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e2ba601b-b251-4380-beaa-ecb615e56c74'::uuid, 'exhausted', 4),
  ('d783db00-8c94-451f-af44-60cac8b5d7e2'::uuid, 'exhausted', 0),
  ('0ef2f881-7642-4a40-92ab-6cf545110823'::uuid, 'exhausted', 0),
  ('66ed09d5-a61e-46ed-b314-5fdf0b44ef95'::uuid, 'exhausted', 0),
  ('e48370c3-24ba-40f0-a63f-c10c2b955ea7'::uuid, 'exhausted', 0),
  ('9a4728fa-2adc-4dd7-b5a3-6fc59f9df905'::uuid, 'exhausted', 0),
  ('045ce548-7801-49c3-84d0-f8e1c5626822'::uuid, 'exhausted', 0),
  ('98e4dcc8-938b-40c6-bc0d-93e9a95e821d'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e2ba601b-b251-4380-beaa-ecb615e56c74', 'd783db00-8c94-451f-af44-60cac8b5d7e2', '0ef2f881-7642-4a40-92ab-6cf545110823', '66ed09d5-a61e-46ed-b314-5fdf0b44ef95', 'e48370c3-24ba-40f0-a63f-c10c2b955ea7', '9a4728fa-2adc-4dd7-b5a3-6fc59f9df905', '045ce548-7801-49c3-84d0-f8e1c5626822', '98e4dcc8-938b-40c6-bc0d-93e9a95e821d') AND status = 'active';  -- 기대 0
