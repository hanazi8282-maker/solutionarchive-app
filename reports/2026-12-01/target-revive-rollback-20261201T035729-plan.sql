-- target-revive 롤백 20261201T035729 — 2행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ed72c1ce-bd3b-4a5e-b031-b6d7c2bb2eee'::uuid, 'exhausted', 19),
  ('a56aaa5e-c29b-43d4-a0ec-37f02a21bc4f'::uuid, 'exhausted', 4)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ed72c1ce-bd3b-4a5e-b031-b6d7c2bb2eee', 'a56aaa5e-c29b-43d4-a0ec-37f02a21bc4f') AND status = 'active';  -- 기대 0
