# CMO 데일리 다이제스트 2026-12-07

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. 발행됐는데 연결 안 된 Threads 게시물 0건

## 스코어보드

- 조사(new_drafts): 1건
- 적립(committed): 1건
- 초안(drafted): 0건
- 스테이징(staged): 0건
- 막힘(blocked): 0단계
- 실패(failed): 0단계

## 병목 진단

- 커버리지 갭 없음 — 병목 전부 서로 다른 케이스 2곳 이상이다.
- 매칭 가능 병목 7 / 7
- 막히거나 실패한 단계 없음.

## 독자 피드백 (최근 24시간)

- 피드백 없음 (조회는 정상 — 최근 24시간 표 0건).

## 개선 방안

# 성과 해설 — 2026-12-07 (sa-cmo-analyst)

**결론: 지금은 규칙을 평가할 단계가 아니라 표본을 쌓는 단계다.** 채점 가능한 예측은 0건이다. 먼저 `LOG-20260907-01` 의 발행 글 연결을 복구해야 한다.

## 채점 (예측 항목 7개 기준)
- **유효 0 / 무효 0 / 보류 6 (표본 부족)**. 보류 6개는 3개 엔트리(`LOG-20260906-01`, `LOG-20260907-02`, `LOG-20260907-03`)에 각각 2개씩 달려 있다.
- **채점 불가 1건**: `LOG-20260907-01` 은 연결된 발행 글이 없다. 이건 성공도 실패도 아니고 확인 불가다. 항목 수는 원자료에 따로 없다. 7에서 6을 뺀 값이 1이라는 추정만 가능하다.
- 보류 사유가 둘로 갈린다.
  - **h168 스냅샷 없음**: `LOG-20260906-01`, `LOG-20260907-03`(각각 항목 2개). 아직 그 시점이 안 됐거나 수집이 실패했다. 원자료로는 둘을 가를 수 없다.
  - **부트스트랩 구간**: `LOG-20260907-02`(항목 2개). 기준선 표본이 0건이고 4건 미만은 채점하지 않는다.
- 실측 스냅샷은 14개, post 는 8건이다. 부트스트랩 기준인 발행 누적 10건에 못 미치므로 이 구간의 판정은 모두 참고값이다.
- 명목 창(h1/h24/h168)과 안 맞는 스냅샷 4건(catchup)은 제외됐다. 그 글에 데이터가 없다는 뜻은 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 모두 **유효 0 / 무효 0 / 보류 1(n=1)**. Wilson 하한은 전부 "-"다.
- 어느 규칙도 "먹힌다"거나 "안 먹힌다"고 결론 낼 수 없다.
- 규칙 6개가 각각 n=1 이다. 규칙별 신뢰도가 의미를 가지려면 규칙당 표본이 더 필요하다.

## 확인 대상 (정상으로 읽지 않는다)
- `LOG-20260907-02` 에서 reply_rate 와 like_rate 의 실측이 둘 다 0.0315로 똑같이 찍혔다. 서로 다른 지표인데 값이 같다.
  - 우연일 수도 있고, 같은 필드를 두 번 읽은 것일 수도 있다. 원자료로는 가를 수 없다.
  - 지금은 보류라 채점에 영향이 없다. 하지만 기준선이 쌓여 채점이 시작되기 전에 먼저 확인해야 한다.

## 커버리지
- **매칭 가능 병목 7/7. 갭(케이스 0~1곳)인 병목은 없다.**
- 가장 얕은 곳은 케이스 3곳인 DISTRIBUTION 과 SUPPLY 다. 최소 요건인 2곳과의 여유가 1곳뿐이다.
  - DISTRIBUTION: 케이스 3곳·무브 6건 (Figma, Testimonial.to, Zapier)
  - SUPPLY: 케이스 3곳·무브 5건 (Fathom Analytics, Magic Spoon, Purple Innovation)
- 케이스 4곳: AWARENESS(무브 6), TRUST(무브 11), CONVERSION(무브 7), RETENTION(무브 6).
- 케이스 5곳: UNIT_ECONOMICS(무브 7). 케이스 기반이 가장 넓다.
- 커버리지는 충분하다. 병목은 콘텐츠 소재가 아니라 발행·측정 쪽이다.

## 다음 앵글 후보
어느 무브가 이미 발행됐는지는 원자료에 없다. 그래서 후보는 병목 단위로 적는다. 구체 무브 선택은 CMO 가 한다.

