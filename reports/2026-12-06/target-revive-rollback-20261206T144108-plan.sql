-- target-revive 롤백 20261206T144108 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('422ef941-5dee-4939-b4e1-22bb0ca71249'::uuid, 'exhausted', 1),
  ('66ff53db-d7c9-46ee-a83a-8376a3530abc'::uuid, 'exhausted', 1),
  ('164a2938-a2a7-407e-996f-bb828a185829'::uuid, 'exhausted', 0),
  ('742ccaaf-ef09-422d-8c2d-6c8c2b6dc299'::uuid, 'exhausted', 0),
  ('90b9a963-51ed-49fc-a51c-487ab890d788'::uuid, 'exhausted', 0),
  ('ba6bd43f-064c-42a9-a069-4004919dfbc4'::uuid, 'exhausted', 0),
  ('0f95526b-34fe-4e27-bc33-09237a725826'::uuid, 'exhausted', 2),
  ('eb0ab296-6a76-48a1-85c1-c714719634b9'::uuid, 'exhausted', 2),
  ('ae45b7fb-1311-42ae-91bb-13187538b891'::uuid, 'exhausted', 2),
  ('c87397f5-3823-4a50-8e21-f661546cca8b'::uuid, 'exhausted', 2),
  ('60eb4db9-62b3-4e7a-947c-b03b40e0bc4b'::uuid, 'exhausted', 2),
  ('542f302b-c271-470e-8a77-78ac90641b0d'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('422ef941-5dee-4939-b4e1-22bb0ca71249', '66ff53db-d7c9-46ee-a83a-8376a3530abc', '164a2938-a2a7-407e-996f-bb828a185829', '742ccaaf-ef09-422d-8c2d-6c8c2b6dc299', '90b9a963-51ed-49fc-a51c-487ab890d788', 'ba6bd43f-064c-42a9-a069-4004919dfbc4', '0f95526b-34fe-4e27-bc33-09237a725826', 'eb0ab296-6a76-48a1-85c1-c714719634b9', 'ae45b7fb-1311-42ae-91bb-13187538b891', 'c87397f5-3823-4a50-8e21-f661546cca8b', '60eb4db9-62b3-4e7a-947c-b03b40e0bc4b', '542f302b-c271-470e-8a77-78ac90641b0d') AND status = 'active';  -- 기대 0
