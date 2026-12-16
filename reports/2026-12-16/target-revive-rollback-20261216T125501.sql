-- target-revive 롤백 20261216T125501 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f43f4807-7600-42f3-b270-fb33dd4373ae'::uuid, 'exhausted', 0),
  ('455a87f0-da83-4545-bcfa-1446e180a2ef'::uuid, 'exhausted', 0),
  ('96387cb1-90df-476e-b721-096d23377e02'::uuid, 'exhausted', 1),
  ('eb3698ec-e08e-488a-9e52-fa70b453c689'::uuid, 'exhausted', 0),
  ('55cdaa3c-7e02-4015-bc4e-3fb4096a9964'::uuid, 'exhausted', 0),
  ('6772bcf6-6fae-4147-b24e-38a15607edb9'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f43f4807-7600-42f3-b270-fb33dd4373ae', '455a87f0-da83-4545-bcfa-1446e180a2ef', '96387cb1-90df-476e-b721-096d23377e02', 'eb3698ec-e08e-488a-9e52-fa70b453c689', '55cdaa3c-7e02-4015-bc4e-3fb4096a9964', '6772bcf6-6fae-4147-b24e-38a15607edb9') AND status = 'active';  -- 기대 0
