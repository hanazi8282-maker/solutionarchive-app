-- ============================================================
-- 20261208T074902_window_targets_20261208
--
-- ⛔ 미적용 초안 — scripts/window-migration-draft.mjs 가 reports/2026-12-08/window-probe.json 의 채택 창문으로 만들었다.
--    적용은 오케스트레이터(대화형·역할 세션) 판단(CLAUDE.md §10.2). 서브에이전트·무인 루프는 적용하지 않는다.
--
-- 무엇을: review_targets 76행 INSERT(같은 앱의 다른 국가 스토어 창문). UPDATE·DELETE·DDL 0.
--   project_id 는 앵커(같은 source_key 의 기존 타깃 anchor_ref)에서 읽는다 — uuid 하드코딩 없음.
--   앵커가 0행이면 사전 검사가 RAISE, 2행 이상이면 스칼라 서브쿼리가 21000 으로 던진다.
--   중복 방지: 같은 (source_key, product_ref) 가 어느 프로젝트에든 있으면 NOT EXISTS 로 건너뛴다.
--   status='active' · last_run_at NULL(미방문 우선, 20261009000070 과 같은 방식) · 카운터는 컬럼 기본값.
-- 라벨: <영역>:<국가 접두>|<제품> (앱스토어 접두 = 국가, 구글 플레이 = <gl>-<hl>). 영역은 앵커 라벨 첫 ':' 앞.
-- 손대지 않는 것: review_sources · review_source_ramp(요청 예산 불변 — 같은 소스 안 창문이라 예산을 나눠 쓴다).
--
-- 사후 가드(어긋나면 RAISE → 전체 롤백):
--   · 구글 플레이 활성이 늘었고 80(GOOGLEPLAY_FROZEN_ACTIVE) 초과면 RAISE — 동결선 예외는 PR #464 17개 한정.
--     넘으면 1:1 맞바꾸기(20261009000070 방식) 또는 사람 판단으로 다시 만든다.
--   · 앱스토어 활성 ÷ enabled 소스 활성 > 0.3(SHARE_GATE) 이고 앱스토어 행을 넣었으면 RAISE.
-- 롤백: window-discovery-rollback-20261208T074902.sql
--
-- 적용 전 드라이런(읽기만):
--   SELECT v.s, v.a, count(t.id) FROM (VALUES ('appstore', 'kr:1023050786'), ('appstore', 'tw:1053148887'), ('appstore', 'us:345338910'), ('appstore', 'tw:441880705'), ('appstore', 'jp:584606479'), ('appstore', 'us:686449807'), ('appstore', 'hk:694831622'), ('appstore', 'kr:1023050786'), ('appstore', 'tw:1053148887'), ('appstore', 'kr:1251406049'), ('appstore', 'jp:584606479'), ('appstore', 'hk:694831622'), ('appstore', 'kr:871544379'), ('appstore', 'kr:881629660'), ('appstore', 'jp:978516833'), ('appstore', 'tw:1053148887'), ('appstore', 'kr:1251406049'), ('appstore', 'us:345338910'), ('appstore', 'tw:441880705'), ('appstore', 'jp:584606479'), ('appstore', 'hk:694831622'), ('appstore', 'us:686449807'), ('appstore', 'us:345338910'), ('appstore', 'hk:694831622'), ('appstore', 'tw:441880705'), ('appstore', 'hk:694831622'), ('appstore', 'jp:584606479'), ('appstore', 'us:686449807'), ('appstore', 'hk:694831622'), ('appstore', 'kr:1023050786'), ('appstore', 'us:345338910'), ('appstore', 'hk:694831622'), ('appstore', 'jp:584606479'), ('appstore', 'hk:694831622'), ('appstore', 'kr:1251406049'), ('appstore', 'hk:471713959'), ('appstore', 'kr:871544379'), ('appstore', 'kr:1590349103'), ('appstore', 'tw:441880705'), ('appstore', 'kr:1104772757'), ('appstore', 'us:418917158'), ('appstore', 'us:345338910'), ('appstore', 'kr:579198489'), ('appstore', 'kr:1526599295'), ('appstore', 'jp:584606479'), ('appstore', 'us:418917158'), ('appstore', 'kr:6447046075'), ('appstore', 'tw:441880705'), ('appstore', 'kr:6447046075'), ('appstore', 'kr:579198489'), ('appstore', 'kr:871544379'), ('appstore', 'tw:441880705'), ('appstore', 'us:418917158'), ('appstore', 'kr:1526599295'), ('appstore', 'tw:441880705'), ('appstore', 'kr:6447046075'), ('appstore', 'us:345338910'), ('appstore', 'us:345338910'), ('appstore', 'us:710446064'), ('appstore', 'hk:1297230801'), ('appstore', 'kr:804728901'), ('appstore', 'us:1179146771'), ('appstore', 'kr:1391524277'), ('appstore', 'us:383126470'), ('appstore', 'us:1082058386'), ('appstore', 'tw:1460129210'), ('appstore', 'us:383126470'), ('appstore', 'kr:579198489'), ('appstore', 'kr:1590349103'), ('appstore', 'jp:584606479'), ('appstore', 'kr:1023050786'), ('appstore', 'us:1082058386'), ('appstore', 'us:1082058386'), ('appstore', 'kr:1251406049'), ('appstore', 'hk:1297230801'), ('appstore', 'jp:1388891287')) v(s, a)
--     LEFT JOIN public.review_targets t ON t.source_key = v.s AND t.product_ref = v.a GROUP BY 1, 2;   -- 기대: 전부 1
--   SELECT source_key, status, count(*) FROM public.review_targets WHERE source_key IN ('appstore','googleplay') GROUP BY 1, 2;
-- ============================================================

