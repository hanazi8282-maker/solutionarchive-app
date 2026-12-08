-- ============================================================
-- 20261208T074902_window_targets_20261208 — ROLLBACK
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
  ('appstore', 'au:1023050786', 'booking_scheduling_forms:au|Square Appointments: Scheduler'),
  ('appstore', 'au:1053148887', 'payments_billing_accounting:au|PayPal Business'),
  ('appstore', 'au:345338910', 'payments_billing_accounting:au|EasyBooks Invoices, Accounting'),
  ('appstore', 'au:441880705', 'payments_billing_accounting:au|xero'),
  ('appstore', 'au:584606479', 'payments_billing_accounting:au|quickbooks'),
  ('appstore', 'au:686449807', 'marketing_automation:au|Telegram Messenger'),
  ('appstore', 'au:694831622', 'payments_billing_accounting:au|Invoice2go'),
  ('appstore', 'ca:1023050786', 'booking_scheduling_forms:ca|Square Appointments: Scheduler'),
  ('appstore', 'ca:1053148887', 'payments_billing_accounting:ca|PayPal Business'),
  ('appstore', 'ca:1251406049', 'marketing_automation:ca|Apphi: Social Media Scheduler'),
  ('appstore', 'ca:584606479', 'payments_billing_accounting:ca|quickbooks'),
  ('appstore', 'ca:694831622', 'payments_billing_accounting:ca|Invoice2go'),
  ('appstore', 'ca:871544379', 'booking_scheduling_forms:ca|Homebase: Employee Scheduling'),
  ('appstore', 'ca:881629660', 'payments_billing_accounting:ca|Wave: Small Business Software'),
  ('appstore', 'ca:978516833', 'payments_billing_accounting:ca|Stripe Dashboard'),
  ('appstore', 'gb:1053148887', 'payments_billing_accounting:gb|PayPal Business'),
  ('appstore', 'gb:1251406049', 'marketing_automation:gb|Apphi: Social Media Scheduler'),
  ('appstore', 'gb:345338910', 'payments_billing_accounting:gb|EasyBooks Invoices, Accounting'),
  ('appstore', 'gb:441880705', 'payments_billing_accounting:gb|xero'),
  ('appstore', 'gb:584606479', 'payments_billing_accounting:gb|quickbooks'),
  ('appstore', 'gb:694831622', 'payments_billing_accounting:gb|Invoice2go'),
  ('appstore', 'ie:686449807', 'marketing_automation:ie|Telegram Messenger'),
  ('appstore', 'in:345338910', 'payments_billing_accounting:in|EasyBooks Invoices, Accounting'),
  ('appstore', 'in:694831622', 'payments_billing_accounting:in|Invoice2go'),
  ('appstore', 'nz:441880705', 'payments_billing_accounting:nz|xero'),
  ('appstore', 'nz:694831622', 'payments_billing_accounting:nz|Invoice2go'),
  ('appstore', 'za:584606479', 'payments_billing_accounting:za|quickbooks'),
  ('appstore', 'za:686449807', 'marketing_automation:za|Telegram Messenger'),
  ('appstore', 'za:694831622', 'payments_billing_accounting:za|Invoice2go'),
  ('appstore', 'gb:1023050786', 'booking_scheduling_forms:gb|Square Appointments: Scheduler'),
  ('appstore', 'ca:345338910', 'payments_billing_accounting:ca|EasyBooks Invoices, Accounting'),
  ('appstore', 'ie:694831622', 'payments_billing_accounting:ie|Invoice2go'),
  ('appstore', 'sg:584606479', 'payments_billing_accounting:sg|quickbooks'),
  ('appstore', 'sg:694831622', 'payments_billing_accounting:sg|Invoice2go'),
  ('appstore', 'au:1251406049', 'marketing_automation:au|Apphi: Social Media Scheduler'),
  ('appstore', 'za:471713959', 'payments_billing_accounting:za|Expensify'),
  ('appstore', 'gb:871544379', 'booking_scheduling_forms:gb|Homebase: Employee Scheduling'),
  ('appstore', 'za:1590349103', 'payments_billing_accounting:za|Freebie Invoice Maker'),
  ('appstore', 'ca:441880705', 'payments_billing_accounting:ca|xero'),
  ('appstore', 'ca:1104772757', 'payments_billing_accounting:ca|HoneyBook - Small Business CRM'),
  ('appstore', 'gb:418917158', 'booking_scheduling_forms:gb|GoCanvas - Business Forms'),
  ('appstore', 'za:345338910', 'payments_billing_accounting:za|EasyBooks Invoices, Accounting'),
  ('appstore', 'ca:579198489', 'booking_scheduling_forms:ca|Schedulista Appointments'),
  ('appstore', 'gb:1526599295', 'payments_billing_accounting:gb|Addictive Accounting'),
  ('appstore', 'ie:584606479', 'payments_billing_accounting:ie|quickbooks'),
  ('appstore', 'au:418917158', 'booking_scheduling_forms:au|GoCanvas - Business Forms'),
  ('appstore', 'gb:6447046075', 'marketing_automation:gb|Email for Hotmail & Outlook'),
  ('appstore', 'za:441880705', 'payments_billing_accounting:za|xero'),
  ('appstore', 'ca:6447046075', 'marketing_automation:ca|Email for Hotmail & Outlook'),
  ('appstore', 'gb:579198489', 'booking_scheduling_forms:gb|Schedulista Appointments'),
  ('appstore', 'au:871544379', 'booking_scheduling_forms:au|Homebase: Employee Scheduling'),
  ('appstore', 'sg:441880705', 'payments_billing_accounting:sg|xero'),
  ('appstore', 'ca:418917158', 'booking_scheduling_forms:ca|GoCanvas - Business Forms'),
  ('appstore', 'ca:1526599295', 'payments_billing_accounting:ca|Addictive Accounting'),
  ('appstore', 'ie:441880705', 'payments_billing_accounting:ie|xero'),
  ('appstore', 'au:6447046075', 'marketing_automation:au|Email for Hotmail & Outlook'),
  ('appstore', 'nz:345338910', 'payments_billing_accounting:nz|EasyBooks Invoices, Accounting'),
  ('appstore', 'ie:345338910', 'payments_billing_accounting:ie|EasyBooks Invoices, Accounting'),
  ('appstore', 'ie:710446064', 'payments_billing_accounting:ie|Zoho Books'),
  ('appstore', 'in:1297230801', 'booking_scheduling_forms:in|Fresha'),
  ('appstore', 'in:804728901', 'marketing_automation:in|Zoho Campaigns'),
  ('appstore', 'sg:1179146771', 'booking_scheduling_forms:sg|Acuity Scheduling'),
  ('appstore', 'sg:1391524277', 'booking_scheduling_forms:sg|Jotform'),
  ('appstore', 'sg:383126470', '4:sg|wheniwork'),
  ('appstore', 'za:1082058386', 'marketing_automation:za|Polymail: Email Inbox'),
  ('appstore', 'za:1460129210', 'marketing_automation:za|ManyChat'),
  ('appstore', 'za:383126470', '4:za|wheniwork'),
  ('appstore', 'au:579198489', 'booking_scheduling_forms:au|Schedulista Appointments'),
  ('appstore', 'in:1590349103', 'payments_billing_accounting:in|Freebie Invoice Maker'),
  ('appstore', 'nz:584606479', 'payments_billing_accounting:nz|quickbooks'),
  ('appstore', 'ie:1023050786', 'booking_scheduling_forms:ie|Square Appointments: Scheduler'),
  ('appstore', 'ie:1082058386', 'marketing_automation:ie|Polymail: Email Inbox'),
  ('appstore', 'nz:1082058386', 'marketing_automation:nz|Polymail: Email Inbox'),
  ('appstore', 'nz:1251406049', 'marketing_automation:nz|Apphi: Social Media Scheduler'),
  ('appstore', 'sg:1297230801', 'booking_scheduling_forms:sg|Fresha'),
  ('appstore', 'us:1388891287', 'booking_scheduling_forms:us|tabling');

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
