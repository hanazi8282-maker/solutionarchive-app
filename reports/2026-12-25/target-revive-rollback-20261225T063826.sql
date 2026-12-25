-- target-revive 롤백 20261225T063826 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('b3a554fb-b56b-4ff3-b9f0-dc4598d12a60'::uuid, 'exhausted', 1),
  ('fa45ae91-bd1e-44ac-8ae7-6c0e8b4c5025'::uuid, 'exhausted', 1),
  ('387e89ae-93c5-45ee-b5e2-5313a6d6734b'::uuid, 'exhausted', 1),
  ('2821e285-3649-46e5-9de3-4a748633e6b3'::uuid, 'exhausted', 1),
  ('b0203f95-c2ab-4562-bcf0-c672b46c9db7'::uuid, 'exhausted', 1),
  ('acfac206-f6cb-4be2-ad26-3a7792b4fe51'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('b3a554fb-b56b-4ff3-b9f0-dc4598d12a60', 'fa45ae91-bd1e-44ac-8ae7-6c0e8b4c5025', '387e89ae-93c5-45ee-b5e2-5313a6d6734b', '2821e285-3649-46e5-9de3-4a748633e6b3', 'b0203f95-c2ab-4562-bcf0-c672b46c9db7', 'acfac206-f6cb-4be2-ad26-3a7792b4fe51') AND status = 'active';  -- 기대 0