BEGIN;
SET LOCAL lock_timeout = '5s';

CREATE TEMP TABLE _wt_new (
  source_key text NOT NULL, product_ref text NOT NULL, label text NOT NULL, anchor_ref text NOT NULL, project_id uuid,
  PRIMARY KEY (source_key, product_ref)
) ON COMMIT DROP;
INSERT INTO _wt_new (source_key, product_ref, label, anchor_ref) VALUES
  ('appstore', 'au:1023050786', 'booking_scheduling_forms:au|Square Appointments: Scheduler', 'kr:1023050786'),  -- 요청당 새 글 50
  ('appstore', 'au:1053148887', 'payments_billing_accounting:au|PayPal Business', 'tw:1053148887'),  -- 요청당 새 글 50
  ('appstore', 'au:345338910', 'payments_billing_accounting:au|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 50
  ('appstore', 'au:441880705', 'payments_billing_accounting:au|xero', 'tw:441880705'),  -- 요청당 새 글 50
  ('appstore', 'au:584606479', 'payments_billing_accounting:au|quickbooks', 'jp:584606479'),  -- 요청당 새 글 50
  ('appstore', 'au:686449807', 'marketing_automation:au|Telegram Messenger', 'us:686449807'),  -- 요청당 새 글 50
  ('appstore', 'au:694831622', 'payments_billing_accounting:au|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'ca:1023050786', 'booking_scheduling_forms:ca|Square Appointments: Scheduler', 'kr:1023050786'),  -- 요청당 새 글 50
  ('appstore', 'ca:1053148887', 'payments_billing_accounting:ca|PayPal Business', 'tw:1053148887'),  -- 요청당 새 글 50
  ('appstore', 'ca:1251406049', 'marketing_automation:ca|Apphi: Social Media Scheduler', 'kr:1251406049'),  -- 요청당 새 글 50
  ('appstore', 'ca:584606479', 'payments_billing_accounting:ca|quickbooks', 'jp:584606479'),  -- 요청당 새 글 50
  ('appstore', 'ca:694831622', 'payments_billing_accounting:ca|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'ca:871544379', 'booking_scheduling_forms:ca|Homebase: Employee Scheduling', 'kr:871544379'),  -- 요청당 새 글 50
  ('appstore', 'ca:881629660', 'payments_billing_accounting:ca|Wave: Small Business Software', 'kr:881629660'),  -- 요청당 새 글 50
  ('appstore', 'ca:978516833', 'payments_billing_accounting:ca|Stripe Dashboard', 'jp:978516833'),  -- 요청당 새 글 50
  ('appstore', 'gb:1053148887', 'payments_billing_accounting:gb|PayPal Business', 'tw:1053148887'),  -- 요청당 새 글 50
  ('appstore', 'gb:1251406049', 'marketing_automation:gb|Apphi: Social Media Scheduler', 'kr:1251406049'),  -- 요청당 새 글 50
  ('appstore', 'gb:345338910', 'payments_billing_accounting:gb|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 50
  ('appstore', 'gb:441880705', 'payments_billing_accounting:gb|xero', 'tw:441880705'),  -- 요청당 새 글 50
  ('appstore', 'gb:584606479', 'payments_billing_accounting:gb|quickbooks', 'jp:584606479'),  -- 요청당 새 글 50
  ('appstore', 'gb:694831622', 'payments_billing_accounting:gb|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'ie:686449807', 'marketing_automation:ie|Telegram Messenger', 'us:686449807'),  -- 요청당 새 글 50
  ('appstore', 'in:345338910', 'payments_billing_accounting:in|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 50
  ('appstore', 'in:694831622', 'payments_billing_accounting:in|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'nz:441880705', 'payments_billing_accounting:nz|xero', 'tw:441880705'),  -- 요청당 새 글 50
  ('appstore', 'nz:694831622', 'payments_billing_accounting:nz|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'za:584606479', 'payments_billing_accounting:za|quickbooks', 'jp:584606479'),  -- 요청당 새 글 50
  ('appstore', 'za:686449807', 'marketing_automation:za|Telegram Messenger', 'us:686449807'),  -- 요청당 새 글 50
  ('appstore', 'za:694831622', 'payments_billing_accounting:za|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 50
  ('appstore', 'gb:1023050786', 'booking_scheduling_forms:gb|Square Appointments: Scheduler', 'kr:1023050786'),  -- 요청당 새 글 49
  ('appstore', 'ca:345338910', 'payments_billing_accounting:ca|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 42
  ('appstore', 'ie:694831622', 'payments_billing_accounting:ie|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 38
  ('appstore', 'sg:584606479', 'payments_billing_accounting:sg|quickbooks', 'jp:584606479'),  -- 요청당 새 글 38
  ('appstore', 'sg:694831622', 'payments_billing_accounting:sg|Invoice2go', 'hk:694831622'),  -- 요청당 새 글 36
  ('appstore', 'au:1251406049', 'marketing_automation:au|Apphi: Social Media Scheduler', 'kr:1251406049'),  -- 요청당 새 글 32
  ('appstore', 'za:471713959', 'payments_billing_accounting:za|Expensify', 'hk:471713959'),  -- 요청당 새 글 31
  ('appstore', 'gb:871544379', 'booking_scheduling_forms:gb|Homebase: Employee Scheduling', 'kr:871544379'),  -- 요청당 새 글 30
  ('appstore', 'za:1590349103', 'payments_billing_accounting:za|Freebie Invoice Maker', 'kr:1590349103'),  -- 요청당 새 글 28
  ('appstore', 'ca:441880705', 'payments_billing_accounting:ca|xero', 'tw:441880705'),  -- 요청당 새 글 27
  ('appstore', 'ca:1104772757', 'payments_billing_accounting:ca|HoneyBook - Small Business CRM', 'kr:1104772757'),  -- 요청당 새 글 26
  ('appstore', 'gb:418917158', 'booking_scheduling_forms:gb|GoCanvas - Business Forms', 'us:418917158'),  -- 요청당 새 글 26
  ('appstore', 'za:345338910', 'payments_billing_accounting:za|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 24
  ('appstore', 'ca:579198489', 'booking_scheduling_forms:ca|Schedulista Appointments', 'kr:579198489'),  -- 요청당 새 글 23
  ('appstore', 'gb:1526599295', 'payments_billing_accounting:gb|Addictive Accounting', 'kr:1526599295'),  -- 요청당 새 글 23
  ('appstore', 'ie:584606479', 'payments_billing_accounting:ie|quickbooks', 'jp:584606479'),  -- 요청당 새 글 21
  ('appstore', 'au:418917158', 'booking_scheduling_forms:au|GoCanvas - Business Forms', 'us:418917158'),  -- 요청당 새 글 20
  ('appstore', 'gb:6447046075', 'marketing_automation:gb|Email for Hotmail & Outlook', 'kr:6447046075'),  -- 요청당 새 글 19
  ('appstore', 'za:441880705', 'payments_billing_accounting:za|xero', 'tw:441880705'),  -- 요청당 새 글 16
  ('appstore', 'ca:6447046075', 'marketing_automation:ca|Email for Hotmail & Outlook', 'kr:6447046075'),  -- 요청당 새 글 14
  ('appstore', 'gb:579198489', 'booking_scheduling_forms:gb|Schedulista Appointments', 'kr:579198489'),  -- 요청당 새 글 14
  ('appstore', 'au:871544379', 'booking_scheduling_forms:au|Homebase: Employee Scheduling', 'kr:871544379'),  -- 요청당 새 글 12
  ('appstore', 'sg:441880705', 'payments_billing_accounting:sg|xero', 'tw:441880705'),  -- 요청당 새 글 12
  ('appstore', 'ca:418917158', 'booking_scheduling_forms:ca|GoCanvas - Business Forms', 'us:418917158'),  -- 요청당 새 글 11
  ('appstore', 'ca:1526599295', 'payments_billing_accounting:ca|Addictive Accounting', 'kr:1526599295'),  -- 요청당 새 글 10
  ('appstore', 'ie:441880705', 'payments_billing_accounting:ie|xero', 'tw:441880705'),  -- 요청당 새 글 10
  ('appstore', 'au:6447046075', 'marketing_automation:au|Email for Hotmail & Outlook', 'kr:6447046075'),  -- 요청당 새 글 9
  ('appstore', 'nz:345338910', 'payments_billing_accounting:nz|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 9
  ('appstore', 'ie:345338910', 'payments_billing_accounting:ie|EasyBooks Invoices, Accounting', 'us:345338910'),  -- 요청당 새 글 8
  ('appstore', 'ie:710446064', 'payments_billing_accounting:ie|Zoho Books', 'us:710446064'),  -- 요청당 새 글 7
  ('appstore', 'in:1297230801', 'booking_scheduling_forms:in|Fresha', 'hk:1297230801'),  -- 요청당 새 글 7
  ('appstore', 'in:804728901', 'marketing_automation:in|Zoho Campaigns', 'kr:804728901'),  -- 요청당 새 글 7
  ('appstore', 'sg:1179146771', 'booking_scheduling_forms:sg|Acuity Scheduling', 'us:1179146771'),  -- 요청당 새 글 7
  ('appstore', 'sg:1391524277', 'booking_scheduling_forms:sg|Jotform', 'kr:1391524277'),  -- 요청당 새 글 7
  ('appstore', 'sg:383126470', '4:sg|wheniwork', 'us:383126470'),  -- 요청당 새 글 7
  ('appstore', 'za:1082058386', 'marketing_automation:za|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 7
  ('appstore', 'za:1460129210', 'marketing_automation:za|ManyChat', 'tw:1460129210'),  -- 요청당 새 글 7
  ('appstore', 'za:383126470', '4:za|wheniwork', 'us:383126470'),  -- 요청당 새 글 7
  ('appstore', 'au:579198489', 'booking_scheduling_forms:au|Schedulista Appointments', 'kr:579198489'),  -- 요청당 새 글 6
  ('appstore', 'in:1590349103', 'payments_billing_accounting:in|Freebie Invoice Maker', 'kr:1590349103'),  -- 요청당 새 글 6
  ('appstore', 'nz:584606479', 'payments_billing_accounting:nz|quickbooks', 'jp:584606479'),  -- 요청당 새 글 6
  ('appstore', 'ie:1023050786', 'booking_scheduling_forms:ie|Square Appointments: Scheduler', 'kr:1023050786'),  -- 요청당 새 글 5
  ('appstore', 'ie:1082058386', 'marketing_automation:ie|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 5
  ('appstore', 'nz:1082058386', 'marketing_automation:nz|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 5
  ('appstore', 'nz:1251406049', 'marketing_automation:nz|Apphi: Social Media Scheduler', 'kr:1251406049'),  -- 요청당 새 글 5
  ('appstore', 'sg:1297230801', 'booking_scheduling_forms:sg|Fresha', 'hk:1297230801'),  -- 요청당 새 글 5
  ('appstore', 'us:1388891287', 'booking_scheduling_forms:us|tabling', 'jp:1388891287')  -- 요청당 새 글 5
;

UPDATE _wt_new n SET project_id = (
  SELECT k.project_id FROM public.review_targets k WHERE k.source_key = n.source_key AND k.product_ref = n.anchor_ref);

CREATE TEMP TABLE _wt_before ON COMMIT DROP AS
SELECT source_key, count(*)::int AS n FROM public.review_targets WHERE status = 'active' GROUP BY 1;

DO $$
DECLARE off_sources text; running_at text; orphan text;
BEGIN
  SELECT string_agg(k, ',') INTO off_sources FROM (SELECT DISTINCT source_key AS k FROM _wt_new) v
   WHERE NOT EXISTS (SELECT 1 FROM public.review_sources s WHERE s.key = v.k AND s.enabled);
  IF off_sources IS NOT NULL THEN RAISE EXCEPTION '소스가 꺼져 있거나 없다: %', off_sources; END IF;
  SELECT string_agg(source_key || '@' || started_at::text, ', ') INTO running_at
    FROM public.review_collection_runs WHERE source_key IN (SELECT source_key FROM _wt_new) AND status = 'running';
  IF running_at IS NOT NULL THEN RAISE EXCEPTION '수집 실행 중(%) — 슬롯 사이에 다시 실행하라', running_at; END IF;
  SELECT string_agg(source_key || ':' || anchor_ref, ', ') INTO orphan FROM _wt_new WHERE project_id IS NULL;
  IF orphan IS NOT NULL THEN RAISE EXCEPTION '앵커 타깃 없음: %', orphan; END IF;
END $$;

CREATE TEMP TABLE _wt_ins (id uuid, source_key text) ON COMMIT DROP;
WITH ins AS (
  INSERT INTO public.review_targets (project_id, source_key, product_ref, label, status, cursor, last_run_at)
  SELECT n.project_id, n.source_key, n.product_ref, n.label, 'active', NULL, NULL
    FROM _wt_new n
   WHERE NOT EXISTS (SELECT 1 FROM public.review_targets t WHERE t.source_key = n.source_key AND t.product_ref = n.product_ref)
  ON CONFLICT (project_id, source_key, product_ref) DO NOTHING
  RETURNING id, source_key
)
INSERT INTO _wt_ins SELECT id, source_key FROM ins;

DO $$
DECLARE ins int; gp_before int; gp_after int; as_ins int; as_active int; total_active int;
BEGIN
  SELECT count(*) INTO ins FROM _wt_ins;
  IF ins > 76 THEN RAISE EXCEPTION '삽입 %행 > 후보 76행', ins; END IF;
  SELECT coalesce((SELECT n FROM _wt_before WHERE source_key = 'googleplay'), 0) INTO gp_before;
  SELECT count(*) INTO gp_after FROM public.review_targets WHERE source_key = 'googleplay' AND status = 'active';
  IF gp_after > gp_before AND gp_after > 80 THEN
    RAISE EXCEPTION '구글 플레이 활성 % → % (동결선 80 초과) — 1:1 맞바꾸기 또는 사람 판단', gp_before, gp_after;
  END IF;
  SELECT count(*) INTO as_ins FROM _wt_ins WHERE source_key = 'appstore';
  SELECT count(*) INTO as_active FROM public.review_targets WHERE source_key = 'appstore' AND status = 'active';
  SELECT count(*) INTO total_active FROM public.review_targets t JOIN public.review_sources s ON s.key = t.source_key AND s.enabled
   WHERE t.status = 'active';
  IF as_ins > 0 AND as_active > 0.3 * total_active THEN
    RAISE EXCEPTION '앱스토어 활성 %/% > 0.3', as_active, total_active;
  END IF;
  RAISE NOTICE 'window targets: 삽입 %행(후보 76) · googleplay 활성 % → % · appstore 활성 %/%', ins, gp_before, gp_after, as_active, total_active;
END $$;

COMMIT;

-- 확인: SELECT source_key, product_ref, label, status, last_run_at FROM public.review_targets
--   WHERE (source_key, product_ref) IN (('appstore', 'au:1023050786'), ('appstore', 'au:1053148887'), ('appstore', 'au:345338910'), ('appstore', 'au:441880705'), ('appstore', 'au:584606479'), ('appstore', 'au:686449807'), ('appstore', 'au:694831622'), ('appstore', 'ca:1023050786'), ('appstore', 'ca:1053148887'), ('appstore', 'ca:1251406049'), ('appstore', 'ca:584606479'), ('appstore', 'ca:694831622'), ('appstore', 'ca:871544379'), ('appstore', 'ca:881629660'), ('appstore', 'ca:978516833'), ('appstore', 'gb:1053148887'), ('appstore', 'gb:1251406049'), ('appstore', 'gb:345338910'), ('appstore', 'gb:441880705'), ('appstore', 'gb:584606479'), ('appstore', 'gb:694831622'), ('appstore', 'ie:686449807'), ('appstore', 'in:345338910'), ('appstore', 'in:694831622'), ('appstore', 'nz:441880705'), ('appstore', 'nz:694831622'), ('appstore', 'za:584606479'), ('appstore', 'za:686449807'), ('appstore', 'za:694831622'), ('appstore', 'gb:1023050786'), ('appstore', 'ca:345338910'), ('appstore', 'ie:694831622'), ('appstore', 'sg:584606479'), ('appstore', 'sg:694831622'), ('appstore', 'au:1251406049'), ('appstore', 'za:471713959'), ('appstore', 'gb:871544379'), ('appstore', 'za:1590349103'), ('appstore', 'ca:441880705'), ('appstore', 'ca:1104772757'), ('appstore', 'gb:418917158'), ('appstore', 'za:345338910'), ('appstore', 'ca:579198489'), ('appstore', 'gb:1526599295'), ('appstore', 'ie:584606479'), ('appstore', 'au:418917158'), ('appstore', 'gb:6447046075'), ('appstore', 'za:441880705'), ('appstore', 'ca:6447046075'), ('appstore', 'gb:579198489'), ('appstore', 'au:871544379'), ('appstore', 'sg:441880705'), ('appstore', 'ca:418917158'), ('appstore', 'ca:1526599295'), ('appstore', 'ie:441880705'), ('appstore', 'au:6447046075'), ('appstore', 'nz:345338910'), ('appstore', 'ie:345338910'), ('appstore', 'ie:710446064'), ('appstore', 'in:1297230801'), ('appstore', 'in:804728901'), ('appstore', 'sg:1179146771'), ('appstore', 'sg:1391524277'), ('appstore', 'sg:383126470'), ('appstore', 'za:1082058386'), ('appstore', 'za:1460129210'), ('appstore', 'za:383126470'), ('appstore', 'au:579198489'), ('appstore', 'in:1590349103'), ('appstore', 'nz:584606479'), ('appstore', 'ie:1023050786'), ('appstore', 'ie:1082058386'), ('appstore', 'nz:1082058386'), ('appstore', 'nz:1251406049'), ('appstore', 'sg:1297230801'), ('appstore', 'us:1388891287'));   -- 기대 76행 active
