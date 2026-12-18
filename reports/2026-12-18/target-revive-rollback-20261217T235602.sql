-- target-revive 롤백 20261217T235602 — 4행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('cf6a3c96-3c5b-454b-b863-deeaf4d0d843'::uuid, 'exhausted', 1),
  ('79d35292-183f-4a47-978e-731585beea7f'::uuid, 'exhausted', 1),
  ('4f7f5a72-bbc1-4980-8a5e-4d2f52842f1a'::uuid, 'exhausted', 1),
  ('24a5fcf3-34f1-4351-b2b3-12d0dd3c1864'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('cf6a3c96-3c5b-454b-b863-deeaf4d0d843', '79d35292-183f-4a47-978e-731585beea7f', '4f7f5a72-bbc1-4980-8a5e-4d2f52842f1a', '24a5fcf3-34f1-4351-b2b3-12d0dd3c1864') AND status = 'active';  -- 기대 0
