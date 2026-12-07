-- target-revive 롤백 20261207T173108 — 10행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('8787c745-6064-40bb-a41c-5bd51f4b06bb'::uuid, 'exhausted', 1),
  ('f25103ea-4231-4799-8d93-cf36e6fa42f1'::uuid, 'exhausted', 1),
  ('934a21ff-7d06-4305-9d42-cb6666571b15'::uuid, 'exhausted', 1),
  ('a773ca1f-0170-4f89-95d8-ca098cbeb0b4'::uuid, 'exhausted', 1),
  ('0f07e341-17df-4bd7-8514-49b779836eb5'::uuid, 'exhausted', 1),
  ('e53b7095-bb28-490b-a2a3-c0f57d7a8ec5'::uuid, 'exhausted', 1),
  ('5a85137b-9df9-4f15-b88f-b38d37451e80'::uuid, 'exhausted', 0),
  ('ee8dc5af-87a2-4bbe-aa1c-7e96285bfcb8'::uuid, 'exhausted', 0),
  ('0141067c-778a-42d5-bb7c-b5db513260a3'::uuid, 'exhausted', 0),
  ('293f172b-10a8-4357-b525-8d9ae24dd2f5'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('8787c745-6064-40bb-a41c-5bd51f4b06bb', 'f25103ea-4231-4799-8d93-cf36e6fa42f1', '934a21ff-7d06-4305-9d42-cb6666571b15', 'a773ca1f-0170-4f89-95d8-ca098cbeb0b4', '0f07e341-17df-4bd7-8514-49b779836eb5', 'e53b7095-bb28-490b-a2a3-c0f57d7a8ec5', '5a85137b-9df9-4f15-b88f-b38d37451e80', 'ee8dc5af-87a2-4bbe-aa1c-7e96285bfcb8', '0141067c-778a-42d5-bb7c-b5db513260a3', '293f172b-10a8-4357-b525-8d9ae24dd2f5') AND status = 'active';  -- 기대 0
