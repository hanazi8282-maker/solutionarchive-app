-- target-revive 롤백 20261203T155622 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ab2d5365-078a-4472-a1cd-99cb41b62c81'::uuid, 'exhausted', 2),
  ('45e08231-1818-4134-830b-c941afda7403'::uuid, 'exhausted', 2),
  ('0a07a2ac-fdd3-4f9e-a93a-ec9a03fbd3e5'::uuid, 'exhausted', 2),
  ('58116de9-9277-41f9-8c28-a18f54cce3cc'::uuid, 'exhausted', 3),
  ('7509c7e3-7b0a-44ed-be69-a30c0634faf6'::uuid, 'exhausted', 3),
  ('924c1630-0649-4d64-95b4-e334a068716f'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ab2d5365-078a-4472-a1cd-99cb41b62c81', '45e08231-1818-4134-830b-c941afda7403', '0a07a2ac-fdd3-4f9e-a93a-ec9a03fbd3e5', '58116de9-9277-41f9-8c28-a18f54cce3cc', '7509c7e3-7b0a-44ed-be69-a30c0634faf6', '924c1630-0649-4d64-95b4-e334a068716f') AND status = 'active';  -- 기대 0
