-- target-revive 롤백 20261217T212843 — 3행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('4a5420d3-038a-4621-9324-df705329452d'::uuid, 'exhausted', 1),
  ('c883bcd4-6289-4f9c-930f-09e4df2888de'::uuid, 'exhausted', 1),
  ('4feb1a91-c411-4f60-9fe6-0a3003aebe45'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('4a5420d3-038a-4621-9324-df705329452d', 'c883bcd4-6289-4f9c-930f-09e4df2888de', '4feb1a91-c411-4f60-9fe6-0a3003aebe45') AND status = 'active';  -- 기대 0
