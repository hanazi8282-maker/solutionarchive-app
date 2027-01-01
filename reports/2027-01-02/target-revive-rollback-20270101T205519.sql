-- target-revive 롤백 20270101T205519 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('23954f13-2894-4089-9fd2-00e5f11b1b0b'::uuid, 'exhausted', 3),
  ('c6875e78-1706-4e7f-b102-0c2c6d771886'::uuid, 'exhausted', 0),
  ('2494b427-bb16-44f7-99d5-81f71b6a9d52'::uuid, 'exhausted', 3),
  ('902f5a29-47e5-4c26-9227-c777c4215e72'::uuid, 'exhausted', 4),
  ('56c22876-44d9-4321-86de-736f349cb936'::uuid, 'exhausted', 3),
  ('996ba187-c184-4811-8241-dc432ba5eaef'::uuid, 'exhausted', 0),
  ('fb7f2fda-0071-442f-bd9e-d101a91f1b09'::uuid, 'exhausted', 3),
  ('143a81d3-6ab1-4d3f-8844-d13259be5cf5'::uuid, 'exhausted', 11),
  ('17790f7a-6857-4b32-ace1-2183730b1868'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('23954f13-2894-4089-9fd2-00e5f11b1b0b', 'c6875e78-1706-4e7f-b102-0c2c6d771886', '2494b427-bb16-44f7-99d5-81f71b6a9d52', '902f5a29-47e5-4c26-9227-c777c4215e72', '56c22876-44d9-4321-86de-736f349cb936', '996ba187-c184-4811-8241-dc432ba5eaef', 'fb7f2fda-0071-442f-bd9e-d101a91f1b09', '143a81d3-6ab1-4d3f-8844-d13259be5cf5', '17790f7a-6857-4b32-ace1-2183730b1868') AND status = 'active';  -- 기대 0
