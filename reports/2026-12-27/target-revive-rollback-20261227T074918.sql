-- target-revive 롤백 20261227T074918 — 6행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('a06be02c-d865-4501-970c-a567140bf9df'::uuid, 'exhausted', 1),
  ('bbf101f3-c058-4dcc-8e44-6ea47ed87204'::uuid, 'exhausted', 1),
  ('f8e8b512-5330-416f-bfa6-8bd7efdea79a'::uuid, 'exhausted', 1),
  ('c915f88f-39ee-400b-9d6b-89dba065a69d'::uuid, 'exhausted', 1),
  ('fe9caeab-1517-409f-aa71-804b40f5358a'::uuid, 'exhausted', 1),
  ('29913ee0-457c-4b8e-be90-02be8b2d5ef0'::uuid, 'exhausted', 1)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('a06be02c-d865-4501-970c-a567140bf9df', 'bbf101f3-c058-4dcc-8e44-6ea47ed87204', 'f8e8b512-5330-416f-bfa6-8bd7efdea79a', 'c915f88f-39ee-400b-9d6b-89dba065a69d', 'fe9caeab-1517-409f-aa71-804b40f5358a', '29913ee0-457c-4b8e-be90-02be8b2d5ef0') AND status = 'active';  -- 기대 0
