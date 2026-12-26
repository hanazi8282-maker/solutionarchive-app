-- target-revive 롤백 20261226T115614 — 7행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('bb40fbfe-1877-4d30-a476-4d384150c72d'::uuid, 'exhausted', 1),
  ('f32e8595-6929-4812-8eeb-c1f4b7434167'::uuid, 'exhausted', 1),
  ('64dbe3ff-47b4-4d7c-808c-4919522f774b'::uuid, 'exhausted', 1),
  ('9957837f-11ab-4b1f-a1a5-73e69b50a238'::uuid, 'exhausted', 0),
  ('547e5e47-78ba-4f89-8b0c-c8f78ca893e1'::uuid, 'exhausted', 0),
  ('26e4e9de-5df5-4777-9e00-5aae6e8cdf2b'::uuid, 'exhausted', 0),
  ('43f8c757-cab8-4b66-ad27-78d870eb1f45'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('bb40fbfe-1877-4d30-a476-4d384150c72d', 'f32e8595-6929-4812-8eeb-c1f4b7434167', '64dbe3ff-47b4-4d7c-808c-4919522f774b', '9957837f-11ab-4b1f-a1a5-73e69b50a238', '547e5e47-78ba-4f89-8b0c-c8f78ca893e1', '26e4e9de-5df5-4777-9e00-5aae6e8cdf2b', '43f8c757-cab8-4b66-ad27-78d870eb1f45') AND status = 'active';  -- 기대 0
