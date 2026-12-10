-- ============================================================
-- 20261210T103356_window_targets_20261210
--
-- ⛔ 미적용 초안 — scripts/window-migration-draft.mjs 가 reports/2026-12-10/window-probe.json 의 채택 창문으로 만들었다.
--    적용은 오케스트레이터(대화형·역할 세션) 판단(CLAUDE.md §10.2). 서브에이전트·무인 루프는 적용하지 않는다.
--
-- 무엇을: review_targets 43행 INSERT(같은 앱의 다른 국가 스토어 창문). UPDATE·DELETE·DDL 0.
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
-- 롤백: window-discovery-rollback-20261210T103356.sql
--
-- 적용 전 드라이런(읽기만):
--   SELECT v.s, v.a, count(t.id) FROM (VALUES ('appstore', 'us:1606911248'), ('appstore', 'kr:679572722'), ('appstore', 'kr:1014568284'), ('appstore', 'kr:1229700586'), ('appstore', 'kr:1593515263'), ('appstore', 'us:1606911248'), ('appstore', 'kr:389801252'), ('appstore', 'us:544007664'), ('appstore', 'kr:577586159'), ('appstore', 'kr:679572722'), ('appstore', 'kr:1014568284'), ('appstore', 'kr:1593515263'), ('appstore', 'us:544007664'), ('appstore', 'kr:577586159'), ('appstore', 'us:814048454'), ('appstore', 'kr:389801252'), ('appstore', 'us:544007664'), ('appstore', 'kr:577586159'), ('appstore', 'kr:389801252'), ('appstore', 'kr:577586159'), ('appstore', 'kr:389801252'), ('appstore', 'kr:577586159'), ('appstore', 'kr:1014568284'), ('appstore', 'us:544007664'), ('appstore', 'kr:679572722'), ('appstore', 'kr:679572722'), ('appstore', 'kr:1014568284'), ('appstore', 'kr:1593515263'), ('appstore', 'kr:1229700586'), ('appstore', 'kr:1014568284'), ('appstore', 'kr:1593515263'), ('appstore', 'us:814048454'), ('appstore', 'kr:1564302502'), ('appstore', 'kr:1564302502'), ('appstore', 'kr:679572722'), ('appstore', 'us:1606911248'), ('appstore', 'kr:1564302502'), ('appstore', 'kr:1593515263'), ('appstore', 'kr:961171461'), ('appstore', 'kr:414313281'), ('appstore', 'kr:1593515263'), ('appstore', 'us:6757157271'), ('appstore', 'us:1506603805')) v(s, a)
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
  ('appstore', 'au:1606911248', 'payments_billing_accounting:au|Invoice Maker - Invoice Fly', 'us:1606911248'),  -- 요청당 새 글 50
  ('appstore', 'au:679572722', 'payments_billing_accounting:au|Tiny Invoice - Invoice Maker', 'kr:679572722'),  -- 요청당 새 글 50
  ('appstore', 'ca:1014568284', 'marketing_automation:ca|Planoly: Social Media Planner', 'kr:1014568284'),  -- 요청당 새 글 50
  ('appstore', 'ca:1229700586', 'marketing_automation:ca|CinchShare', 'kr:1229700586'),  -- 요청당 새 글 50
  ('appstore', 'ca:1593515263', 'marketing_automation:ca|Linktree', 'kr:1593515263'),  -- 요청당 새 글 50
  ('appstore', 'ca:1606911248', 'payments_billing_accounting:ca|Invoice Maker - Invoice Fly', 'us:1606911248'),  -- 요청당 새 글 50
  ('appstore', 'ca:389801252', 'marketing_automation:ca|Instagram', 'kr:389801252'),  -- 요청당 새 글 50
  ('appstore', 'ca:544007664', 'marketing_automation:ca|YouTube', 'us:544007664'),  -- 요청당 새 글 50
  ('appstore', 'ca:577586159', 'marketing_automation:ca|Yahoo Mail: Your Email & Inbox', 'kr:577586159'),  -- 요청당 새 글 50
  ('appstore', 'ca:679572722', 'payments_billing_accounting:ca|Tiny Invoice - Invoice Maker', 'kr:679572722'),  -- 요청당 새 글 50
  ('appstore', 'gb:1014568284', 'marketing_automation:gb|Planoly: Social Media Planner', 'kr:1014568284'),  -- 요청당 새 글 50
  ('appstore', 'gb:1593515263', 'marketing_automation:gb|Linktree', 'kr:1593515263'),  -- 요청당 새 글 50
  ('appstore', 'gb:544007664', 'marketing_automation:gb|YouTube', 'us:544007664'),  -- 요청당 새 글 50
  ('appstore', 'gb:577586159', 'marketing_automation:gb|Yahoo Mail: Your Email & Inbox', 'kr:577586159'),  -- 요청당 새 글 50
  ('appstore', 'gb:814048454', 'payments_billing_accounting:gb|Accounting・Bookkeeping Taxnote', 'us:814048454'),  -- 요청당 새 글 50
  ('appstore', 'ie:389801252', 'marketing_automation:ie|Instagram', 'kr:389801252'),  -- 요청당 새 글 50
  ('appstore', 'ie:544007664', 'marketing_automation:ie|YouTube', 'us:544007664'),  -- 요청당 새 글 50
  ('appstore', 'ie:577586159', 'marketing_automation:ie|Yahoo Mail: Your Email & Inbox', 'kr:577586159'),  -- 요청당 새 글 50
  ('appstore', 'in:389801252', 'marketing_automation:in|Instagram', 'kr:389801252'),  -- 요청당 새 글 50
  ('appstore', 'nz:577586159', 'marketing_automation:nz|Yahoo Mail: Your Email & Inbox', 'kr:577586159'),  -- 요청당 새 글 50
  ('appstore', 'sg:389801252', 'marketing_automation:sg|Instagram', 'kr:389801252'),  -- 요청당 새 글 50
  ('appstore', 'sg:577586159', 'marketing_automation:sg|Yahoo Mail: Your Email & Inbox', 'kr:577586159'),  -- 요청당 새 글 50
  ('appstore', 'za:1014568284', 'marketing_automation:za|Planoly: Social Media Planner', 'kr:1014568284'),  -- 요청당 새 글 50
  ('appstore', 'za:544007664', 'marketing_automation:za|YouTube', 'us:544007664'),  -- 요청당 새 글 50
  ('appstore', 'za:679572722', 'payments_billing_accounting:za|Tiny Invoice - Invoice Maker', 'kr:679572722'),  -- 요청당 새 글 50
  ('appstore', 'in:679572722', 'payments_billing_accounting:in|Tiny Invoice - Invoice Maker', 'kr:679572722'),  -- 요청당 새 글 44
  ('appstore', 'nz:1014568284', 'marketing_automation:nz|Planoly: Social Media Planner', 'kr:1014568284'),  -- 요청당 새 글 44
  ('appstore', 'au:1593515263', 'marketing_automation:au|Linktree', 'kr:1593515263'),  -- 요청당 새 글 39
  ('appstore', 'au:1229700586', 'marketing_automation:au|CinchShare', 'kr:1229700586'),  -- 요청당 새 글 30
  ('appstore', 'ie:1014568284', 'marketing_automation:ie|Planoly: Social Media Planner', 'kr:1014568284'),  -- 요청당 새 글 29
  ('appstore', 'in:1593515263', 'marketing_automation:in|Linktree', 'kr:1593515263'),  -- 요청당 새 글 27
  ('appstore', 'au:814048454', 'payments_billing_accounting:au|Accounting・Bookkeeping Taxnote', 'us:814048454'),  -- 요청당 새 글 25
  ('appstore', 'ca:1564302502', 'sales_crm:ca|Lead Connector', 'kr:1564302502'),  -- 요청당 새 글 19
  ('appstore', 'gb:1564302502', 'sales_crm:gb|Lead Connector', 'kr:1564302502'),  -- 요청당 새 글 15
  ('appstore', 'ie:679572722', 'payments_billing_accounting:ie|Tiny Invoice - Invoice Maker', 'kr:679572722'),  -- 요청당 새 글 14
  ('appstore', 'ie:1606911248', 'payments_billing_accounting:ie|Invoice Maker - Invoice Fly', 'us:1606911248'),  -- 요청당 새 글 12
  ('appstore', 'au:1564302502', 'sales_crm:au|Lead Connector', 'kr:1564302502'),  -- 요청당 새 글 8
  ('appstore', 'za:1593515263', 'marketing_automation:za|Linktree', 'kr:1593515263'),  -- 요청당 새 글 8
  ('appstore', 'ca:961171461', 'booking_scheduling_forms:ca|Visibook Appointment Scheduler', 'kr:961171461'),  -- 요청당 새 글 6
  ('appstore', 'gb:414313281', 'booking_scheduling_forms:gb|StyleSeat: Appointment Booking', 'kr:414313281'),  -- 요청당 새 글 5
  ('appstore', 'ie:1593515263', 'marketing_automation:ie|Linktree', 'kr:1593515263'),  -- 요청당 새 글 5
  ('appstore', 'in:6757157271', 'booking_scheduling_forms:in|Cal.com', 'us:6757157271'),  -- 요청당 새 글 5
  ('appstore', 'sg:1506603805', 'marketing_automation:sg|HEY Email', 'us:1506603805')  -- 요청당 새 글 5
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
  IF ins > 43 THEN RAISE EXCEPTION '삽입 %행 > 후보 43행', ins; END IF;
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
  RAISE NOTICE 'window targets: 삽입 %행(후보 43) · googleplay 활성 % → % · appstore 활성 %/%', ins, gp_before, gp_after, as_active, total_active;
