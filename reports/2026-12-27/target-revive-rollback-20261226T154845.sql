-- target-revive 롤백 20261226T154845 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('c7974012-09a5-4176-bf32-bebfff1394a1'::uuid, 'exhausted', 1),
  ('b8a4a997-4487-46c4-8e3d-872fa057922b'::uuid, 'exhausted', 1),
  ('5091f17a-cde0-4a11-ab8e-6b41c62d1484'::uuid, 'exhausted', 1),
  ('f73d6378-da55-4299-a067-5f5a10e0bcf5'::uuid, 'exhausted', 0),
  ('5949e2d1-98b8-48f4-b4d6-61ca36e70a5d'::uuid, 'exhausted', 0),
  ('bc9be13c-9b54-4682-bf2a-6cdcddf51ae2'::uuid, 'exhausted', 0),
  ('be55da5c-f180-48e2-9ece-afd2ceef1b3e'::uuid, 'exhausted', 0),
  ('646ce10a-0245-4e84-ba24-1e3ef8af1e30'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('c7974012-09a5-4176-bf32-bebfff1394a1', 'b8a4a997-4487-46c4-8e3d-872fa057922b', '5091f17a-cde0-4a11-ab8e-6b41c62d1484', 'f73d6378-da55-4299-a067-5f5a10e0bcf5', '5949e2d1-98b8-48f4-b4d6-61ca36e70a5d', 'bc9be13c-9b54-4682-bf2a-6cdcddf51ae2', 'be55da5c-f180-48e2-9ece-afd2ceef1b3e', '646ce10a-0245-4e84-ba24-1e3ef8af1e30') AND status = 'active';  -- 기대 0
