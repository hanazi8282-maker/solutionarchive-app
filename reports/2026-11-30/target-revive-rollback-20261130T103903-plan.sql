-- target-revive 롤백 20261130T103903 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('6674931f-e239-4a9e-851b-d3f901c41101'::uuid, 'exhausted', 30),
  ('64cab8c9-5b0d-4d01-a3c8-2989bf3b72d2'::uuid, 'exhausted', 31),
  ('12950bac-f896-41a2-a5b3-5918f7bc0834'::uuid, 'exhausted', 30),
  ('4d3b3431-59db-4e66-8f0a-ad2da73f7e07'::uuid, 'exhausted', 30),
  ('c6c1c231-ffbf-4cee-9b14-68a0b61a8166'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('6674931f-e239-4a9e-851b-d3f901c41101', '64cab8c9-5b0d-4d01-a3c8-2989bf3b72d2', '12950bac-f896-41a2-a5b3-5918f7bc0834', '4d3b3431-59db-4e66-8f0a-ad2da73f7e07', 'c6c1c231-ffbf-4cee-9b14-68a0b61a8166') AND status = 'active';  -- 기대 0
