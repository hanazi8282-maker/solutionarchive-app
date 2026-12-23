-- target-revive 롤백 20261223T075340 — 11행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('3411758e-81bf-4809-b773-de2b98cac758'::uuid, 'exhausted', 0),
  ('8013a7f5-14aa-4779-9b0d-a966304fee7a'::uuid, 'exhausted', 0),
  ('ed4e9c26-5fc4-4567-abbe-0a375501a31d'::uuid, 'exhausted', 0),
  ('eb31823c-2485-4c28-800a-e5d903ec17b4'::uuid, 'exhausted', 0),
  ('c898a03c-ee82-4f49-aada-33de9fa590d2'::uuid, 'exhausted', 0),
  ('d992d94d-2f85-4585-a762-0ff99c4d5371'::uuid, 'exhausted', 1),
  ('c94465f4-7a32-4fd8-b396-6d01ecc8ba26'::uuid, 'exhausted', 1),
  ('1fc2dfb4-4195-4f55-bdd0-2241bfc2ea7f'::uuid, 'exhausted', 1),
  ('1ada1713-e744-4b46-a884-ab409249e370'::uuid, 'exhausted', 1),
  ('dbaa7a8b-cc1a-4841-9a71-478b6b8fd10f'::uuid, 'exhausted', 1),
  ('df4c4c25-c4dc-4884-a494-1729dfeaf024'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('3411758e-81bf-4809-b773-de2b98cac758', '8013a7f5-14aa-4779-9b0d-a966304fee7a', 'ed4e9c26-5fc4-4567-abbe-0a375501a31d', 'eb31823c-2485-4c28-800a-e5d903ec17b4', 'c898a03c-ee82-4f49-aada-33de9fa590d2', 'd992d94d-2f85-4585-a762-0ff99c4d5371', 'c94465f4-7a32-4fd8-b396-6d01ecc8ba26', '1fc2dfb4-4195-4f55-bdd0-2241bfc2ea7f', '1ada1713-e744-4b46-a884-ab409249e370', 'dbaa7a8b-cc1a-4841-9a71-478b6b8fd10f', 'df4c4c25-c4dc-4884-a494-1729dfeaf024') AND status = 'active';  -- 기대 0
