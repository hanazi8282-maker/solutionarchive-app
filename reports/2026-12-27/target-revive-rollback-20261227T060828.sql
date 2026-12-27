-- target-revive 롤백 20261227T060828 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('b54dca91-4ca3-4968-bd4b-a53fddbb5af0'::uuid, 'exhausted', 3),
  ('9a0eed3b-f141-4c2d-9a36-7bc8539cf170'::uuid, 'exhausted', 0),
  ('7e0d5255-d3fa-4398-93f8-b9c7a4f93b5a'::uuid, 'exhausted', 1),
  ('0ac935a7-8850-4720-8023-46f61155547d'::uuid, 'exhausted', 1),
  ('27244be6-8d41-486f-8002-a09e30d1ca6f'::uuid, 'exhausted', 1),
  ('f3fc61f8-47b9-4658-aa96-b5ed0ccbf1be'::uuid, 'exhausted', 1),
  ('18564e2a-1df0-4e0a-bbc1-4af0cc52ee73'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('b54dca91-4ca3-4968-bd4b-a53fddbb5af0', '9a0eed3b-f141-4c2d-9a36-7bc8539cf170', '7e0d5255-d3fa-4398-93f8-b9c7a4f93b5a', '0ac935a7-8850-4720-8023-46f61155547d', '27244be6-8d41-486f-8002-a09e30d1ca6f', 'f3fc61f8-47b9-4658-aa96-b5ed0ccbf1be', '18564e2a-1df0-4e0a-bbc1-4af0cc52ee73') AND status = 'active';  -- 기대 0
