-- target-revive 롤백 20261227T183103 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('65664b57-4a70-46f3-9f06-e658754a84cf'::uuid, 'exhausted', 1),
  ('810d53db-0ff2-4959-960c-615b4c393467'::uuid, 'exhausted', 1),
  ('16c52b39-8409-4b6b-b492-78a315add81b'::uuid, 'exhausted', 1),
  ('1ef44707-aef0-40ff-a1fb-b9813ff4d41f'::uuid, 'exhausted', 1),
  ('f0a22f92-1326-4194-846d-877f8c173f91'::uuid, 'exhausted', 1),
  ('aeb8941e-6bb1-4b47-b2e0-354798fed612'::uuid, 'exhausted', 1),
  ('faba634c-5a89-40ca-8731-20a1d3592b4f'::uuid, 'exhausted', 0),
  ('07927eb0-7b83-4db7-8d44-c734520c67fb'::uuid, 'exhausted', 0),
  ('59ddbbee-afa3-4e1e-a924-3b8c331f8227'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('65664b57-4a70-46f3-9f06-e658754a84cf', '810d53db-0ff2-4959-960c-615b4c393467', '16c52b39-8409-4b6b-b492-78a315add81b', '1ef44707-aef0-40ff-a1fb-b9813ff4d41f', 'f0a22f92-1326-4194-846d-877f8c173f91', 'aeb8941e-6bb1-4b47-b2e0-354798fed612', 'faba634c-5a89-40ca-8731-20a1d3592b4f', '07927eb0-7b83-4db7-8d44-c734520c67fb', '59ddbbee-afa3-4e1e-a924-3b8c331f8227') AND status = 'active';  -- 기대 0
