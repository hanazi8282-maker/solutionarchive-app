-- ============================================================
-- 20261203T213923_window_targets_20261204 — ROLLBACK
--
-- ⛔ 미적용 초안. 삭제 없음: 이 마이그가 넣은 행만 status='failed'(planRevive 대상 아님 — 자동 부활 없음).
--   식별 = (source_key, product_ref, label) 정확히 일치 — LIKE 를 쓰지 않는다. 같은 쌍이 미리 있어 건너뛴 행은
--   라벨이 달라 안 잡힌다(라벨까지 같은 기존 행이 있었다면 적용 전 드라이런에서 걸렀어야 한다).
--   수집된 리뷰(analysis_inputs)는 그대로 남는다. 완전 삭제는 §10.2 예외 1번 — 사람 판단.
-- ============================================================

BEGIN;
SET LOCAL lock_timeout = '5s';

CREATE TEMP TABLE _wt_rb (source_key text NOT NULL, product_ref text NOT NULL, label text NOT NULL, PRIMARY KEY (source_key, product_ref)) ON COMMIT DROP;
INSERT INTO _wt_rb (source_key, product_ref, label) VALUES
  ('appstore', 'au:1068911190', 'booking_scheduling_forms:au|Goldie: Appointment Scheduler'),
  ('appstore', 'au:1179146771', 'booking_scheduling_forms:au|Acuity Scheduling'),
  ('appstore', 'au:1297230801', 'booking_scheduling_forms:au|Fresha'),
  ('appstore', 'au:1391524277', 'booking_scheduling_forms:au|Jotform'),
  ('appstore', 'au:1405254630', 'payments_billing_accounting:au|Square Invoices: Invoice Maker'),
  ('appstore', 'au:383126470', '4:au|wheniwork'),
  ('appstore', 'au:460712294', 'booking_scheduling_forms:au|Doodle'),
  ('appstore', 'au:514643583', 'marketing_automation:au|Meta Business Suite'),
  ('appstore', 'ca:1052884030', 'payments_billing_accounting:ca|FreshBooks'),
  ('appstore', 'ca:1082058386', 'marketing_automation:ca|Polymail: Email Inbox'),
  ('appstore', 'ca:1179146771', 'booking_scheduling_forms:ca|Acuity Scheduling'),
  ('appstore', 'ca:1297230801', 'booking_scheduling_forms:ca|Fresha'),
  ('appstore', 'ca:1391524277', 'booking_scheduling_forms:ca|Jotform'),
  ('appstore', 'ca:1405254630', 'payments_billing_accounting:ca|Square Invoices: Invoice Maker'),
  ('appstore', 'ca:383126470', '4:ca|wheniwork'),
  ('appstore', 'ca:460712294', 'booking_scheduling_forms:ca|Doodle'),
  ('appstore', 'ca:514643583', 'marketing_automation:ca|Meta Business Suite'),
  ('appstore', 'ca:710446064', 'payments_billing_accounting:ca|Zoho Books'),
  ('appstore', 'ca:725335996', 'booking_scheduling_forms:ca|Booksy Biz: For Businesses'),
  ('appstore', 'gb:1052884030', 'payments_billing_accounting:gb|FreshBooks'),
  ('appstore', 'gb:1068911190', 'booking_scheduling_forms:gb|Goldie: Appointment Scheduler'),
  ('appstore', 'gb:1082058386', 'marketing_automation:gb|Polymail: Email Inbox'),
  ('appstore', 'gb:1179146771', 'booking_scheduling_forms:gb|Acuity Scheduling'),
  ('appstore', 'gb:1297230801', 'booking_scheduling_forms:gb|Fresha'),
  ('appstore', 'gb:1391524277', 'booking_scheduling_forms:gb|Jotform'),
  ('appstore', 'gb:1405254630', 'payments_billing_accounting:gb|Square Invoices: Invoice Maker'),
  ('appstore', 'gb:383126470', '4:gb|wheniwork'),
  ('appstore', 'gb:460712294', 'booking_scheduling_forms:gb|Doodle'),
  ('appstore', 'gb:514643583', 'marketing_automation:gb|Meta Business Suite'),
  ('appstore', 'gb:710446064', 'payments_billing_accounting:gb|Zoho Books'),
  ('appstore', 'gb:725335996', 'booking_scheduling_forms:gb|Booksy Biz: For Businesses'),
  ('appstore', 'ie:514643583', 'marketing_automation:ie|Meta Business Suite'),
  ('appstore', 'in:514643583', 'marketing_automation:in|Meta Business Suite'),
  ('appstore', 'in:710446064', 'payments_billing_accounting:in|Zoho Books'),
  ('appstore', 'nz:1297230801', 'booking_scheduling_forms:nz|Fresha'),
  ('appstore', 'nz:514643583', 'marketing_automation:nz|Meta Business Suite'),
  ('appstore', 'sg:514643583', 'marketing_automation:sg|Meta Business Suite'),
  ('appstore', 'za:1297230801', 'booking_scheduling_forms:za|Fresha'),
  ('appstore', 'za:514643583', 'marketing_automation:za|Meta Business Suite'),
  ('appstore', 'za:710446064', 'payments_billing_accounting:za|Zoho Books'),
  ('appstore', 'in:1460129210', 'marketing_automation:in|ManyChat'),
  ('appstore', 'au:710446064', 'payments_billing_accounting:au|Zoho Books'),
  ('appstore', 'au:1082058386', 'marketing_automation:au|Polymail: Email Inbox'),
  ('appstore', 'au:1052884030', 'payments_billing_accounting:au|FreshBooks'),
  ('appstore', 'in:1391524277', 'booking_scheduling_forms:in|Jotform'),
  ('appstore', 'za:1391524277', 'booking_scheduling_forms:za|Jotform'),
  ('appstore', 'za:1068911190', 'booking_scheduling_forms:za|Goldie: Appointment Scheduler'),
  ('appstore', 'nz:460712294', 'booking_scheduling_forms:nz|Doodle'),
  ('appstore', 'ca:1068911190', 'booking_scheduling_forms:ca|Goldie: Appointment Scheduler'),
  ('appstore', 'gb:1460129210', 'marketing_automation:gb|ManyChat'),
  ('appstore', 'ie:460712294', 'booking_scheduling_forms:ie|Doodle'),
  ('appstore', 'in:1082058386', 'marketing_automation:in|Polymail: Email Inbox'),
  ('appstore', 'nz:383126470', '4:nz|wheniwork'),
  ('appstore', 'ca:1460129210', 'marketing_automation:ca|ManyChat'),
  ('appstore', 'sg:1082058386', 'marketing_automation:sg|Polymail: Email Inbox'),
  ('appstore', 'za:1052884030', 'payments_billing_accounting:za|FreshBooks'),
  ('appstore', 'au:725335996', 'booking_scheduling_forms:au|Booksy Biz: For Businesses'),
  ('appstore', 'ie:1297230801', 'booking_scheduling_forms:ie|Fresha'),
  ('appstore', 'au:1460129210', 'marketing_automation:au|ManyChat'),
  ('appstore', 'in:460712294', 'booking_scheduling_forms:in|Doodle'),
  ('appstore', 'sg:460712294', 'booking_scheduling_forms:sg|Doodle'),
  ('appstore', 'ie:1391524277', 'booking_scheduling_forms:ie|Jotform'),
  ('appstore', 'ie:383126470', '4:ie|wheniwork'),
  ('appstore', 'nz:1391524277', 'booking_scheduling_forms:nz|Jotform'),
  ('appstore', 'us:1584600717', 'payments_billing_accounting:us|samjeomsam'),
  ('appstore', 'nz:1179146771', 'booking_scheduling_forms:nz|Acuity Scheduling'),
  ('appstore', 'ca:997282718', 'booking_scheduling_forms:ca|DIKIDI Appointments Scheduling'),
  ('appstore', 'ie:1068911190', 'booking_scheduling_forms:ie|Goldie: Appointment Scheduler'),
  ('appstore', 'nz:1068911190', 'booking_scheduling_forms:nz|Goldie: Appointment Scheduler'),
  ('appstore', 'in:1068911190', 'booking_scheduling_forms:in|Goldie: Appointment Scheduler'),
  ('appstore', 'nz:710446064', 'payments_billing_accounting:nz|Zoho Books'),
  ('appstore', 'sg:710446064', 'payments_billing_accounting:sg|Zoho Books'),
  ('appstore', 'au:997282718', 'booking_scheduling_forms:au|DIKIDI Appointments Scheduling'),
  ('appstore', 'ie:1179146771', 'booking_scheduling_forms:ie|Acuity Scheduling');

DO $$
DECLARE running_at text;
BEGIN
  SELECT string_agg(source_key || '@' || started_at::text, ', ') INTO running_at
    FROM public.review_collection_runs WHERE source_key IN (SELECT source_key FROM _wt_rb) AND status = 'running';
  IF running_at IS NOT NULL THEN RAISE EXCEPTION '수집 실행 중(%) — 슬롯 사이에 다시 실행하라', running_at; END IF;
END $$;

UPDATE public.review_targets t SET status = 'failed'
  FROM _wt_rb r
 WHERE t.source_key = r.source_key AND t.product_ref = r.product_ref AND t.label = r.label AND t.status <> 'failed';

DO $$
DECLARE still int;
BEGIN
  SELECT count(*) INTO still FROM public.review_targets t JOIN _wt_rb r USING (source_key, product_ref, label) WHERE t.status <> 'failed';
  IF still <> 0 THEN RAISE EXCEPTION '%행이 아직 failed 가 아니다', still; END IF;
END $$;

COMMIT;
