-- target-revive 롤백 20261217T080113 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7200f307-ee91-4eb4-b06d-57f5c10813f0'::uuid, 'exhausted', 1),
  ('266221cd-3535-4f03-aabe-4d0697e231ea'::uuid, 'exhausted', 1),
  ('0b2cbbf1-ed0f-4d3a-a3b0-15012111f59f'::uuid, 'exhausted', 1),
  ('daabe490-746e-48a8-9eb6-e6de5402e1bd'::uuid, 'exhausted', 1),
  ('c07980ee-9681-4f41-8d74-80cf4de6a94b'::uuid, 'exhausted', 1),
  ('796e7cb9-0db5-494e-8923-33b1b323509c'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7200f307-ee91-4eb4-b06d-57f5c10813f0', '266221cd-3535-4f03-aabe-4d0697e231ea', '0b2cbbf1-ed0f-4d3a-a3b0-15012111f59f', 'daabe490-746e-48a8-9eb6-e6de5402e1bd', 'c07980ee-9681-4f41-8d74-80cf4de6a94b', '796e7cb9-0db5-494e-8923-33b1b323509c') AND status = 'active';  -- 기대 0
