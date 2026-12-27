-- target-revive 롤백 20261227T213435 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('071a2632-d0bb-4d7f-8f1c-83fe2f42917c'::uuid, 'exhausted', 1),
  ('926a777a-695e-46e6-954a-bc8e08a7d86b'::uuid, 'exhausted', 1),
  ('675fe118-8d6f-425d-b671-10d2fe3af7f7'::uuid, 'exhausted', 1),
  ('9ad88b67-2bba-4482-ad0b-8d4ca9c3d9c3'::uuid, 'exhausted', 1),
  ('13d77677-dbe0-4b63-a692-7786dfc199f5'::uuid, 'exhausted', 1),
  ('62888df5-40a2-43b2-89e4-e810d5fd18f8'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('071a2632-d0bb-4d7f-8f1c-83fe2f42917c', '926a777a-695e-46e6-954a-bc8e08a7d86b', '675fe118-8d6f-425d-b671-10d2fe3af7f7', '9ad88b67-2bba-4482-ad0b-8d4ca9c3d9c3', '13d77677-dbe0-4b63-a692-7786dfc199f5', '62888df5-40a2-43b2-89e4-e810d5fd18f8') AND status = 'active';  -- 기대 0
