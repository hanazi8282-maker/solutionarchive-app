-- target-revive 롤백 20261215T065247 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('02a54400-7997-41a1-8e1a-e54c5836c355'::uuid, 'exhausted', 1),
  ('96ea2b52-fca1-4cb8-a002-ccb87281ebab'::uuid, 'exhausted', 1),
  ('18c5e978-ba91-4d29-abe7-c144ab5a3738'::uuid, 'exhausted', 1),
  ('cbc7bf7c-f759-4227-86f0-02cf2fbcf96e'::uuid, 'exhausted', 1),
  ('346d863e-e882-4ae8-a9e9-529251358654'::uuid, 'exhausted', 0),
  ('6385b55b-ede0-4883-b29c-a9b763162d8d'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('02a54400-7997-41a1-8e1a-e54c5836c355', '96ea2b52-fca1-4cb8-a002-ccb87281ebab', '18c5e978-ba91-4d29-abe7-c144ab5a3738', 'cbc7bf7c-f759-4227-86f0-02cf2fbcf96e', '346d863e-e882-4ae8-a9e9-529251358654', '6385b55b-ede0-4883-b29c-a9b763162d8d') AND status = 'active';  -- 기대 0
