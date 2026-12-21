-- target-revive 롤백 20261221T190851 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('1d2ad160-60f1-4674-a832-513cfffb5a18'::uuid, 'exhausted', 0),
  ('5a6bd00b-8d9d-4f2f-a489-29a66497484c'::uuid, 'exhausted', 0),
  ('07ee1ee5-7f3f-49df-b33c-79ce20f31ad1'::uuid, 'exhausted', 0),
  ('f4e1eeb6-b142-4221-ad94-a5ac83972cda'::uuid, 'exhausted', 0),
  ('b5797f45-a7db-4e44-9d9a-6ef4a4794773'::uuid, 'exhausted', 0),
  ('ad39c76f-ef94-437a-9575-fe33468b075d'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('1d2ad160-60f1-4674-a832-513cfffb5a18', '5a6bd00b-8d9d-4f2f-a489-29a66497484c', '07ee1ee5-7f3f-49df-b33c-79ce20f31ad1', 'f4e1eeb6-b142-4221-ad94-a5ac83972cda', 'b5797f45-a7db-4e44-9d9a-6ef4a4794773', 'ad39c76f-ef94-437a-9575-fe33468b075d') AND status = 'active';  -- 기대 0
