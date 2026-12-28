-- target-revive 롤백 20261228T201341 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('1ba8e5e0-c689-4dd4-85ea-3ad7bd12f589'::uuid, 'exhausted', 1),
  ('f2a05ccb-3eaa-4956-834f-edc82efcd8ca'::uuid, 'exhausted', 1),
  ('18a446f1-7ca5-4baf-a548-f19b56103d62'::uuid, 'exhausted', 0),
  ('48db8f40-2f9a-4c28-811a-68094050098c'::uuid, 'exhausted', 0),
  ('8bf7a8d4-72c1-448f-8ce5-1fc49e741b7b'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('1ba8e5e0-c689-4dd4-85ea-3ad7bd12f589', 'f2a05ccb-3eaa-4956-834f-edc82efcd8ca', '18a446f1-7ca5-4baf-a548-f19b56103d62', '48db8f40-2f9a-4c28-811a-68094050098c', '8bf7a8d4-72c1-448f-8ce5-1fc49e741b7b') AND status = 'active';  -- 기대 0
