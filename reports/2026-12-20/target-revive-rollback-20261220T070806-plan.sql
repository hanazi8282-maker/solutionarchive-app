-- target-revive 롤백 20261220T070806 — 12행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('e80ff0cf-3146-43cb-9ac8-83bccbb4035e'::uuid, 'exhausted', 0),
  ('f7212919-eec4-4dc0-b207-cd85f00efe59'::uuid, 'exhausted', 0),
  ('749b314f-244f-4883-a9b3-0b403c2f78f2'::uuid, 'exhausted', 2),
  ('68a72091-a481-4795-9690-3e4703d53404'::uuid, 'exhausted', 0),
  ('105c92aa-fa4b-49d3-b41f-aa6e34abac89'::uuid, 'exhausted', 0),
  ('4279aaec-44d6-4595-b0a1-eb336df8c227'::uuid, 'exhausted', 0),
  ('68d8af0f-c752-4ebd-a638-0178fefb311b'::uuid, 'exhausted', 1),
  ('317acf4a-383e-4120-acce-df7a38de915c'::uuid, 'exhausted', 1),
  ('e93bc653-afd1-4272-b1c7-bd87cad47e00'::uuid, 'exhausted', 1),
  ('064b3f24-73c4-452d-af0c-9185073f3348'::uuid, 'exhausted', 1),
  ('c9096375-d5b2-4217-b817-5d60b8b31637'::uuid, 'exhausted', 1),
  ('5a9e3da0-3b66-4166-ba4b-81e32ae078aa'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('e80ff0cf-3146-43cb-9ac8-83bccbb4035e', 'f7212919-eec4-4dc0-b207-cd85f00efe59', '749b314f-244f-4883-a9b3-0b403c2f78f2', '68a72091-a481-4795-9690-3e4703d53404', '105c92aa-fa4b-49d3-b41f-aa6e34abac89', '4279aaec-44d6-4595-b0a1-eb336df8c227', '68d8af0f-c752-4ebd-a638-0178fefb311b', '317acf4a-383e-4120-acce-df7a38de915c', 'e93bc653-afd1-4272-b1c7-bd87cad47e00', '064b3f24-73c4-452d-af0c-9185073f3348', 'c9096375-d5b2-4217-b817-5d60b8b31637', '5a9e3da0-3b66-4166-ba4b-81e32ae078aa') AND status = 'active';  -- 기대 0
