-- ============================================================
-- 20261210T103356_window_targets_20261210 — ROLLBACK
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
  ('appstore', 'au:1606911248', 'payments_billing_accounting:au|Invoice Maker - Invoice Fly'),
  ('appstore', 'au:679572722', 'payments_billing_accounting:au|Tiny Invoice - Invoice Maker'),
  ('appstore', 'ca:1014568284', 'marketing_automation:ca|Planoly: Social Media Planner'),
  ('appstore', 'ca:1229700586', 'marketing_automation:ca|CinchShare'),
  ('appstore', 'ca:1593515263', 'marketing_automation:ca|Linktree'),
  ('appstore', 'ca:1606911248', 'payments_billing_accounting:ca|Invoice Maker - Invoice Fly'),
  ('appstore', 'ca:389801252', 'marketing_automation:ca|Instagram'),
  ('appstore', 'ca:544007664', 'marketing_automation:ca|YouTube'),
  ('appstore', 'ca:577586159', 'marketing_automation:ca|Yahoo Mail: Your Email & Inbox'),
  ('appstore', 'ca:679572722', 'payments_billing_accounting:ca|Tiny Invoice - Invoice Maker'),
  ('appstore', 'gb:1014568284', 'marketing_automation:gb|Planoly: Social Media Planner'),
  ('appstore', 'gb:1593515263', 'marketing_automation:gb|Linktree'),
  ('appstore', 'gb:544007664', 'marketing_automation:gb|YouTube'),
  ('appstore', 'gb:577586159', 'marketing_automation:gb|Yahoo Mail: Your Email & Inbox'),
  ('appstore', 'gb:814048454', 'payments_billing_accounting:gb|Accounting・Bookkeeping Taxnote'),
  ('appstore', 'ie:389801252', 'marketing_automation:ie|Instagram'),
  ('appstore', 'ie:544007664', 'marketing_automation:ie|YouTube'),
  ('appstore', 'ie:577586159', 'marketing_automation:ie|Yahoo Mail: Your Email & Inbox'),
  ('appstore', 'in:389801252', 'marketing_automation:in|Instagram'),
  ('appstore', 'nz:577586159', 'marketing_automation:nz|Yahoo Mail: Your Email & Inbox'),
  ('appstore', 'sg:389801252', 'marketing_automation:sg|Instagram'),
  ('appstore', 'sg:577586159', 'marketing_automation:sg|Yahoo Mail: Your Email & Inbox'),
  ('appstore', 'za:1014568284', 'marketing_automation:za|Planoly: Social Media Planner'),
  ('appstore', 'za:544007664', 'marketing_automation:za|YouTube'),
  ('appstore', 'za:679572722', 'payments_billing_accounting:za|Tiny Invoice - Invoice Maker'),
  ('appstore', 'in:679572722', 'payments_billing_accounting:in|Tiny Invoice - Invoice Maker'),
  ('appstore', 'nz:1014568284', 'marketing_automation:nz|Planoly: Social Media Planner'),
  ('appstore', 'au:1593515263', 'marketing_automation:au|Linktree'),
  ('appstore', 'au:1229700586', 'marketing_automation:au|CinchShare'),
  ('appstore', 'ie:1014568284', 'marketing_automation:ie|Planoly: Social Media Planner'),
  ('appstore', 'in:1593515263', 'marketing_automation:in|Linktree'),
  ('appstore', 'au:814048454', 'payments_billing_accounting:au|Accounting・Bookkeeping Taxnote'),
  ('appstore', 'ca:1564302502', 'sales_crm:ca|Lead Connector'),
  ('appstore', 'gb:1564302502', 'sales_crm:gb|Lead Connector'),
  ('appstore', 'ie:679572722', 'payments_billing_accounting:ie|Tiny Invoice - Invoice Maker'),
  ('appstore', 'ie:1606911248', 'payments_billing_accounting:ie|Invoice Maker - Invoice Fly'),
  ('appstore', 'au:1564302502', 'sales_crm:au|Lead Connector'),
  ('appstore', 'za:1593515263', 'marketing_automation:za|Linktree'),
  ('appstore', 'ca:961171461', 'booking_scheduling_forms:ca|Visibook Appointment Scheduler'),
  ('appstore', 'gb:414313281', 'booking_scheduling_forms:gb|StyleSeat: Appointment Booking'),
  ('appstore', 'ie:1593515263', 'marketing_automation:ie|Linktree'),
  ('appstore', 'in:6757157271', 'booking_scheduling_forms:in|Cal.com'),
  ('appstore', 'sg:1506603805', 'marketing_automation:sg|HEY Email');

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
