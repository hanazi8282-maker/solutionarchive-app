-- target-revive 롤백 20261224T063843 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('6af675c5-5a6a-4a31-a330-4180a39bd3f3'::uuid, 'exhausted', 1),
  ('532cfe70-e831-4490-8281-12abb79ffb28'::uuid, 'exhausted', 1),
  ('879f8176-39db-41c4-a245-9b935ddb096a'::uuid, 'exhausted', 1),
  ('39b1e881-2ee5-4135-9668-385787f4514c'::uuid, 'exhausted', 1),
  ('531e0f6d-110e-4577-9595-a55ad8036576'::uuid, 'exhausted', 1),
  ('6eed63f9-eb03-42a0-aa02-1c48bce6ecd9'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('6af675c5-5a6a-4a31-a330-4180a39bd3f3', '532cfe70-e831-4490-8281-12abb79ffb28', '879f8176-39db-41c4-a245-9b935ddb096a', '39b1e881-2ee5-4135-9668-385787f4514c', '531e0f6d-110e-4577-9595-a55ad8036576', '6eed63f9-eb03-42a0-aa02-1c48bce6ecd9') AND status = 'active';  -- 기대 0
