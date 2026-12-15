# CMO 데일리 다이제스트 2026-12-14

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 107시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-14

**지금 할 일:** 채점할 근거가 아직 없습니다(유효 0 / 무효 0 / 보류 3). 새 앵글을 찾기 전에, h168 스냅샷이 비는 이유부터 확인해야 합니다. 커버리지는 갭이 없습니다(7/7).

## 채점 (score-predictions)

- 유효 0 / 무효 0 / **보류 3 (표본 부족)**. 이 셋은 분리해서 셉니다. 보류는 성공도 실패도 아닙니다.
- 예측이 달린 엔트리는 4개입니다. 그중 3개(LOG-20260906-01, 0907-02, 0907-03)는 보류이고, 1개(LOG-20260907-01)는 채점 불가입니다.
- 보류 3건의 예측 항목은 6개(엔트리당 2개)이고 전부 점수 0입니다. 원자료는 항목 7개라고 하지만, 7번째 항목은 어느 엔트리에 있는지 원자료에 나오지 않습니다. 채점 불가 엔트리의 항목으로 추정할 뿐 확인하지 못했습니다.
- LOG-20260906-01(like_rate·share_rate)과 LOG-20260907-03(share_rate·like_rate)은 h168 스냅샷이 없어 확인 불가입니다. 아직 그 시점이 안 된 건지 수집이 실패한 건지는 원자료로 가를 수 없습니다.
- 다만 9월 초 엔트리라면 시점은 훨씬 지났을 것으로 보입니다. 로그 ID에 찍힌 날짜에서 추정했을 뿐 확인한 사실은 아니고, 맞다면 수집 실패 쪽이 유력합니다. CTO가 `collect-metrics` 상태를 확인해야 합니다.
- LOG-20260907-02(reply_rate·like_rate)는 실측 0.0315가 있지만 기준선 표본이 0건입니다. 4건 미만은 채점하지 않는 부트스트랩 구간이라 보류입니다.
- 이 엔트리는 reply_rate와 like_rate의 실측값이 똑같이 0.0315입니다. 우연인지 지표 매핑 오류인지 확인하지 못했습니다. 규칙 근거로 쓰지 마십시오.
- 채점 불가 1건(LOG-20260907-01)은 연결된 발행 글이 없습니다. 0건이 아니라 확인 불가입니다.
- 규칙별 신뢰도: C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 없습니다. 어느 규칙도 "먹힌다"거나 "안 먹힌다"고 말할 수 없습니다.
- 실측 스냅샷은 14개(post 8건)입니다. 명목 창(h1·h24·h168)과 안 맞는 4건은 조기·사후 1회성 관측(`catchup`)이라 뺐습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.
- 발행 누적이 10건 미만이면 전부 부트스트랩 구간으로 봅니다. 발행 누적 건수는 이번 원자료에 없어서 확인하지 못했습니다.

## 커버리지

- 매칭 가능 병목 7/7입니다. 케이스가 0~1곳인 병목은 없습니다.
- 케이스 수가 가장 적은 병목은 DISTRIBUTION(3곳·무브 6건)과 SUPPLY(3곳·무브 5건)입니다. 갭은 아니지만 선택 폭이 제일 좁습니다.
- 가장 두꺼운 병목은 UNIT_ECONOMICS(5곳·무브 7건)입니다. 무브 수로는 TRUST가 11건으로 가장 많습니다.
- AWARENESS 4곳·6건, CONVERSION 4곳·7건, RETENTION 4곳·6건입니다.

## 확인 못 한 것

- h168 스냅샷이 없는 이유(시점 미도달인지 수집 실패인지)
- LOG-20260907-02에서 reply_rate와 like_rate가 같은 값인 이유
- 발행 누적 건수. 10건 미만 기준에 닿았는지 모릅니다.
- 개별 무브의 내용. 원자료에 병목별 케이스명과 무브 수만 있어서, 앵글은 무브 단위가 아니라 병목 단위로만 제안합니다.

## 카드 후보

- SUPPLY 병목에서 무브 1개를 골라 발행하기 — 케이스 3곳·무브 5건으로 풀이 가장 얇아, 발행 전에 어느 무브가 쓸 만한지 먼저 가려야 합니다.
- UNIT_ECONOMICS 병목에서 발행 1건 추가 — 케이스 5곳으로 선택 폭이 가장 넓고, 발행 누적이 10건 미만인 지금은 채점 가능한 표본을 늘리는 쪽이 앵글 선정보다 급합니다.
- TRUST 병목에서 발행 1건 추가 — 무브 11건으로 후보가 가장 많아, 기준선 4건을 채워 보류를 채점 가능 상태로 옮기기 좋습니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-14-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-14 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-15T14:58:50.706Z)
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
- ℹ️ Notion 푸시: pp.notion.com/p/CASE-saku-shopify-link-in-bio-vitamin-31-merchants-2-paying-archived-437100b7ffb4811c9b06e52e8cc0162d ⏭️ 발굴 — 채택·확인불가 0건 (후보 8건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-16-CMO 기록·재확인

_실행 키 `cmo-2026-12-14-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
