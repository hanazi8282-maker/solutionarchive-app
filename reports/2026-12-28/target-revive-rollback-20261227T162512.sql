-- target-revive 롤백 20261227T162512 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('5a6aeb2a-8c85-444b-b92c-f7d0a3eea58a'::uuid, 'exhausted', 1),
  ('c8836698-0741-49a7-b078-9858c13fb84d'::uuid, 'exhausted', 1),
  ('3d54df55-6689-4102-ac66-611974195949'::uuid, 'exhausted', 1),
  ('576e8f19-799b-46f9-8146-08cdac1a4980'::uuid, 'exhausted', 1),
  ('415e33e3-a847-4696-8621-b6009731b116'::uuid, 'exhausted', 1),
  ('44df7c3a-0822-40d3-805e-b130da59555f'::uuid, 'exhausted', 1),
  ('550e1384-7d65-4905-a02b-8022cb0c8155'::uuid, 'exhausted', 0),
  ('8e8c2251-23bb-41c1-a2c8-28e31f69dba1'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('5a6aeb2a-8c85-444b-b92c-f7d0a3eea58a', 'c8836698-0741-49a7-b078-9858c13fb84d', '3d54df55-6689-4102-ac66-611974195949', '576e8f19-799b-46f9-8146-08cdac1a4980', '415e33e3-a847-4696-8621-b6009731b116', '44df7c3a-0822-40d3-805e-b130da59555f', '550e1384-7d65-4905-a02b-8022cb0c8155', '8e8c2251-23bb-41c1-a2c8-28e31f69dba1') AND status = 'active';  -- 기대 0
