-- target-revive 롤백 20261224T124727 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('073ae2a1-96cb-4949-b004-5381959be57a'::uuid, 'exhausted', 0),
  ('661319f5-776a-4746-83d3-e7b61893d451'::uuid, 'exhausted', 0),
  ('273be704-be96-459b-9e84-8f7a8fb9881b'::uuid, 'exhausted', 0),
  ('3b5d5f7f-fb31-41ac-8ad4-8672da1a838c'::uuid, 'exhausted', 0),
  ('5f95e433-95b5-4994-83f4-fd8f2d5b8e79'::uuid, 'exhausted', 0),
  ('e179bf2a-9cd1-4c71-b478-03eec383d815'::uuid, 'exhausted', 0),
  ('a187c649-f42a-49e9-be13-b103f13c9b0f'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('073ae2a1-96cb-4949-b004-5381959be57a', '661319f5-776a-4746-83d3-e7b61893d451', '273be704-be96-459b-9e84-8f7a8fb9881b', '3b5d5f7f-fb31-41ac-8ad4-8672da1a838c', '5f95e433-95b5-4994-83f4-fd8f2d5b8e79', 'e179bf2a-9cd1-4c71-b478-03eec383d815', 'a187c649-f42a-49e9-be13-b103f13c9b0f') AND status = 'active';  -- 기대 0
