-- target-revive 롤백 20261205T232632 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f16d1cd5-e03b-4d62-b612-417e96194c3a'::uuid, 'exhausted', 0),
  ('29d3d12d-731d-4143-b14d-572c0ae2ae12'::uuid, 'exhausted', 1),
  ('19acd977-1dd2-44c4-885c-46d393ab08d1'::uuid, 'exhausted', 3),
  ('a5f05222-2b09-415f-95cd-4dbb491b753c'::uuid, 'exhausted', 2),
  ('56665469-1087-4950-9c84-e4d5bfa30096'::uuid, 'exhausted', 0),
  ('91f1542c-5757-4ba6-bd2f-ba85161dda5a'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f16d1cd5-e03b-4d62-b612-417e96194c3a', '29d3d12d-731d-4143-b14d-572c0ae2ae12', '19acd977-1dd2-44c4-885c-46d393ab08d1', 'a5f05222-2b09-415f-95cd-4dbb491b753c', '56665469-1087-4950-9c84-e4d5bfa30096', '91f1542c-5757-4ba6-bd2f-ba85161dda5a') AND status = 'active';  -- 기대 0
