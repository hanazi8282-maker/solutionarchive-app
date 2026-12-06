-- target-revive 롤백 20261206T180244 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('5d825d87-c20b-49ec-92bb-13b4ec92f66d'::uuid, 'exhausted', 0),
  ('8e5c684a-0b5f-4a5f-a66f-c9c054296062'::uuid, 'exhausted', 0),
  ('ddb13e08-76fa-4685-bb65-e4d5c43d9af4'::uuid, 'exhausted', 1),
  ('50e0d842-6fae-46d9-a182-a22f810815c7'::uuid, 'exhausted', 0),
  ('64adba38-d95d-428b-9ba5-82819a722a47'::uuid, 'exhausted', 0),
  ('a6cc2751-1554-4491-8ee1-6451245fc4d0'::uuid, 'exhausted', 0),
  ('43bcdbc6-c231-48b8-84d9-d8c2e0d72fe5'::uuid, 'exhausted', 2),
  ('13f04527-59c9-45ca-92e0-248c06dd01b0'::uuid, 'exhausted', 2),
  ('3ac60ed3-1cb6-4d31-bf27-476b8789de85'::uuid, 'exhausted', 2),
  ('4820e865-948f-43ba-b3ea-740fa9e0c76f'::uuid, 'exhausted', 2),
  ('2d981709-7c6e-4739-8aec-d25e8ea12ef9'::uuid, 'exhausted', 2),
  ('6c1eaa98-6c4c-4196-8441-8b7e05b23ed9'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('5d825d87-c20b-49ec-92bb-13b4ec92f66d', '8e5c684a-0b5f-4a5f-a66f-c9c054296062', 'ddb13e08-76fa-4685-bb65-e4d5c43d9af4', '50e0d842-6fae-46d9-a182-a22f810815c7', '64adba38-d95d-428b-9ba5-82819a722a47', 'a6cc2751-1554-4491-8ee1-6451245fc4d0', '43bcdbc6-c231-48b8-84d9-d8c2e0d72fe5', '13f04527-59c9-45ca-92e0-248c06dd01b0', '3ac60ed3-1cb6-4d31-bf27-476b8789de85', '4820e865-948f-43ba-b3ea-740fa9e0c76f', '2d981709-7c6e-4739-8aec-d25e8ea12ef9', '6c1eaa98-6c4c-4196-8441-8b7e05b23ed9') AND status = 'active';  -- 기대 0
