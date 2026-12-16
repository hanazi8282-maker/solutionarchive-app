-- target-revive 롤백 20261216T092209 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('f948e9a3-9a95-4e4f-b6b4-02d2be5bdfbe'::uuid, 'exhausted', 1),
  ('122d44b6-60cb-4712-8e95-3a7b1ecc2d4a'::uuid, 'exhausted', 1),
  ('f9338b74-571e-46cb-b968-265e551fe34b'::uuid, 'exhausted', 0),
  ('93edf903-1114-4ffc-a670-365bf7765c13'::uuid, 'exhausted', 0),
  ('77880267-f3a2-4269-b106-395fbe0c8698'::uuid, 'exhausted', 0),
  ('591f10e8-5c5b-439a-b4ee-cc9540f28676'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('f948e9a3-9a95-4e4f-b6b4-02d2be5bdfbe', '122d44b6-60cb-4712-8e95-3a7b1ecc2d4a', 'f9338b74-571e-46cb-b968-265e551fe34b', '93edf903-1114-4ffc-a670-365bf7765c13', '77880267-f3a2-4269-b106-395fbe0c8698', '591f10e8-5c5b-439a-b4ee-cc9540f28676') AND status = 'active';  -- 기대 0
