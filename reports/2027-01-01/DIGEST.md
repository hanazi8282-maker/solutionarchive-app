# CMO 데일리 다이제스트 2027-01-01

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

# 2027-01-01 성과 해설

## 결론
- **지금 채점으로 확정할 수 있는 규칙은 0개다.** 유효 0 / 무효 0이고, 예측 7항목이 전부 보류다.
- **병목 커버리지는 7/7이라 갭이 없다.** 콘텐츠 앵글은 커버리지가 아니라 성과 측정 쪽 사정으로 고른다.
- **가장 큰 병목은 측정이다.** h168 스냅샷이 없는 항목이 많고, 발행 글 1건은 연결이 끊겨 있다.

## 채점 (예측 항목 7개, 엔트리 4개)
- 유효 0 / 무효 0 / **보류 7**. 보류는 실패로도 성공으로도 세지 않았다.
- 보류 사유 ①: h168 스냅샷 없음(확인 불가) 4항목. 대상은 LOG-20260906-01 과 LOG-20260907-03 이다(각각 2항목). 아직 그 시점이 안 됐거나 수집에 실패한 경우다. 어느 쪽인지는 이 자료로 구분할 수 없다.
- 보류 사유 ②: 부트스트랩 구간(기준선 표본 0건, 4건 미만은 채점하지 않음) 2항목. 대상은 LOG-20260907-02 이다. 실측 0.0315는 참고값일 뿐이고 기준선과 비교할 수 없다.
- 4개 엔트리 중 항목이 2개씩인 엔트리가 3개이고, 나머지 1개(LOG-20260907-01)는 채점 불가다. 3×2로 6항목이 되고, 제시된 "예측 항목 7개"와 1개가 안 맞는다. 원자료에 그 1개가 없어서 **확인 불가**다.
- 채점 불가 1건: LOG-20260907-01 은 연결된 발행 글이 없다. 0건이 아니라 **확인 불가**다.
- 스냅샷 4건은 창이 안 맞아 제외됐다(catchup 1회성 관측). 그 글에 데이터가 없다는 뜻은 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 는 각각 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산되지 않았다(n=0).
- "이 훅이 먹힌다"거나 "안 먹힌다"는 결론은 내지 않는다. 발행 누적 10건 미만 구간이고 표본이 없다.
- 실측 스냅샷은 14개이고 post는 8건이다. 그래도 h168 창을 채운 건이 없어서 판정으로 이어지지 않았다.

## 커버리지
- 매칭 가능 병목 **7/7**. 케이스 2곳 미만인 갭은 없다.
- 가장 얇은 병목은 DISTRIBUTION, SUPPLY 로 각각 케이스 3곳이다. 매칭이 성립하는 최소 2곳보다 1곳 많다.
- AWARENESS, TRUST, CONVERSION, RETENTION 은 케이스 4곳이다. UNIT_ECONOMICS 는 5곳으로 가장 두텁다.
- 무브 수는 TRUST 11건이 가장 많고 SUPPLY 5건이 가장 적다. 케이스 한 곳이 빠지면 3곳 병목은 2곳이 되므로, 갭이 생길 여유는 작다.

## 확인 못 한 것
- h168 스냅샷이 없는 원인: 그 시점이 안 된 것인지 수집이 실패한 것인지. `threads-report.mjs` 는 이번에 돌리지 않았다.
- LOG-20260907-01 의 발행 글 연결이 끊긴 이유.
- 예측 항목 수 7개와 엔트리별 합계(6개)의 차이.
- 발행 누적 건수. 원자료에 없어서 부트스트랩 구간 여부는 기준선 표본 0건 표기에 의존했다.

## 카드 후보
- TRUST 병목의 무브(케이스 4곳, 무브 11건으로 재료가 가장 많다): 규칙 판정이 다 보류인 지금 같은 병목 케이스를 2건 이상 발행해야 h168 표본이 빨리 쌓인다.
- DISTRIBUTION 병목의 무브(Figma·Testimonial.to·Zapier, 케이스 3곳): 커버리지가 가장 얇은 쪽이라, 발행 대상으로 쓰되 케이스 승인이 줄어 갭이 되지 않게 신규 조사도 함께 본다.
- SUPPLY 병목의 무브(Fathom Analytics·Magic Spoon·Purple Innovation, 무브 5건): 무브가 가장 적은 병목이므로 발행하면서 무브를 소진하기 전에 보충 조사를 붙인다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2027-01-01-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2027-01-01 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2027-01-02T01:13:02.819Z)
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
- ℹ️ Notion 푸시: om/p/CASE-aware-linkedin-engagement-saas-unofficial-api-legal-email-30k-mrr-shutdown-449100b7ffb481f883c7f66f42a94672 ⏭️ 발굴 — 채택·확인불가 0건 (후보 4건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2027-01-02-CMO 기록·재확인

_실행 키 `cmo-2027-01-01-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
