-- target-revive 롤백 20261217T013835 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('677222fd-d015-466b-910c-8dadf347bdd9'::uuid, 'exhausted', 30),
  ('cd057c50-a91e-493c-8602-db4deefe9b33'::uuid, 'exhausted', 1),
  ('5f42cf57-5b37-4f44-a5f1-f8a10f356ad8'::uuid, 'exhausted', 1),
  ('7d905ec0-666d-4cbc-a470-33712a39b8fc'::uuid, 'exhausted', 1),
  ('ba18e8ec-ede1-4404-ad32-84e69fc171b5'::uuid, 'exhausted', 1),
  ('384406c3-09ff-407b-a647-529473b1147e'::uuid, 'exhausted', 1),
  ('3c0534fd-4968-4d68-8bf0-5c24b82c88f6'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('677222fd-d015-466b-910c-8dadf347bdd9', 'cd057c50-a91e-493c-8602-db4deefe9b33', '5f42cf57-5b37-4f44-a5f1-f8a10f356ad8', '7d905ec0-666d-4cbc-a470-33712a39b8fc', 'ba18e8ec-ede1-4404-ad32-84e69fc171b5', '384406c3-09ff-407b-a647-529473b1147e', '3c0534fd-4968-4d68-8bf0-5c24b82c88f6') AND status = 'active';  -- 기대 0
