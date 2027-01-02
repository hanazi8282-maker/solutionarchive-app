-- target-revive 롤백 20270102T123811 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('475a04a2-2efd-4232-9d2b-8007e0b2936e'::uuid, 'exhausted', 0),
  ('2d78871c-4cf0-40a5-80a9-4bd0d85b0285'::uuid, 'exhausted', 0),
  ('54463f0f-923b-4da1-ac6e-f6f0534b9276'::uuid, 'exhausted', 0),
  ('660264ae-f70f-46dd-b14d-4182dc5a54fb'::uuid, 'exhausted', 0),
  ('6fedad41-9c81-4093-84c5-daedd46efd9d'::uuid, 'exhausted', 1),
  ('6ebf0565-2304-4f0f-8612-2addb0aa862c'::uuid, 'exhausted', 0),
  ('011b7fff-2987-48cf-8c89-a2ff192bc69f'::uuid, 'exhausted', 0),
  ('446a26cb-ffc6-4ace-adca-e9b7fb8d8447'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('475a04a2-2efd-4232-9d2b-8007e0b2936e', '2d78871c-4cf0-40a5-80a9-4bd0d85b0285', '54463f0f-923b-4da1-ac6e-f6f0534b9276', '660264ae-f70f-46dd-b14d-4182dc5a54fb', '6fedad41-9c81-4093-84c5-daedd46efd9d', '6ebf0565-2304-4f0f-8612-2addb0aa862c', '011b7fff-2987-48cf-8c89-a2ff192bc69f', '446a26cb-ffc6-4ace-adca-e9b7fb8d8447') AND status = 'active';  -- 기대 0
