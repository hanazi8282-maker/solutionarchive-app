-- ============================================================
-- 20261209T065303_window_targets_20261209 — ROLLBACK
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
  ('appstore', 'ca:375380948', 'booking_scheduling_forms:ca|Apple Store'),
  ('appstore', 'ca:413017364', 'payments_billing_accounting:ca|Zoho Invoice'),
  ('appstore', 'in:413017364', 'payments_billing_accounting:in|Zoho Invoice'),
  ('appstore', 'in:922793622', 'marketing_automation:in|Email - Edison Mail'),
  ('appstore', 'nz:375380948', 'booking_scheduling_forms:nz|Apple Store'),
  ('appstore', 'gb:1571680865', 'marketing_automation:gb|Publer: Social Media Tools'),
  ('appstore', 'za:6476366932', 'booking_scheduling_forms:za|Forms for Google Forms ․'),
  ('appstore', 'sg:413017364', 'payments_billing_accounting:sg|Zoho Invoice'),
  ('appstore', 'ie:1063729305', 'marketing_automation:ie| Calendar'),
  ('appstore', 'sg:1063729305', 'marketing_automation:sg| Calendar'),
  ('appstore', 'in:6476366932', 'booking_scheduling_forms:in|Forms for Google Forms ․'),
  ('appstore', 'za:460712294', 'booking_scheduling_forms:za|Doodle');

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
