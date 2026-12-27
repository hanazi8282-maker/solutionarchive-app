-- target-revive 롤백 20261227T120357 — 5행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('61c4b96d-adcb-4214-aec0-d5732da8c3e4'::uuid, 'exhausted', 1),
  ('adcca094-c243-4f1f-bae8-992d3885469f'::uuid, 'exhausted', 1),
  ('52a5b11b-fd96-4813-b0df-fa40dbec4834'::uuid, 'exhausted', 1),
  ('384790a0-cc17-4570-8265-b5f46cc9b30f'::uuid, 'exhausted', 0),
  ('7b86f952-bbfd-4990-9833-fcf295b85ed3'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('61c4b96d-adcb-4214-aec0-d5732da8c3e4', 'adcca094-c243-4f1f-bae8-992d3885469f', '52a5b11b-fd96-4813-b0df-fa40dbec4834', '384790a0-cc17-4570-8265-b5f46cc9b30f', '7b86f952-bbfd-4990-9833-fcf295b85ed3') AND status = 'active';  -- 기대 0
