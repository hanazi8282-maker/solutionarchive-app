# CMO 데일리 다이제스트 2026-12-31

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

# 성과 해설 (2026-12-31)

## 결론
- **지금 채점으로 결론 낼 규칙이 없다.** 유효 0 · 무효 0 · 보류 전부다. 어떤 훅이나 규칙도 먹힌다/안 먹힌다고 말할 수 없다.
- 커버리지는 막혀 있지 않다. 병목 7곳이 모두 매칭 가능하다.
- 병목은 채점 쪽이다. h168 스냅샷이 없어서 보류된 것이 3건 중 2건이고, 나머지 1건은 기준선이 없어서 보류됐다.

## 채점 (표본 수 포함)
- **유효 0건.**
- **무효 0건.**
- **보류 7항목(로그 3건, 표본 부족).** 실패도 성공도 아니다. 확인 불가로 센다.
  - LOG-20260906-01: 2항목(like_rate, share_rate). h168 스냅샷이 없다. 아직 시점이 안 됐거나 수집에 실패한 것이며 어느 쪽인지는 확인 불가다.
  - LOG-20260907-03: 2항목(share_rate, like_rate). 위와 같은 사유다.
  - LOG-20260907-02: 2항목(reply_rate, like_rate). 실측은 둘 다 0.0315지만 기준선 표본이 0건이다. 부트스트랩 구간이라 채점하지 않는다(4건 미만 기준).
  - 위 3건은 6항목이다. 예측 항목은 총 7개이니 1항목이 남는다. 원자료가 로그별 항목을 6개까지만 보여 주므로, 나머지 1항목의 내용은 확인 불가다.
- **채점 불가 1건.** LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- **규칙별 신뢰도.** C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 없다(계산 불가).
- **0.0315는 근거가 아니다.** reply_rate와 like_rate가 같은 값인 것은 수상하지만, 원인은 원자료로 판단할 수 없다. 기준선 없이는 상승·하락도 말할 수 없다.

## 스냅샷 품질
- 실측 스냅샷은 14개(post 8건)다.
- 4건은 h1/h24/h168 창과 안 맞는 나이라 제외했다(collect-metrics 'catchup' 1회성 관측). 그 글에 데이터가 없다는 뜻은 아니다.
- 제외된 4건 때문에 h168 창 채점이 막혔는지는 원자료만으로는 확인 불가다.

## 커버리지
- **매칭 가능 병목 7/7.** 갭(케이스 0~1곳)은 없다.
- 가장 얇은 곳은 DISTRIBUTION(케이스 3곳, 무브 6건)과 SUPPLY(3곳, 무브 5건)다. 갭은 아니지만 여유가 1곳뿐이다.
- 나머지는 AWARENESS 4곳, TRUST 4곳, CONVERSION 4곳, RETENTION 4곳, UNIT_ECONOMICS 5곳이다.
- 무브 수는 TRUST 11건이 가장 많다.

## 확인 못 한 것
- h168 스냅샷이 없는 이유(시점 미도래인지 수집 실패인지). 원자료에 발행 시각이 없다.
- 발행 누적 건수. 이 값이 없어 부트스트랩 구간(10건 미만)을 벗어났는지 판단할 수 없다.
- 7번째 예측 항목의 내용.
- `threads-report.mjs` 출력은 제공되지 않아 views 추이는 보지 못했다.
- 진행 판단 절차(§0)에 따라 검토한 내용: 채점 결과에서 결론 낼 근거가 없다는 점, 커버리지가 막혀 있지 않다는 점을 확인했다. 개선점은 기준선 표본 확보(LOG-20260907-02)와 h168 수집 누락 여부 점검이다. 수집 점검은 CTO 쪽 확인 대상이다.

## 카드 후보
- DISTRIBUTION 병목 무브 — 케이스 3곳(Figma, Testimonial.to, Zapier)뿐이라 매칭 여유가 가장 적다. 지금 무브를 발행해 두면 h168 표본도 함께 쌓인다.
- SUPPLY 병목 무브(Fathom Analytics, Magic Spoon, Purple Innovation 중) — DISTRIBUTION과 같은 이유로 여유가 1곳뿐이고, 지금 발행 누적이 적어 병목별 표본을 고르게 쌓기 좋다.
- TRUST 병목 무브(무브 11건으로 재고 최다) — 기준선 표본이 0건이라 채점 자체가 안 된다. 재고가 많은 병목에서 발행 수를 늘려야 기준선이 빨리 4건을 채운다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-31-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-31 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2027-01-01T01:23:30.225Z)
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
- ℹ️ Notion 푸시: 2c-narrative-course-built-before-demand-two-technical-founders-pre-launch-no-tractio-448100b7ffb481ea9822c52dec375759 ⏭️ 발굴 — 채택·확인불가 0건 (후보 4건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2027-01-01-CMO 기록·재확인

_실행 키 `cmo-2026-12-31-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
