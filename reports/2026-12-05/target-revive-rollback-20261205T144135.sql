-- target-revive 롤백 20261205T144135 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8053971a-d726-4617-9299-e1ffa4f30393'::uuid, 'exhausted', 3),
  ('0badd13d-d351-4990-aa17-d6261db70694'::uuid, 'exhausted', 2),
  ('e90a7ba7-7552-451d-a03b-89152369c072'::uuid, 'exhausted', 2),
  ('388148e3-5e44-4e35-98aa-c8b97f5b93bb'::uuid, 'exhausted', 3),
  ('6c295c44-0697-4a1c-917d-796339a8622a'::uuid, 'exhausted', 1),
  ('b1cb4d37-ce3f-447e-b743-278c129a0ead'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8053971a-d726-4617-9299-e1ffa4f30393', '0badd13d-d351-4990-aa17-d6261db70694', 'e90a7ba7-7552-451d-a03b-89152369c072', '388148e3-5e44-4e35-98aa-c8b97f5b93bb', '6c295c44-0697-4a1c-917d-796339a8622a', 'b1cb4d37-ce3f-447e-b743-278c129a0ead') AND status = 'active';  -- 기대 0
