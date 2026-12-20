-- target-revive 롤백 20261220T152214 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4d41f12b-bcbc-4166-a37b-e5231507b535'::uuid, 'exhausted', 0),
  ('d8897eee-af35-4387-9262-6825739e3ebc'::uuid, 'exhausted', 0),
  ('6aebb6bf-8003-4ef9-ad19-5f576a881448'::uuid, 'exhausted', 0),
  ('eac556be-0023-409d-8a71-95ff18d2e5a4'::uuid, 'exhausted', 0),
  ('c15c80d8-723a-4231-a4f3-275244b90128'::uuid, 'exhausted', 0),
  ('86073ac0-bba4-403d-b4ea-302fd0f8fe07'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4d41f12b-bcbc-4166-a37b-e5231507b535', 'd8897eee-af35-4387-9262-6825739e3ebc', '6aebb6bf-8003-4ef9-ad19-5f576a881448', 'eac556be-0023-409d-8a71-95ff18d2e5a4', 'c15c80d8-723a-4231-a4f3-275244b90128', '86073ac0-bba4-403d-b4ea-302fd0f8fe07') AND status = 'active';  -- 기대 0
