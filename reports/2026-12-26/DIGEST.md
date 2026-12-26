# CMO 데일리 다이제스트 2026-12-26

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

# 2026-12-26 성과 해설 (읽기 전용, 원자료만 근거)

## 결론 3줄
- 채점된 규칙은 0개입니다. 유효 0 / 무효 0이고, 항목은 전부 보류입니다. 이 데이터로 "어떤 훅이 먹힌다"고 말할 수 없습니다.
- 병목 7개는 모두 매칭이 가능합니다(7/7). 커버리지 갭은 없습니다.
- 먼저 볼 것은 h168 스냅샷이 비어 있는 원인입니다. 시점이 안 된 것인지 수집이 실패한 것인지 가려야 합니다(아래 "확인 못 한 것").

## 채점 (예측 대 실측)
- 유효 0 / 무효 0 / 보류 6항목입니다. 보류 6항목은 엔트리 3개(LOG-20260906-01, 20260907-02, 20260907-03)에 각 2항목씩 걸려 있습니다.
- 채점 불가 1건은 LOG-20260907-01입니다. 연결된 발행 글이 없어서, 0이 아니라 확인 불가입니다.
- 예측 항목은 총 7개입니다. 목록에 나온 6개에 채점 불가 엔트리의 1개를 더한 값이며, 마지막 1개는 제가 맞춰 본 추정입니다.
- 보류 사유 ①: LOG-20260906-01과 LOG-20260907-03(각 2항목, 합 4항목)은 h168 스냅샷이 없습니다.
- 보류 사유 ②: LOG-20260907-02(2항목)는 기준선 표본이 0건입니다. 부트스트랩 구간(4건 미만은 채점하지 않음)이라 참고값입니다.
- 표본 규모는 실측 스냅샷 14개, 글 8건입니다. 그중 4건은 'catchup' 1회성 관측이라 채점에서 뺐습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 개 모두 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 "-"입니다.
- 어느 규칙도 근거가 없습니다. 올릴 규칙도 내릴 규칙도 없습니다.

## 커버리지
- 매칭 가능 병목은 7/7이고, 0·1곳짜리 갭은 없습니다.
- 가장 얇은 병목은 SUPPLY(케이스 3곳·무브 5건)와 DISTRIBUTION(케이스 3곳·무브 6건)입니다. 둘 다 하한인 2곳을 1곳 넘겼을 뿐이어서, 케이스 1곳이 빠지면 바로 갭이 됩니다.
- 선택 폭이 가장 넓은 병목은 TRUST(4곳·11건)입니다.

## 확인 못 한 것
- h168 스냅샷이 없는 이유를 확인하지 못했습니다. 로그 날짜는 9월 6~7일이고 오늘은 12월 26일입니다. 발행일이 로그 날짜와 같다면 "아직 시점이 안 됨"은 맞지 않고, collect-metrics 수집 실패 쪽입니다. 다만 발행일은 원자료에 없어서 확정하지 않았습니다.
- LOG-20260907-02에서 reply_rate와 like_rate의 실측이 같은 값(0.0315)입니다. 우연일 수도, 지표 매핑 오류일 수도 있습니다. 원자료만으로는 가를 수 없고, 매핑 확인이 필요합니다.
- 후보를 무브 단위로 못 고른 이유는 원자료에 무브 이름이 없기 때문입니다. 아래 후보는 병목 단위이고, 무브 선택은 CMO가 합니다.
- 성과 기반 근거는 없습니다. 아래 후보는 전부 커버리지 구조만 근거로 한 것입니다.

## 개선점 (원칙 §0 자가검증)
- 보류 항목이 전부 같은 원인(스냅샷 부재, 기준선 0건)에서 나옵니다. 새 글을 더 올려도 수집이 안 고쳐지면 보류만 늘어납니다. 앵글 선정보다 수집 점검이 먼저입니다.

## 카드 후보
- SUPPLY 병목 무브 1개 (Fathom Analytics · Magic Spoon · Purple Innovation 중). 케이스 3곳·무브 5건으로 가장 얇아서, 케이스가 하나만 빠져도 매칭이 끊깁니다. 지금 글로 옮기면서 케이스 보강도 같이 필요한지 가늠할 수 있습니다.
- TRUST 병목 무브 1개 (Everlane · Ritual · Seed Health · Tuft & Needle 중). 무브 11건으로 선택 폭이 가장 넓습니다. 규칙 6개가 모두 미검증이라, 규칙 태그가 겹치지 않는 무브를 골라 예측을 달면 보류 해소에 가장 유리합니다.
- DISTRIBUTION 병목 무브 1개 (Figma · Testimonial.to · Zapier 중). 케이스 3곳으로 SUPPLY 다음으로 얇습니다. 발행 후 h168 스냅샷이 실제로 찍히는지 확인하는 시험 글로도 쓸 수 있습니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-26-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-26 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-26T23:39:23.297Z)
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
- ℹ️ Notion 푸시: piricast-forecasting-saas-enterprise-interest-without-commitment-zero-sales-shutdown-442100b7ffb481509834e2f935ac330d ⏭️ 발굴 — 채택·확인불가 0건 (후보 4건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 2건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-27-CMO 기록·재확인

_실행 키 `cmo-2026-12-26-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
