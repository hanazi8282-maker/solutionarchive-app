-- target-revive 롤백 20261130T224528 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f2a05ccb-3eaa-4956-834f-edc82efcd8ca'::uuid, 'exhausted', 0),
  ('dfb70ea6-41a2-4584-8a22-f8f1119f14c7'::uuid, 'exhausted', 0),
  ('add671ab-0eaf-4d26-a8a9-237048939e77'::uuid, 'exhausted', 2),
  ('070198c8-ebee-4238-94a6-28d490967d8a'::uuid, 'exhausted', 2),
  ('6c500d96-997d-425b-a698-857ef1a843e8'::uuid, 'exhausted', 2),
  ('66870f62-7f08-4d6a-af8a-1535bba94f62'::uuid, 'exhausted', 2)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f2a05ccb-3eaa-4956-834f-edc82efcd8ca', 'dfb70ea6-41a2-4584-8a22-f8f1119f14c7', 'add671ab-0eaf-4d26-a8a9-237048939e77', '070198c8-ebee-4238-94a6-28d490967d8a', '6c500d96-997d-425b-a698-857ef1a843e8', '66870f62-7f08-4d6a-af8a-1535bba94f62') AND status = 'active';  -- 기대 0