- **TRUST** — 무브 11건으로 풀이 가장 커서 부트스트랩 10건을 채울 때 소재가 마르지 않는다.
- **DISTRIBUTION** — 케이스 3곳으로 얕은 편이다. 발행한 글의 성과 데이터가 쌓이면 이 병목의 케이스 선택 근거가 생긴다.
- **SUPPLY** — 무브 5건으로 가장 얇다. 지금 발행해 두면 규칙별 표본이 겹치지 않게 늘어난다.

## 확인 못 한 것
- h168 스냅샷이 없는 이유: 시점 미도래인지 수집 실패인지 원자료로는 구분이 안 된다.
- `LOG-20260907-01` 에 연결된 발행 글이 없는 이유(발행 안 됨 / 연결 누락).
- reply_rate·like_rate 가 같은 값인 이유.
- 후보 병목의 무브 중 이미 발행된 것: 발행 목록이 원자료에 없다.
- 발행 지표 요약(`threads-report`)은 이번 입력에 없어 성과 추이는 읽지 못했다.

**절차 점검 (원칙 §0)**: 개선점 1은 "보류 6"을 유효로 읽을 위험이다. 그래서 세 칸으로 분리했다. 개선점 2는 두 지표의 실측값이 같은 점을 확인 대상으로 올린 것이다. 개선점 3은 후보를 무브가 아니라 병목 단위로 낮춰, 근거 없는 무브 지정을 피한 것이다.

## 카드 후보
- TRUST 병목 무브 1개 — 무브 11건으로 풀이 가장 커서 발행 10건 부트스트랩을 채우기에 가장 안전하다 (n=0 규칙 신뢰도 상태에서 표본 확보용)
- DISTRIBUTION 병목 무브 1개 — 케이스 3곳(Figma·Testimonial.to·Zapier)으로 얕아서 성과 데이터가 쌓이면 다음 케이스 선택 근거가 된다
- SUPPLY 병목 무브 1개 — 무브 5건으로 가장 얇아 지금 발행해 둬야 규칙별 표본이 겹치지 않고 늘어난다

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-07-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-07 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-08T06:45:13.643Z)
- ✅ `preflight` 사전 점검 ({"cases_reachable":1})
- ✅ `queue` 조사 큐 선정 ({"claimed":1})
- ⚠️ VOC 내보내기 확인 불가 — voc-export: 확인 불가 — 57014 canceling statement due to statement timeout. VOC 없이 조사한다.
- ✅ `research` 조사 ({"attempted":1,"agent_ok":1,"new_drafts":1})
- ✅ `commit_cases` 케이스 적립 ({"commit_attempted":1,"committed":1,"all_draft":1,"partial_failed":0})
- ✅ `queue_resolve` 조사 큐 정리 ({"queue_attempted":1,"queue_done":1,"queue_failed":0,"queue_unresolved":0,"queue_stalled":0,"partial_failed":0})
- ⚠️ 열린 초안(미발행)이 있는 케이스 29곳은 형제 무브도 고르지 않았다: blue-apron-paid-acquisition-treadmill, ag1-single-sku-subscription-greens, content-goblin-low-tier-pricing-support-collapse, zapier-integration-page-seo-distribution, tuft-and-needle-amazon-review-trust, zenefits-licensing-macro-trust-collapse, juttu-nice-to-have-pricing-collapse, kite-individual-dev-pricing-collapse, peloton-owned-manufacturing-exit, seed-ds01-clinical-strain-probiotic
- ⚠️ 영역 밖·영역 모름으로 거른 케이스 35곳: blue-apron-paid-acquisition-treadmill, pets-com-mass-awareness-negative-margin, everlane-radical-transparency-trust, ag1-single-sku-subscription-greens, zapier-integration-page-seo-distribution, tuft-and-needle-amazon-review-trust, cydoc-cost-plus-pricing-collapse, slack-bottom-up-conversion, juttu-nice-to-have-pricing-collapse, kite-individual-dev-pricing-collapse
- ⏭️ `angle` 앵글 선정 — 쓸 수 있는 승인 무브가 0건 (승인은 사람이 한다 — 루프의 실패가 아니다)
- ⏭️ `draft` 초안 작성 + 게이트 — 앵글 0건
- ⏭️ `stage` 발행 대기 스테이징 — 스테이징 매니페스트 0건
- ✅ `performance` 성과 분석 ({"commented":1})
- ✅ `digest` 다이제스트·상태·커밋 ({"committed_files":9})
- ℹ️ Notion 푸시: /CASE-promo-reseller-requirements-before-direct-customers-solo-angel-3mo-runway-sale-430100b7ffb481739931c36a2b9218da ⏭️ 발굴 — 채택·확인불가 0건 (후보 0건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-08-CMO 기록·재확인

_실행 키 `cmo-2026-12-07-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
