-- target-revive 롤백 20261211T222242 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('ce1e0c79-9e94-4ed8-a9be-537d6960e157'::uuid, 'exhausted', 0),
  ('1b8ad848-8268-4d03-b933-30610dada204'::uuid, 'exhausted', 0),
  ('5b05b779-d08b-4542-ad35-fd08dbc9037a'::uuid, 'exhausted', 1),
  ('b94c5193-d9a4-4023-aa6e-02af3a6af8eb'::uuid, 'exhausted', 2),
  ('fa745a26-cb46-4d40-9abe-d9842ddc5527'::uuid, 'exhausted', 2),
  ('56661660-99fc-46c9-afd3-a9dc33ce1f60'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('ce1e0c79-9e94-4ed8-a9be-537d6960e157', '1b8ad848-8268-4d03-b933-30610dada204', '5b05b779-d08b-4542-ad35-fd08dbc9037a', 'b94c5193-d9a4-4023-aa6e-02af3a6af8eb', 'fa745a26-cb46-4d40-9abe-d9842ddc5527', '56661660-99fc-46c9-afd3-a9dc33ce1f60') AND status = 'active';  -- 기대 0