END $$;

COMMIT;

-- 확인: SELECT source_key, product_ref, label, status, last_run_at FROM public.review_targets
--   WHERE (source_key, product_ref) IN (('appstore', 'au:1606911248'), ('appstore', 'au:679572722'), ('appstore', 'ca:1014568284'), ('appstore', 'ca:1229700586'), ('appstore', 'ca:1593515263'), ('appstore', 'ca:1606911248'), ('appstore', 'ca:389801252'), ('appstore', 'ca:544007664'), ('appstore', 'ca:577586159'), ('appstore', 'ca:679572722'), ('appstore', 'gb:1014568284'), ('appstore', 'gb:1593515263'), ('appstore', 'gb:544007664'), ('appstore', 'gb:577586159'), ('appstore', 'gb:814048454'), ('appstore', 'ie:389801252'), ('appstore', 'ie:544007664'), ('appstore', 'ie:577586159'), ('appstore', 'in:389801252'), ('appstore', 'nz:577586159'), ('appstore', 'sg:389801252'), ('appstore', 'sg:577586159'), ('appstore', 'za:1014568284'), ('appstore', 'za:544007664'), ('appstore', 'za:679572722'), ('appstore', 'in:679572722'), ('appstore', 'nz:1014568284'), ('appstore', 'au:1593515263'), ('appstore', 'au:1229700586'), ('appstore', 'ie:1014568284'), ('appstore', 'in:1593515263'), ('appstore', 'au:814048454'), ('appstore', 'ca:1564302502'), ('appstore', 'gb:1564302502'), ('appstore', 'ie:679572722'), ('appstore', 'ie:1606911248'), ('appstore', 'au:1564302502'), ('appstore', 'za:1593515263'), ('appstore', 'ca:961171461'), ('appstore', 'gb:414313281'), ('appstore', 'ie:1593515263'), ('appstore', 'in:6757157271'), ('appstore', 'sg:1506603805'));   -- 기대 43행 active
