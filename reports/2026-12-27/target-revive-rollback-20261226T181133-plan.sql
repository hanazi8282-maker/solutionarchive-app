-- target-revive 롤백 20261226T181133 — 9행. scripts/target-revive.mjs --run 이 UPDATE 전에 썼다.
-- 수집된 analysis_inputs·cursor·last_run_at 은 되돌리지 않는다(데이터 삭제 없음).
BEGIN;
UPDATE public.review_targets t
   SET status = v.prev_status, consecutive_empty = v.prev_consecutive_empty
  FROM (VALUES
  ('7ea8f64e-66f0-4b84-96f7-51dc0e3d7a5c'::uuid, 'exhausted', 0),
  ('77674cbb-5323-4307-bcea-ac28f94bc132'::uuid, 'exhausted', 0),
  ('54707fe1-0bca-43e7-9980-61c315d9fc85'::uuid, 'exhausted', 0),
  ('81509f5a-ebd0-4656-bdb1-2bac587afc67'::uuid, 'exhausted', 0),
  ('ae8289b3-9a91-4404-bcc2-5b7f7ffe86a9'::uuid, 'exhausted', 0),
  ('19d606c4-501d-437b-aaa3-d9d86333b0b2'::uuid, 'exhausted', 0),
  ('0df9d8ae-6a87-4b17-8467-ee2ab6287ba7'::uuid, 'exhausted', 0),
  ('fa8cb28e-8860-4472-9277-4aee29f41e1b'::uuid, 'exhausted', 0),
  ('066c8fff-9aae-46eb-8436-95880dcf44b8'::uuid, 'exhausted', 0)
  ) AS v(id, prev_status, prev_consecutive_empty)
 WHERE t.id = v.id AND t.status = 'active';
COMMIT;
-- 확인: SELECT count(*) FROM public.review_targets WHERE id IN ('7ea8f64e-66f0-4b84-96f7-51dc0e3d7a5c', '77674cbb-5323-4307-bcea-ac28f94bc132', '54707fe1-0bca-43e7-9980-61c315d9fc85', '81509f5a-ebd0-4656-bdb1-2bac587afc67', 'ae8289b3-9a91-4404-bcc2-5b7f7ffe86a9', '19d606c4-501d-437b-aaa3-d9d86333b0b2', '0df9d8ae-6a87-4b17-8467-ee2ab6287ba7', 'fa8cb28e-8860-4472-9277-4aee29f41e1b', '066c8fff-9aae-46eb-8436-95880dcf44b8') AND status = 'active';  -- 기대 0
