-- target-revive 롤백 20261220T175039 — 10행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('34ba99c7-5ec0-4a54-920f-04ae9c854f13'::uuid, 'exhausted', 0),
  ('49481506-9f6b-4bda-931c-8688beef7178'::uuid, 'exhausted', 0),
  ('39f291e9-1fe4-4786-83f0-ff05456883ca'::uuid, 'exhausted', 0),
  ('b22ed6ac-68ed-4e45-8d30-9c835096f30f'::uuid, 'exhausted', 0),
  ('9cb1b15e-5309-4ead-ad9c-185d79c18cd7'::uuid, 'exhausted', 0),
  ('1ce48af3-4e45-4ab0-9603-3be46808836a'::uuid, 'exhausted', 1),
  ('5c80088b-6e25-42f4-8c93-b29b1a0ba8d4'::uuid, 'exhausted', 1),
  ('e14f3f77-5468-453c-bc7a-c6e42248a507'::uuid, 'exhausted', 1),
  ('e5eafdb6-89b2-4217-8a2a-1e956579140f'::uuid, 'exhausted', 1),
  ('14b76c2a-fa71-4ebb-8417-65f136943271'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('34ba99c7-5ec0-4a54-920f-04ae9c854f13', '49481506-9f6b-4bda-931c-8688beef7178', '39f291e9-1fe4-4786-83f0-ff05456883ca', 'b22ed6ac-68ed-4e45-8d30-9c835096f30f', '9cb1b15e-5309-4ead-ad9c-185d79c18cd7', '1ce48af3-4e45-4ab0-9603-3be46808836a', '5c80088b-6e25-42f4-8c93-b29b1a0ba8d4', 'e14f3f77-5468-453c-bc7a-c6e42248a507', 'e5eafdb6-89b2-4217-8a2a-1e956579140f', '14b76c2a-fa71-4ebb-8417-65f136943271') AND status = 'active';  -- 기대 0
