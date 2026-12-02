# CMO 데일리 다이제스트 2026-12-01

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 205시간 경과) — /dashboard 에서 연결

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

# 성과 해설 — 2026-12-01

## 결론
- 채점으로 얻은 근거는 아직 0건이다. 유효 0 / 무효 0이고, 6건은 보류, 1건은 채점 불가다. 지금은 "어떤 훅이 먹힌다"고 결론낼 수 없다.
- 커버리지는 병목 7개 전부 매칭 가능이다(7/7). 앵글 선택은 갭이 아니라 얇은 병목을 기준으로 한다.
- 막힌 지점은 커버리지가 아니라 측정이다. 두 건은 h168 스냅샷이 없고, 한 건은 연결된 발행 글이 없다.

## 채점 (예측 항목 7개 기준, 엔트리는 4개)
- **유효 0 / 무효 0.** 판정이 난 항목이 없다.
- **보류 6항목 (엔트리 3개).** 표본 부족과 확인 불가를 따로 센다.
  - 기준선 표본 부족, 부트스트랩 구간(기준선 0건, 채점은 4건부터): LOG-20260907-02의 2항목(reply_rate, like_rate).
  - h168 스냅샷 없음: LOG-20260906-01의 2항목(like_rate, share_rate), LOG-20260907-03의 2항목(share_rate, like_rate).
- **채점 불가 1항목 (엔트리 1개).** LOG-20260907-01은 연결된 발행 글이 없다. 실패가 아니라 확인 불가다.
- 판정 로그는 23개인데 예측이 달린 것은 4개다. 나머지 19개는 채점 대상 자체가 아니다.
- 실측 스냅샷은 14개(글 8건)다. 이 밖에 조기·사후 1회성 관측 4건은 h1/h24/h168 창과 맞지 않아 뺐다. 그 글에 데이터가 없다는 뜻은 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 개 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산되지 않았다.
- 어느 규칙도 근거로 쓸 수 없다. 규칙마다 n=1인데 그마저 보류다.

## 확인 못 한 것
- **h168 스냅샷이 없는 이유.** LOG-20260906-01과 LOG-20260907-03은 로그 ID(2026-09-06·07)로 보면 약 12주 전이다. "아직 시점이 안 됐다"는 설명은 맞지 않고, 수집 누락이나 글 매핑 문제일 가능성이 크다. 원인은 이 데이터로 구분할 수 없다.
- **LOG-20260907-02의 reply_rate와 like_rate가 둘 다 0.0315로 같다.** 우연일 수도, 같은 값을 두 번 읽은 것일 수도 있다. 원자료만으로는 판별할 수 없어 보류로 둔다.
- **LOG-20260907-01의 연결 글.** 글이 발행되지 않은 것인지, 연결(링크)이 누락된 것인지 알 수 없다.
- **무브 단위 정보.** 커버리지 출력에는 케이스명과 무브 수만 있고 무브 내용은 없다. 아래 후보는 병목 단위로만 적었다.
- `threads-report.mjs`(발행 지표 요약)는 이번 입력에 없다. 발행 누적 건수와 `views < 100` 여부는 확인하지 못했다.

## 커버리지 (매칭 가능 병목 7/7, 갭 없음)
- AWARENESS: 케이스 4곳, 무브 6건
- TRUST: 케이스 4곳, 무브 11건
- CONVERSION: 케이스 4곳, 무브 7건
- RETENTION: 케이스 4곳, 무브 6건
- UNIT_ECONOMICS: 케이스 5곳, 무브 7건
- DISTRIBUTION: 케이스 3곳, 무브 6건. 매칭 최소선(2곳)에서 1곳 여유로 가장 얇은 쪽이다.
- SUPPLY: 케이스 3곳, 무브 5건. 가장 얇고 무브도 가장 적다.
- 0/1곳인 병목은 없다. 갭 표시 대상이 아니다.

## 다음 앵글 후보 (병목 단위, 무브 선택은 CMO)
1. **SUPPLY** 병목의 승인 무브: 케이스 3곳·무브 5건으로 7개 중 가장 얇아 한 곳만 빠져도 매칭 최소선(2곳)에 붙는다.
2. **DISTRIBUTION** 병목의 승인 무브: 케이스 3곳으로 SUPPLY와 같은 최소 여유다. 무브는 6건이라 선택 폭이 조금 더 있다.
3. **RETENTION 또는 AWARENESS** 병목의 승인 무브: 4곳·무브 6건으로 그다음 얇은 층이다. 둘의 우열은 이 데이터로 가를 수 없어 CMO가 정한다.

후보를 고를 때는 표본이 쌓이는 것을 우선한다. 지금 채점이 막힌 이유는 앵글 부족이 아니라 기준선 표본과 h168 수집이기 때문이다. 새 글에는 예측 6필드를 반드시 달고, 발행 후 연결 글과 h168 수집 여부를 확인해야 한다.

## 카드 후보
- SUPPLY 병목 승인 무브 1건 — 케이스 3곳·무브 5건으로 커버리지가 가장 얇아 매칭 최소선(2곳)에 가장 가깝다.
- DISTRIBUTION 병목 승인 무브 1건 — 케이스 3곳으로 SUPPLY와 함께 가장 얇은 층이고, 무브 6건이라 고를 폭이 있다.
- RETENTION 또는 AWARENESS 병목 승인 무브 1건 — 4곳·무브 6건으로 그다음 얇은 층이다. 예측 6필드를 달아 기준선 표본 쌓기를 겸한다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-01-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-01 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-02T16:05:45.045Z)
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
- ℹ️ Notion 푸시: ✅ 대기함 설명서 동기화 1150자 ✅ DISCOVERY-2026-12-01 → https://app.notion.com/p/DISCOVERY-2026-12-01-42a100b7ffb481a5b7d7e714631794cf 푸시 완료 — 초안 0건 · 신규케이스 0건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-03-CMO 기록·재확인

_실행 키 `cmo-2026-12-01-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
