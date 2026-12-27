-- target-revive 롤백 20261227T000839 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('cdf9c8a6-81e3-4019-a7fb-7847a50c33fc'::uuid, 'exhausted', 1),
  ('b4ea3804-a11f-48ff-9d78-47a956f46330'::uuid, 'exhausted', 0),
  ('fb838d3f-9f0a-45f7-b331-5427dd95dc3b'::uuid, 'exhausted', 1),
  ('d1b43b02-290f-4f5b-86ba-20fd9a0e9cc3'::uuid, 'exhausted', 0),
  ('825332a2-575b-45ed-8958-a4996779280f'::uuid, 'exhausted', 1),
  ('a21eafa0-27a3-4dfb-853b-3dbd532992e1'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('cdf9c8a6-81e3-4019-a7fb-7847a50c33fc', 'b4ea3804-a11f-48ff-9d78-47a956f46330', 'fb838d3f-9f0a-45f7-b331-5427dd95dc3b', 'd1b43b02-290f-4f5b-86ba-20fd9a0e9cc3', '825332a2-575b-45ed-8958-a4996779280f', 'a21eafa0-27a3-4dfb-853b-3dbd532992e1') AND status = 'active';  -- 기대 0
