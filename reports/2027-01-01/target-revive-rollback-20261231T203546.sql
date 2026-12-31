-- target-revive 롤백 20261231T203546 — 8행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('dd4427c4-c669-42aa-b0d0-bff20c96d58d'::uuid, 'exhausted', 0),
  ('924e9ef0-d4d8-41ce-8e55-20a1045c4639'::uuid, 'exhausted', 0),
  ('de734341-ef72-4d86-8bf3-c9d1d45ce326'::uuid, 'exhausted', 0),
  ('ba10072d-e45e-49ed-9eb9-9b72a6ced322'::uuid, 'exhausted', 0),
  ('751934f8-0640-4843-9c8b-8fbe83ccd13e'::uuid, 'exhausted', 0),
  ('542f302b-c271-470e-8a77-78ac90641b0d'::uuid, 'exhausted', 0),
  ('62826117-4dbb-41fe-83fe-672d6c488f0b'::uuid, 'exhausted', 0),
  ('43bcdbc6-c231-48b8-84d9-d8c2e0d72fe5'::uuid, 'exhausted', 3)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('dd4427c4-c669-42aa-b0d0-bff20c96d58d', '924e9ef0-d4d8-41ce-8e55-20a1045c4639', 'de734341-ef72-4d86-8bf3-c9d1d45ce326', 'ba10072d-e45e-49ed-9eb9-9b72a6ced322', '751934f8-0640-4843-9c8b-8fbe83ccd13e', '542f302b-c271-470e-8a77-78ac90641b0d', '62826117-4dbb-41fe-83fe-672d6c488f0b', '43bcdbc6-c231-48b8-84d9-d8c2e0d72fe5') AND status = 'active';  -- 기대 0
