-- target-revive 롤백 20261220T050813 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('bb5fe11d-78e5-4bad-8394-b3efccf5e82e'::uuid, 'exhausted', 4),
  ('09973304-ce71-4dfe-9cc8-bd9abd6c8674'::uuid, 'exhausted', 5),
  ('33f1cedb-497f-474a-a38b-68df73ec6509'::uuid, 'exhausted', 1),
  ('5a8fd079-8aa8-4279-bf29-fdccbea2db3a'::uuid, 'exhausted', 1),
  ('41cba153-03ef-43ca-86eb-841f71ac58c5'::uuid, 'exhausted', 1),
  ('fb4ccc30-cff1-4cdb-bc46-d37dd1d012d9'::uuid, 'exhausted', 1),
  ('b218f75d-8432-48b0-9f85-6517a8b7f4cc'::uuid, 'exhausted', 1),
  ('ed9f44db-fc0b-4236-9c75-cfbd7b6d0e05'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('bb5fe11d-78e5-4bad-8394-b3efccf5e82e', '09973304-ce71-4dfe-9cc8-bd9abd6c8674', '33f1cedb-497f-474a-a38b-68df73ec6509', '5a8fd079-8aa8-4279-bf29-fdccbea2db3a', '41cba153-03ef-43ca-86eb-841f71ac58c5', 'fb4ccc30-cff1-4cdb-bc46-d37dd1d012d9', 'b218f75d-8432-48b0-9f85-6517a8b7f4cc', 'ed9f44db-fc0b-4236-9c75-cfbd7b6d0e05') AND status = 'active';  -- 기대 0
