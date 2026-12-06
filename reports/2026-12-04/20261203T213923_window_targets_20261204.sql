-- ============================================================
-- 20261203T213923_window_targets_20261204
--
-- ⛔ 미적용 초안 — scripts/window-migration-draft.mjs 가 reports/2026-12-04/window-probe.json 의 채택 창문으로 만들었다.
--    적용은 오케스트레이터(대화형·역할 세션) 판단(CLAUDE.md §10.2). 서브에이전트·무인 루프는 적용하지 않는다.
--
-- 무엇을: review_targets 74행 INSERT(같은 앱의 다른 국가 스토어 창문). UPDATE·DELETE·DDL 0.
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
-- 롤백: window-discovery-rollback-20261203T213923.sql
--
-- 적용 전 드라이런(읽기만):
--   SELECT v.s, v.a, count(t.id) FROM (VALUES ('appstore', 'us:1068911190'), ('appstore', 'us:1179146771'), ('appstore', 'hk:1297230801'), ('appstore', 'kr:1391524277'), ('appstore', 'kr:1405254630'), ('appstore', 'us:383126470'), ('appstore', 'us:460712294'), ('appstore', 'us:514643583'), ('appstore', 'jp:1052884030'), ('appstore', 'us:1082058386'), ('appstore', 'us:1179146771'), ('appstore', 'hk:1297230801'), ('appstore', 'kr:1391524277'), ('appstore', 'kr:1405254630'), ('appstore', 'us:383126470'), ('appstore', 'us:460712294'), ('appstore', 'us:514643583'), ('appstore', 'us:710446064'), ('appstore', 'us:725335996'), ('appstore', 'jp:1052884030'), ('appstore', 'us:1068911190'), ('appstore', 'us:1082058386'), ('appstore', 'us:1179146771'), ('appstore', 'hk:1297230801'), ('appstore', 'kr:1391524277'), ('appstore', 'kr:1405254630'), ('appstore', 'us:383126470'), ('appstore', 'us:460712294'), ('appstore', 'us:514643583'), ('appstore', 'us:710446064'), ('appstore', 'us:725335996'), ('appstore', 'us:514643583'), ('appstore', 'us:514643583'), ('appstore', 'us:710446064'), ('appstore', 'hk:1297230801'), ('appstore', 'us:514643583'), ('appstore', 'us:514643583'), ('appstore', 'hk:1297230801'), ('appstore', 'us:514643583'), ('appstore', 'us:710446064'), ('appstore', 'tw:1460129210'), ('appstore', 'us:710446064'), ('appstore', 'us:1082058386'), ('appstore', 'jp:1052884030'), ('appstore', 'kr:1391524277'), ('appstore', 'kr:1391524277'), ('appstore', 'us:1068911190'), ('appstore', 'us:460712294'), ('appstore', 'us:1068911190'), ('appstore', 'tw:1460129210'), ('appstore', 'us:460712294'), ('appstore', 'us:1082058386'), ('appstore', 'us:383126470'), ('appstore', 'tw:1460129210'), ('appstore', 'us:1082058386'), ('appstore', 'jp:1052884030'), ('appstore', 'us:725335996'), ('appstore', 'hk:1297230801'), ('appstore', 'tw:1460129210'), ('appstore', 'us:460712294'), ('appstore', 'us:460712294'), ('appstore', 'kr:1391524277'), ('appstore', 'us:383126470'), ('appstore', 'kr:1391524277'), ('appstore', 'kr:1584600717'), ('appstore', 'us:1179146771'), ('appstore', 'us:997282718'), ('appstore', 'us:1068911190'), ('appstore', 'us:1068911190'), ('appstore', 'us:1068911190'), ('appstore', 'us:710446064'), ('appstore', 'us:710446064'), ('appstore', 'us:997282718'), ('appstore', 'us:1179146771')) v(s, a)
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
  ('appstore', 'au:1068911190', 'booking_scheduling_forms:au|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 50
  ('appstore', 'au:1179146771', 'booking_scheduling_forms:au|Acuity Scheduling', 'us:1179146771'),  -- 요청당 새 글 50
  ('appstore', 'au:1297230801', 'booking_scheduling_forms:au|Fresha', 'hk:1297230801'),  -- 요청당 새 글 50
  ('appstore', 'au:1391524277', 'booking_scheduling_forms:au|Jotform', 'kr:1391524277'),  -- 요청당 새 글 50
  ('appstore', 'au:1405254630', 'payments_billing_accounting:au|Square Invoices: Invoice Maker', 'kr:1405254630'),  -- 요청당 새 글 50
  ('appstore', 'au:383126470', '4:au|wheniwork', 'us:383126470'),  -- 요청당 새 글 50
  ('appstore', 'au:460712294', 'booking_scheduling_forms:au|Doodle', 'us:460712294'),  -- 요청당 새 글 50
  ('appstore', 'au:514643583', 'marketing_automation:au|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'ca:1052884030', 'payments_billing_accounting:ca|FreshBooks', 'jp:1052884030'),  -- 요청당 새 글 50
  ('appstore', 'ca:1082058386', 'marketing_automation:ca|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 50
  ('appstore', 'ca:1179146771', 'booking_scheduling_forms:ca|Acuity Scheduling', 'us:1179146771'),  -- 요청당 새 글 50
  ('appstore', 'ca:1297230801', 'booking_scheduling_forms:ca|Fresha', 'hk:1297230801'),  -- 요청당 새 글 50
  ('appstore', 'ca:1391524277', 'booking_scheduling_forms:ca|Jotform', 'kr:1391524277'),  -- 요청당 새 글 50
  ('appstore', 'ca:1405254630', 'payments_billing_accounting:ca|Square Invoices: Invoice Maker', 'kr:1405254630'),  -- 요청당 새 글 50
  ('appstore', 'ca:383126470', '4:ca|wheniwork', 'us:383126470'),  -- 요청당 새 글 50
  ('appstore', 'ca:460712294', 'booking_scheduling_forms:ca|Doodle', 'us:460712294'),  -- 요청당 새 글 50
  ('appstore', 'ca:514643583', 'marketing_automation:ca|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'ca:710446064', 'payments_billing_accounting:ca|Zoho Books', 'us:710446064'),  -- 요청당 새 글 50
  ('appstore', 'ca:725335996', 'booking_scheduling_forms:ca|Booksy Biz: For Businesses', 'us:725335996'),  -- 요청당 새 글 50
  ('appstore', 'gb:1052884030', 'payments_billing_accounting:gb|FreshBooks', 'jp:1052884030'),  -- 요청당 새 글 50
  ('appstore', 'gb:1068911190', 'booking_scheduling_forms:gb|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 50
  ('appstore', 'gb:1082058386', 'marketing_automation:gb|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 50
  ('appstore', 'gb:1179146771', 'booking_scheduling_forms:gb|Acuity Scheduling', 'us:1179146771'),  -- 요청당 새 글 50
  ('appstore', 'gb:1297230801', 'booking_scheduling_forms:gb|Fresha', 'hk:1297230801'),  -- 요청당 새 글 50
  ('appstore', 'gb:1391524277', 'booking_scheduling_forms:gb|Jotform', 'kr:1391524277'),  -- 요청당 새 글 50
  ('appstore', 'gb:1405254630', 'payments_billing_accounting:gb|Square Invoices: Invoice Maker', 'kr:1405254630'),  -- 요청당 새 글 50
  ('appstore', 'gb:383126470', '4:gb|wheniwork', 'us:383126470'),  -- 요청당 새 글 50
  ('appstore', 'gb:460712294', 'booking_scheduling_forms:gb|Doodle', 'us:460712294'),  -- 요청당 새 글 50
  ('appstore', 'gb:514643583', 'marketing_automation:gb|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'gb:710446064', 'payments_billing_accounting:gb|Zoho Books', 'us:710446064'),  -- 요청당 새 글 50
  ('appstore', 'gb:725335996', 'booking_scheduling_forms:gb|Booksy Biz: For Businesses', 'us:725335996'),  -- 요청당 새 글 50
  ('appstore', 'ie:514643583', 'marketing_automation:ie|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'in:514643583', 'marketing_automation:in|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'in:710446064', 'payments_billing_accounting:in|Zoho Books', 'us:710446064'),  -- 요청당 새 글 50
  ('appstore', 'nz:1297230801', 'booking_scheduling_forms:nz|Fresha', 'hk:1297230801'),  -- 요청당 새 글 50
  ('appstore', 'nz:514643583', 'marketing_automation:nz|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'sg:514643583', 'marketing_automation:sg|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'za:1297230801', 'booking_scheduling_forms:za|Fresha', 'hk:1297230801'),  -- 요청당 새 글 50
  ('appstore', 'za:514643583', 'marketing_automation:za|Meta Business Suite', 'us:514643583'),  -- 요청당 새 글 50
  ('appstore', 'za:710446064', 'payments_billing_accounting:za|Zoho Books', 'us:710446064'),  -- 요청당 새 글 50
  ('appstore', 'in:1460129210', 'marketing_automation:in|ManyChat', 'tw:1460129210'),  -- 요청당 새 글 49
  ('appstore', 'au:710446064', 'payments_billing_accounting:au|Zoho Books', 'us:710446064'),  -- 요청당 새 글 43
  ('appstore', 'au:1082058386', 'marketing_automation:au|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 39
  ('appstore', 'au:1052884030', 'payments_billing_accounting:au|FreshBooks', 'jp:1052884030'),  -- 요청당 새 글 38
  ('appstore', 'in:1391524277', 'booking_scheduling_forms:in|Jotform', 'kr:1391524277'),  -- 요청당 새 글 36
  ('appstore', 'za:1391524277', 'booking_scheduling_forms:za|Jotform', 'kr:1391524277'),  -- 요청당 새 글 36
  ('appstore', 'za:1068911190', 'booking_scheduling_forms:za|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 35
  ('appstore', 'nz:460712294', 'booking_scheduling_forms:nz|Doodle', 'us:460712294'),  -- 요청당 새 글 34
  ('appstore', 'ca:1068911190', 'booking_scheduling_forms:ca|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 33
  ('appstore', 'gb:1460129210', 'marketing_automation:gb|ManyChat', 'tw:1460129210'),  -- 요청당 새 글 33
  ('appstore', 'ie:460712294', 'booking_scheduling_forms:ie|Doodle', 'us:460712294'),  -- 요청당 새 글 30
  ('appstore', 'in:1082058386', 'marketing_automation:in|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 30
  ('appstore', 'nz:383126470', '4:nz|wheniwork', 'us:383126470'),  -- 요청당 새 글 26
  ('appstore', 'ca:1460129210', 'marketing_automation:ca|ManyChat', 'tw:1460129210'),  -- 요청당 새 글 23
  ('appstore', 'sg:1082058386', 'marketing_automation:sg|Polymail: Email Inbox', 'us:1082058386'),  -- 요청당 새 글 23
  ('appstore', 'za:1052884030', 'payments_billing_accounting:za|FreshBooks', 'jp:1052884030'),  -- 요청당 새 글 22
  ('appstore', 'au:725335996', 'booking_scheduling_forms:au|Booksy Biz: For Businesses', 'us:725335996'),  -- 요청당 새 글 20
  ('appstore', 'ie:1297230801', 'booking_scheduling_forms:ie|Fresha', 'hk:1297230801'),  -- 요청당 새 글 20
  ('appstore', 'au:1460129210', 'marketing_automation:au|ManyChat', 'tw:1460129210'),  -- 요청당 새 글 19
  ('appstore', 'in:460712294', 'booking_scheduling_forms:in|Doodle', 'us:460712294'),  -- 요청당 새 글 19
  ('appstore', 'sg:460712294', 'booking_scheduling_forms:sg|Doodle', 'us:460712294'),  -- 요청당 새 글 17
  ('appstore', 'ie:1391524277', 'booking_scheduling_forms:ie|Jotform', 'kr:1391524277'),  -- 요청당 새 글 16
  ('appstore', 'ie:383126470', '4:ie|wheniwork', 'us:383126470'),  -- 요청당 새 글 14
  ('appstore', 'nz:1391524277', 'booking_scheduling_forms:nz|Jotform', 'kr:1391524277'),  -- 요청당 새 글 14
  ('appstore', 'us:1584600717', 'payments_billing_accounting:us|samjeomsam', 'kr:1584600717'),  -- 요청당 새 글 13
  ('appstore', 'nz:1179146771', 'booking_scheduling_forms:nz|Acuity Scheduling', 'us:1179146771'),  -- 요청당 새 글 12
  ('appstore', 'ca:997282718', 'booking_scheduling_forms:ca|DIKIDI Appointments Scheduling', 'us:997282718'),  -- 요청당 새 글 10
  ('appstore', 'ie:1068911190', 'booking_scheduling_forms:ie|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 10
  ('appstore', 'nz:1068911190', 'booking_scheduling_forms:nz|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 10
  ('appstore', 'in:1068911190', 'booking_scheduling_forms:in|Goldie: Appointment Scheduler', 'us:1068911190'),  -- 요청당 새 글 8
  ('appstore', 'nz:710446064', 'payments_billing_accounting:nz|Zoho Books', 'us:710446064'),  -- 요청당 새 글 8
  ('appstore', 'sg:710446064', 'payments_billing_accounting:sg|Zoho Books', 'us:710446064'),  -- 요청당 새 글 8
  ('appstore', 'au:997282718', 'booking_scheduling_forms:au|DIKIDI Appointments Scheduling', 'us:997282718'),  -- 요청당 새 글 7
  ('appstore', 'ie:1179146771', 'booking_scheduling_forms:ie|Acuity Scheduling', 'us:1179146771')  -- 요청당 새 글 7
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
  IF ins > 74 THEN RAISE EXCEPTION '삽입 %행 > 후보 74행', ins; END IF;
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
  RAISE NOTICE 'window targets: 삽입 %행(후보 74) · googleplay 활성 % → % · appstore 활성 %/%', ins, gp_before, gp_after, as_active, total_active;
END $$;

COMMIT;

-- 확인: SELECT source_key, product_ref, label, status, last_run_at FROM public.review_targets
--   WHERE (source_key, product_ref) IN (('appstore', 'au:1068911190'), ('appstore', 'au:1179146771'), ('appstore', 'au:1297230801'), ('appstore', 'au:1391524277'), ('appstore', 'au:1405254630'), ('appstore', 'au:383126470'), ('appstore', 'au:460712294'), ('appstore', 'au:514643583'), ('appstore', 'ca:1052884030'), ('appstore', 'ca:1082058386'), ('appstore', 'ca:1179146771'), ('appstore', 'ca:1297230801'), ('appstore', 'ca:1391524277'), ('appstore', 'ca:1405254630'), ('appstore', 'ca:383126470'), ('appstore', 'ca:460712294'), ('appstore', 'ca:514643583'), ('appstore', 'ca:710446064'), ('appstore', 'ca:725335996'), ('appstore', 'gb:1052884030'), ('appstore', 'gb:1068911190'), ('appstore', 'gb:1082058386'), ('appstore', 'gb:1179146771'), ('appstore', 'gb:1297230801'), ('appstore', 'gb:1391524277'), ('appstore', 'gb:1405254630'), ('appstore', 'gb:383126470'), ('appstore', 'gb:460712294'), ('appstore', 'gb:514643583'), ('appstore', 'gb:710446064'), ('appstore', 'gb:725335996'), ('appstore', 'ie:514643583'), ('appstore', 'in:514643583'), ('appstore', 'in:710446064'), ('appstore', 'nz:1297230801'), ('appstore', 'nz:514643583'), ('appstore', 'sg:514643583'), ('appstore', 'za:1297230801'), ('appstore', 'za:514643583'), ('appstore', 'za:710446064'), ('appstore', 'in:1460129210'), ('appstore', 'au:710446064'), ('appstore', 'au:1082058386'), ('appstore', 'au:1052884030'), ('appstore', 'in:1391524277'), ('appstore', 'za:1391524277'), ('appstore', 'za:1068911190'), ('appstore', 'nz:460712294'), ('appstore', 'ca:1068911190'), ('appstore', 'gb:1460129210'), ('appstore', 'ie:460712294'), ('appstore', 'in:1082058386'), ('appstore', 'nz:383126470'), ('appstore', 'ca:1460129210'), ('appstore', 'sg:1082058386'), ('appstore', 'za:1052884030'), ('appstore', 'au:725335996'), ('appstore', 'ie:1297230801'), ('appstore', 'au:1460129210'), ('appstore', 'in:460712294'), ('appstore', 'sg:460712294'), ('appstore', 'ie:1391524277'), ('appstore', 'ie:383126470'), ('appstore', 'nz:1391524277'), ('appstore', 'us:1584600717'), ('appstore', 'nz:1179146771'), ('appstore', 'ca:997282718'), ('appstore', 'ie:1068911190'), ('appstore', 'nz:1068911190'), ('appstore', 'in:1068911190'), ('appstore', 'nz:710446064'), ('appstore', 'sg:710446064'), ('appstore', 'au:997282718'), ('appstore', 'ie:1179146771'));   -- 기대 74행 active
