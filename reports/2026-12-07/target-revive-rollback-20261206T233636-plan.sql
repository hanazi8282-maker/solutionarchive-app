-- target-revive 롤백 20261206T233636 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('db7437ad-8069-4a06-9778-d0a895f2d61c'::uuid, 'exhausted', 1),
  ('400e5aad-9b2e-427a-8204-45ec3e11e15b'::uuid, 'exhausted', 2),
  ('7df4f321-0c92-4f66-ade1-7b965983b421'::uuid, 'exhausted', 2),
  ('5923779f-24b6-4df1-b379-ba011bd03174'::uuid, 'exhausted', 2),
  ('30375426-331d-407f-9ee4-9ea0e3c37f52'::uuid, 'exhausted', 2),
  ('d164b39f-d2d5-4e4f-becc-c825bd157a88'::uuid, 'exhausted', 2),
  ('17790f7a-6857-4b32-ace1-2183730b1868'::uuid, 'exhausted', 0),
  ('fe28d8de-1ab9-4e04-a5c7-692373ed9fe2'::uuid, 'exhausted', 0),
  ('671d1d28-9bc9-4574-8524-81d220d9af44'::uuid, 'exhausted', 0),
  ('e9a803d4-744f-4433-a4e2-9d69e0854312'::uuid, 'exhausted', 0),
  ('e0570857-966a-4a21-9d5b-7618aaebef5a'::uuid, 'exhausted', 0),
  ('6fedad41-9c81-4093-84c5-daedd46efd9d'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('db7437ad-8069-4a06-9778-d0a895f2d61c', '400e5aad-9b2e-427a-8204-45ec3e11e15b', '7df4f321-0c92-4f66-ade1-7b965983b421', '5923779f-24b6-4df1-b379-ba011bd03174', '30375426-331d-407f-9ee4-9ea0e3c37f52', 'd164b39f-d2d5-4e4f-becc-c825bd157a88', '17790f7a-6857-4b32-ace1-2183730b1868', 'fe28d8de-1ab9-4e04-a5c7-692373ed9fe2', '671d1d28-9bc9-4574-8524-81d220d9af44', 'e9a803d4-744f-4433-a4e2-9d69e0854312', 'e0570857-966a-4a21-9d5b-7618aaebef5a', '6fedad41-9c81-4093-84c5-daedd46efd9d') AND status = 'active';  -- 기대 0
