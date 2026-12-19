# CMO 데일리 다이제스트 2026-12-19

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 211시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-19

**결론:** 지금은 채점이 한 건도 성립하지 않아 어떤 훅이나 규칙이 먹힌다는 결론을 낼 수 없습니다. 커버리지는 7/7이라 갭은 없습니다. 지금 할 일은 h168 스냅샷이 쌓이길 기다리는 것, 그리고 `LOG-20260907-01` 의 발행 글 연결을 확인하는 것입니다.

원자료에는 발행 누적 건수가 없어 부트스트랩(10건 미만) 해당 여부는 확인하지 못했습니다. 다만 `LOG-20260907-02` 는 기준선 표본이 0건이라 부트스트랩 구간으로 표시됐습니다.

## 채점 (예측 대 실측)

- **유효 0 / 무효 0 / 보류 6.** 채점 가능 엔트리 3개의 항목 6개가 전부 보류입니다. 보류는 성공도 실패도 아니고 확인 불가입니다.
- **보류 원인 ①: h168 스냅샷 없음.** `LOG-20260906-01`(2항목), `LOG-20260907-03`(2항목)이 해당합니다. 아직 그 시점이 안 됐거나 수집이 실패한 것이고, 원자료만으로는 둘을 구분할 수 없습니다.
- **보류 원인 ②: 기준선 표본 0건 (4건 미만은 채점 안 함).** `LOG-20260907-02`(2항목)가 해당합니다. 실측 0.0315는 참고값일 뿐 판정 근거가 아닙니다.
- **채점 불가 1건.** `LOG-20260907-01` 은 연결된 발행 글이 없어 0건이 아니라 확인 불가입니다. 예측 항목 7개 중 이 엔트리 몫은 1개로 추정되지만, 원자료에 항목이 나와 있지 않아 확정하지 못했습니다.
- **이상 신호 1건.** `LOG-20260907-02` 의 reply_rate 와 like_rate 실측이 둘 다 0.0315로 같습니다. 우연이거나 같은 값을 두 지표에 넣은 수집·매핑 오류일 수 있어 확인 대상입니다. 어느 쪽인지는 원자료로 알 수 없습니다.
- **스냅샷 4건 제외.** 조기·사후 1회성 관측(collect-metrics `catchup`)이라 h1/h24/h168 창에 맞지 않아 뺐습니다. 그 글에 데이터가 없다는 뜻은 아닙니다. 사용한 스냅샷은 14개(post 8건)입니다.

## 규칙별 신뢰도

- **C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1.** 분모가 0이라 Wilson 하한은 없습니다.
- 규칙마다 표본이 n=1(보류)이라 어느 규칙도 신뢰도를 말할 수 없습니다.

## 커버리지 갭

- **매칭 가능 병목 7/7.** 케이스가 0~1곳인 병목은 없습니다.
- **가장 얇은 곳.** DISTRIBUTION(케이스 3곳·무브 6건)과 SUPPLY(케이스 3곳·무브 5건)입니다. 한 곳이 반려되면 2곳으로 줄어 매칭 하한에 닿습니다.
- **여유가 큰 곳.** UNIT_ECONOMICS(케이스 5곳)와 TRUST(케이스 4곳·무브 11건)입니다.

## 확인 못 한 것

- **발행 글의 병목 분포:** 원자료에 없어 어느 병목 앵글이 이미 나갔는지 모릅니다.
- **발행 누적 건수:** 부트스트랩 문턱(10건)을 넘었는지 모릅니다.
- **h168 스냅샷이 없는 이유:** 시점 미도래와 수집 실패를 구분하지 못했습니다.
- **0.0315 중복 값:** 위 이상 신호의 원인을 모릅니다.
- **무브 단위 후보:** 무브 목록이 없어 후보를 병목 단위로만 냈습니다.

## 카드 후보

- TRUST 앵글(무브 11건, 케이스 4곳) — 지금 재료가 가장 풍부해, 성과 데이터가 비어 있는 상태에서 후보 무브를 비교해 고를 여지가 가장 큽니다.
- DISTRIBUTION 앵글(케이스 3곳·무브 6건) — 승인 커버리지가 가장 얇은 편이라 글로 쓸 때 매칭 하한(2곳)에 걸릴 위험이 있으니 케이스 보강과 함께 보는 게 좋습니다.
- UNIT_ECONOMICS 앵글(케이스 5곳·무브 7건) — 케이스가 가장 많아 서로 다른 케이스 2곳 이상을 확실히 채울 수 있고, 이미 예측이 달린 엔트리와 병목이 겹치는지 확인한 뒤 겹치지 않는 쪽으로 쓰면 규칙별 표본 n 이 늘어납니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-19-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-19 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-19T23:00:30.810Z)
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
- ℹ️ Notion 푸시: tor-scale-mismatch-shu-43b100b7ffb481ecb902c9007ef30a75 ✅ DISCOVERY-2026-12-19 → https://app.notion.com/p/DISCOVERY-2026-12-19-43b100b7ffb481b0befbcb0970dc66f3 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-20-CMO 기록·재확인

_실행 키 `cmo-2026-12-19-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
