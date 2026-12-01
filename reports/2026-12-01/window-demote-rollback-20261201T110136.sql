-- window-discovery 강등 롤백 20261201T110136 — 4행. scripts/window-discovery.mjs 가 UPDATE 전에 썼다.
-- 강등(active→exhausted)만 되돌린다. 그새 다시 active 가 된 행은 건드리지 않는다.
BEGIN;
UPDATE public.review_targets t
   SET status = 'active', consecutive_empty = v.prev_ce
  FROM (VALUES
  ('fc7dd60a-1230-4fca-a49e-63b2b38ea39e'::uuid, 2),
  ('cbaf404e-71d6-45e7-8764-8ecc484c5a05'::uuid, 2),
  ('64f37a15-2d9e-4614-8716-024dfaa2d629'::uuid, 2),
  ('8984a16c-c0ec-4919-aef4-3d2e6057c520'::uuid, 2)
  ) AS v(id, prev_ce)
 WHERE t.id = v.id AND t.status = 'exhausted';
COMMIT;
