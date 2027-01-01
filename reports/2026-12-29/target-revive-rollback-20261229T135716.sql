-- target-revive 롤백 20261229T135716 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ae6d6525-c432-47c8-9d37-8af86adc532d'::uuid, 'exhausted', 0),
  ('fc7dd60a-1230-4fca-a49e-63b2b38ea39e'::uuid, 'exhausted', 0),
  ('f33fe7a4-6d67-41c4-bfe2-8f1b6750fd85'::uuid, 'exhausted', 0),
  ('edf77179-a73b-45fa-9b42-602e0204fd25'::uuid, 'exhausted', 0),
  ('211a9c58-be06-461e-9528-e21796ab1a7b'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ae6d6525-c432-47c8-9d37-8af86adc532d', 'fc7dd60a-1230-4fca-a49e-63b2b38ea39e', 'f33fe7a4-6d67-41c4-bfe2-8f1b6750fd85', 'edf77179-a73b-45fa-9b42-602e0204fd25', '211a9c58-be06-461e-9528-e21796ab1a7b') AND status = 'active';  -- 기대 0
