-- target-revive 롤백 20261204T062052 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('65521e7f-5291-4268-bd28-a75de5e1fa69'::uuid, 'exhausted', 3),
  ('0761ed52-5517-4560-93c5-0a62a511148c'::uuid, 'exhausted', 2),
  ('149185dd-26f0-4d05-aa7c-1ca975aa7516'::uuid, 'exhausted', 3),
  ('263e809e-41bc-47cb-8964-a3bbd97597a5'::uuid, 'exhausted', 3),
  ('80c69591-84c6-4b79-bff6-b5f5853468a6'::uuid, 'exhausted', 3),
  ('c204de12-ca59-4dc2-9161-8dd8708da470'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('65521e7f-5291-4268-bd28-a75de5e1fa69', '0761ed52-5517-4560-93c5-0a62a511148c', '149185dd-26f0-4d05-aa7c-1ca975aa7516', '263e809e-41bc-47cb-8964-a3bbd97597a5', '80c69591-84c6-4b79-bff6-b5f5853468a6', 'c204de12-ca59-4dc2-9161-8dd8708da470') AND status = 'active';  -- 기대 0
