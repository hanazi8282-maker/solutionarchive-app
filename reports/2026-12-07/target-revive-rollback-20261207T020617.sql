-- target-revive 롤백 20261207T020617 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('54d04c39-db42-49b1-a815-c215d6f9d38b'::uuid, 'exhausted', 31),
  ('d312b6fd-b438-4e5d-b700-b32b92f26bc7'::uuid, 'exhausted', 2),
  ('9638a0e3-0971-4510-b822-bfa7572f9930'::uuid, 'exhausted', 2),
  ('67981bdb-e933-4838-abc8-6f06b7f2c2f4'::uuid, 'exhausted', 0),
  ('0fc6f295-cdea-40a3-8e0a-7d4ea51031fc'::uuid, 'exhausted', 2),
  ('b8c882ce-f01c-48d1-aba5-a116711a856f'::uuid, 'exhausted', 0),
  ('7c73fd7f-d2c8-4485-8ad6-e118a15f95ba'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('54d04c39-db42-49b1-a815-c215d6f9d38b', 'd312b6fd-b438-4e5d-b700-b32b92f26bc7', '9638a0e3-0971-4510-b822-bfa7572f9930', '67981bdb-e933-4838-abc8-6f06b7f2c2f4', '0fc6f295-cdea-40a3-8e0a-7d4ea51031fc', 'b8c882ce-f01c-48d1-aba5-a116711a856f', '7c73fd7f-d2c8-4485-8ad6-e118a15f95ba') AND status = 'active';  -- 기대 0
