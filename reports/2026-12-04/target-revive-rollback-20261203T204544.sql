-- target-revive 롤백 20261203T204544 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4a4684cd-f3a5-49f4-8e7d-85dae8a8904c'::uuid, 'exhausted', 0),
  ('a59aef11-ccc7-4ee7-86dc-2ef9bbf9f35a'::uuid, 'exhausted', 0),
  ('59cf4504-65d3-41fd-a917-92a2ba01f1d9'::uuid, 'exhausted', 0),
  ('4fa510bc-bf54-41cb-8eed-743ee382111b'::uuid, 'exhausted', 0),
  ('86a77dd7-34e4-4741-8515-0d11b9783b3b'::uuid, 'exhausted', 0),
  ('42a5bf9f-f953-48ec-9683-e278cb68bc0f'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4a4684cd-f3a5-49f4-8e7d-85dae8a8904c', 'a59aef11-ccc7-4ee7-86dc-2ef9bbf9f35a', '59cf4504-65d3-41fd-a917-92a2ba01f1d9', '4fa510bc-bf54-41cb-8eed-743ee382111b', '86a77dd7-34e4-4741-8515-0d11b9783b3b', '42a5bf9f-f953-48ec-9683-e278cb68bc0f') AND status = 'active';  -- 기대 0
