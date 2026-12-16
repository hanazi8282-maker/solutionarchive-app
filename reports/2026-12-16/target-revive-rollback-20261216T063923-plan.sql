-- target-revive 롤백 20261216T063923 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('783536e1-f196-48fc-a49f-37ed9b82eaa1'::uuid, 'exhausted', 0),
  ('e874f1fb-bc99-47f3-bb87-c1e31408c9ef'::uuid, 'exhausted', 0),
  ('4d045944-e264-4f27-9d39-2280806a4a24'::uuid, 'exhausted', 1),
  ('a4fff16b-59a5-4801-98f1-93be4c085d45'::uuid, 'exhausted', 1),
  ('b62b614b-d717-4c80-b932-410a2ddf72ae'::uuid, 'exhausted', 1),
  ('36575224-21f7-42d5-b957-3c894ab8183a'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('783536e1-f196-48fc-a49f-37ed9b82eaa1', 'e874f1fb-bc99-47f3-bb87-c1e31408c9ef', '4d045944-e264-4f27-9d39-2280806a4a24', 'a4fff16b-59a5-4801-98f1-93be4c085d45', 'b62b614b-d717-4c80-b932-410a2ddf72ae', '36575224-21f7-42d5-b957-3c894ab8183a') AND status = 'active';  -- 기대 0
