-- target-revive 롤백 20261225T192231 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e442ed2b-f581-4809-a9c9-7cb6b7ca21a1'::uuid, 'exhausted', 1),
  ('36d64df1-8217-49ff-9dcb-234c68bef25d'::uuid, 'exhausted', 1),
  ('adea9192-f503-47c3-aad1-d91a8bac260c'::uuid, 'exhausted', 1),
  ('b6c71b8d-c45d-4fba-b6b0-cdf3bccee796'::uuid, 'exhausted', 1),
  ('526176c7-e242-49d0-800f-411611bc0352'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e442ed2b-f581-4809-a9c9-7cb6b7ca21a1', '36d64df1-8217-49ff-9dcb-234c68bef25d', 'adea9192-f503-47c3-aad1-d91a8bac260c', 'b6c71b8d-c45d-4fba-b6b0-cdf3bccee796', '526176c7-e242-49d0-800f-411611bc0352') AND status = 'active';  -- 기대 0
