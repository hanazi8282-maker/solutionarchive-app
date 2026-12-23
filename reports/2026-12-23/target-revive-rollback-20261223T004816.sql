-- target-revive 롤백 20261223T004816 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('74266210-8dd5-44ba-870d-0323b782c1d3'::uuid, 'exhausted', 1),
  ('39268325-478f-4753-9d68-92b157613de1'::uuid, 'exhausted', 1),
  ('8780f644-3f6f-4f11-8f25-6a7568a28c71'::uuid, 'exhausted', 1),
  ('3caf2268-416f-4778-99cf-5247a333a235'::uuid, 'exhausted', 1),
  ('9a3ed7fa-fdce-4cae-9928-78a6543d352a'::uuid, 'exhausted', 1),
  ('d3ad8576-228e-4400-bbee-2ee867b6887f'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('74266210-8dd5-44ba-870d-0323b782c1d3', '39268325-478f-4753-9d68-92b157613de1', '8780f644-3f6f-4f11-8f25-6a7568a28c71', '3caf2268-416f-4778-99cf-5247a333a235', '9a3ed7fa-fdce-4cae-9928-78a6543d352a', 'd3ad8576-228e-4400-bbee-2ee867b6887f') AND status = 'active';  -- 기대 0
