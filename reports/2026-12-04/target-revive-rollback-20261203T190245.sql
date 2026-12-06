-- target-revive 롤백 20261203T190245 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('be0caf21-8b85-4bbc-9545-8fe97160ae1c'::uuid, 'exhausted', 3),
  ('701ae2aa-b548-4b30-889f-bef0ebfd06df'::uuid, 'exhausted', 3),
  ('fdcb7237-1c7d-4808-9629-032d61be22e7'::uuid, 'exhausted', 3),
  ('1b96d68d-5453-4076-bd1f-dbd5c9393454'::uuid, 'exhausted', 0),
  ('d8410bf1-07df-474a-ba6c-61b9c2f83b40'::uuid, 'exhausted', 0),
  ('2d5d6328-1971-4b64-bc20-9284622c0776'::uuid, 'exhausted', 0),
  ('4fbaa9a1-edcb-45e3-b898-101758fff161'::uuid, 'exhausted', 4)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('be0caf21-8b85-4bbc-9545-8fe97160ae1c', '701ae2aa-b548-4b30-889f-bef0ebfd06df', 'fdcb7237-1c7d-4808-9629-032d61be22e7', '1b96d68d-5453-4076-bd1f-dbd5c9393454', 'd8410bf1-07df-474a-ba6c-61b9c2f83b40', '2d5d6328-1971-4b64-bc20-9284622c0776', '4fbaa9a1-edcb-45e3-b898-101758fff161') AND status = 'active';  -- 기대 0
