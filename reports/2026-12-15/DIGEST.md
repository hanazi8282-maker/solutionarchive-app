# CMO 데일리 다이제스트 2026-12-15

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 126시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 2026-12-15 (sa-cmo-analyst)

## 결론
- **성과로는 아직 아무 규칙도 판정할 수 없다.** 유효 0 · 무효 0 · 보류 6이고, 채점 불가 1건이 따로 있다.
- 커버리지 갭은 없다(매칭 가능 7/7). 그래서 이번 앵글은 성과가 아니라 **케이스 두께**로 고른다.
- 급한 문제는 성과 데이터가 안 쌓이는 것이다. h168 스냅샷이 없어 채점이 막혀 있다. 원인 확인이 먼저다.

## 채점 (예측 항목 7개 기준)
- **유효 0 / 무효 0 / 보류 6 (표본 부족)**. 7번째 항목은 아래 "채점 불가"로 따로 센다.
- 보류 6건 중 4건: LOG-20260906-01, LOG-20260907-03의 like_rate·share_rate. h168 스냅샷이 없어 **확인 불가**다. 아직 그 시점이 안 됐는지 수집이 실패했는지는 이 원자료만으로 가를 수 없다.
- 보류 6건 중 2건: LOG-20260907-02의 reply_rate·like_rate. 실측은 있지만 기준선 표본이 0건이다(4건 미만은 채점하지 않음). 그래서 **부트스트랩 구간**이다. 이 값은 규칙 근거로 쓰지 않는다.
- **채점 불가 1건**: LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다. 발행 연결(`post_id`)이 빠졌을 가능성이 있고, 이건 가설일 뿐 확인된 게 아니다.
- 판정 로그 엔트리 23개 중 예측이 달린 것은 4개뿐이다. 나머지 19개는 채점 대상 자체가 아니다.

## 규칙별 신뢰도
- C-12 · G-4 · G-8 · H3 · P-03 · P-09 모두 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산 불가(`-`)다.
- 어느 규칙도 "먹힌다"거나 "안 먹힌다"고 말할 수 없다. 표본이 규칙당 보류 1건뿐이다.

## 확인 필요 (결론 아님)
- LOG-20260907-02에서 reply_rate와 like_rate의 실측값이 둘 다 0.0315로 같다. 우연일 수도 있고 같은 필드를 두 번 읽은 것일 수도 있다. 이 원자료로는 가를 수 없다. 기준선이 생겨 채점되기 전에 `score-predictions` 의 지표 매핑을 확인할 것을 권한다.
- 스냅샷 4건은 h1/h24/h168 명목 창과 맞지 않아 제외됐다(조기·사후 1회성 `catchup` 관측). 그 글에 데이터가 없다는 뜻이 아니다. 남은 14개 스냅샷(post 8건)이 어느 엔트리와 연결되는지는 원자료에 없다.
- 안전장치 읽기: 보류가 전부 "표본 부족"이라는 사유로 걸렸다. 이건 채점기가 정상 작동한 결과이지 글이 부진했다는 근거가 아니다.

## 커버리지 (매칭 가능 병목 7/7, 갭 0)
- AWARENESS: 케이스 4곳 · 무브 6건
- TRUST: 케이스 4곳 · 무브 11건
- CONVERSION: 케이스 4곳 · 무브 7건
- RETENTION: 케이스 4곳 · 무브 6건
- UNIT_ECONOMICS: 케이스 5곳 · 무브 7건
- DISTRIBUTION: **케이스 3곳** · 무브 6건. 가장 얇은 쪽이다.
- SUPPLY: **케이스 3곳** · 무브 5건. 무브 수가 가장 적다.
- 0/1 케이스 병목은 없다. 다만 3곳이면 한 곳이 반려·강등될 때 바로 2곳 문턱에 닿는다.

## 다음 앵글 후보
- 근거 한계: 성과 데이터가 없어 성과로 앵글을 고를 수 없다. 원자료에 무브 이름도 없어 **무브 단위로 특정하지 못했다.** 아래는 병목 단위 후보이고, 구체 무브는 CMO가 케이스 목록에서 고른다.
- 후보는 아래 `## 카드 후보`에 적는다.

## 이 해설의 검토 절차 (원칙 §0)
- 검토한 것: 보류의 사유를 4건(h168 없음)과 2건(기준선 0건)으로 갈랐고, 채점 불가를 보류와 분리했다. 앵글 근거를 성과에서 커버리지로 옮겼다.
- 개선한 것: 0.0315 중복 값을 의심 항목으로 올렸다. "성과가 나쁘다/좋다" 결론은 쓰지 않았다.
- 못 한 것: 스냅샷 수집 상태와 엔트리-글 연결은 DB 접근이 없어 확인하지 못했다.

## 카드 후보
- SUPPLY 병목 무브 1개 — 케이스 3곳·무브 5건으로 7개 병목 중 무브가 가장 적다. 성과 근거가 없는 지금은 매칭 기반이 가장 얇은 곳부터 쓰는 것이 낫다.
- DISTRIBUTION 병목 무브 1개 — 케이스 3곳으로 최소선이다. 한 곳이 빠지면 매칭이 불가능해지기 전에 글 소재를 먼저 확보한다.
- AWARENESS 병목 무브 1개 — 케이스 4곳·무브 6건으로 여유가 있다. 이미 채점 대기 중인 보류 건과 같은 병목이 겹치지 않는지 확인한 뒤, 기준선 표본(4건 이상)을 빨리 쌓을 비교군으로 쓴다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-15-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-15 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-16T09:12:30.293Z)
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
- ℹ️ Notion 푸시: lks-zero-paid-shutdown-438100b7ffb481c89de2caf9a26c3c16 ✅ DISCOVERY-2026-12-15 → https://app.notion.com/p/DISCOVERY-2026-12-15-438100b7ffb481a9868add3d3ef57950 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-16-CMO-2 기록·재확인

_실행 키 `cmo-2026-12-15-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
