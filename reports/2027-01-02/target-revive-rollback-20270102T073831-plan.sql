-- target-revive 롤백 20270102T073831 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e095ce22-4fdd-456a-a2d7-81a157db18c2'::uuid, 'exhausted', 0),
  ('6857f040-907b-47a0-80fa-5cd307f8780a'::uuid, 'exhausted', 0),
  ('4a4684cd-f3a5-49f4-8e7d-85dae8a8904c'::uuid, 'exhausted', 1),
  ('a59aef11-ccc7-4ee7-86dc-2ef9bbf9f35a'::uuid, 'exhausted', 1),
  ('59cf4504-65d3-41fd-a917-92a2ba01f1d9'::uuid, 'exhausted', 1),
  ('4fa510bc-bf54-41cb-8eed-743ee382111b'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e095ce22-4fdd-456a-a2d7-81a157db18c2', '6857f040-907b-47a0-80fa-5cd307f8780a', '4a4684cd-f3a5-49f4-8e7d-85dae8a8904c', 'a59aef11-ccc7-4ee7-86dc-2ef9bbf9f35a', '59cf4504-65d3-41fd-a917-92a2ba01f1d9', '4fa510bc-bf54-41cb-8eed-743ee382111b') AND status = 'active';  -- 기대 0
