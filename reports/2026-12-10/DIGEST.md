# CMO 데일리 다이제스트 2026-12-10

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 7시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-10 (sa-cmo-analyst)

**결론: 오늘 채점으로는 어떤 훅·규칙의 효과도 판정할 수 없다. 채점된 예측은 전부 보류다. 커버리지는 7/7이라 갭이 없다. 병목은 수요나 케이스 부족이 아니라 h168 실측 수집이다.**

## 채점 (예측 대 실측)
- 유효 0 / 무효 0 / **보류 6 (표본 부족·확인 불가)**. 보류는 성공으로도 실패로도 세지 않았다.
- 판정 로그 23개 중 예측이 달린 엔트리는 4개다. 그중 3개가 채점 대상이었고, 3개 모두 보류(score 0)다.
- 나머지 1개(LOG-20260907-01)는 연결된 발행 글이 없어 **채점 불가**다. 0건이 아니라 확인 불가다.
- 예측 항목은 총 7개다. 보류 6개는 위 3개 엔트리에서 나왔다. 7번째 항목은 채점 불가 엔트리에 속한다고 추정하지만, 출력에 명시되지 않아 확인하지 못했다.
- 보류 사유는 두 가지다.
  - LOG-20260906-01, LOG-20260907-03(각 2항목): h168 스냅샷이 없다.
  - LOG-20260907-02(2항목): 부트스트랩 구간이다. 기준선 표본이 0건이고, 채점 최소는 4건이다.
- 부트스트랩 구간의 값은 참고값이다. 이걸로 "이 훅이 먹힌다"는 결론은 내지 않는다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 규칙 모두 유효 0 / 무효 0 / 보류 1이다. Wilson 하한은 전부 계산되지 않았다.
- 규칙마다 표본이 1건이라 신뢰도를 말할 수 없다. 6개 규칙 모두 "근거 없음" 상태다.

## 확인 못 한 것
- **h168 스냅샷이 없는 이유.** 로그 ID가 09-06, 09-07이라 오늘(12-10)까지 약 3개월이 지났다. 이 두 건은 "아직 시점이 안 됐다"로 읽을 수 없고, 수집 실패 가능성이 크다. 이건 날짜로 한 추정이고 직접 확인하지 못했다. CTO 쪽 collect-metrics 점검이 필요하다.
- **LOG-20260907-02의 reply_rate와 like_rate 실측이 둘 다 0.0315로 같다.** 우연인지 집계 오류인지 이 출력만으로는 구분할 수 없다. 이 값은 근거로 쓰지 않는다.
- **제외한 스냅샷 4건.** 명목 창(h1/h24/h168)과 나이가 안 맞아 뺐다. 그 글에 데이터가 없다는 뜻은 아니다.
- **무브 단위 후보를 못 만든 이유.** 이 원자료에는 케이스·무브 제목과 발행 이력이 없다. 아래 후보는 병목 단위이고, 구체 무브는 `case-match.mjs` 매칭으로 정해야 한다.
- 이번 호출에서 `threads-report.mjs`는 실행되지 않았다. 발행 건수와 views 분포는 확인하지 못했다.

## 커버리지
- 매칭 가능 병목 **7/7**. 케이스 0~1곳인 갭은 없다.
- 상대적으로 얇은 병목: DISTRIBUTION(케이스 3곳·무브 6건), SUPPLY(케이스 3곳·무브 5건). 매칭 하한 2곳 위로 여유가 1곳뿐이다.
- 무브가 가장 많은 병목: TRUST(케이스 4곳·무브 11건). 선택지가 넓다.
- UNIT_ECONOMICS는 케이스가 5곳으로 가장 많다.

## 다음 앵글 후보
- 후보는 병목 단위 3개다. 보류가 풀리기 전에는 어느 쪽이 더 잘 먹히는지 알 수 없다.
- 우선순위는 근거가 아니라 "예측 표본을 새로 쌓을 수 있는가"로 정했다.

## 카드 후보
- TRUST 병목에서 무브 1개 — 무브 11건으로 선택지가 가장 넓다. 새 글이 쌓여야 규칙 표본이 생기는데, 아직 6개 규칙 모두 n=1 보류라 첫 표본을 만들기 좋다. 예측 6필드를 빠짐없이 기록한다.
- UNIT_ECONOMICS 병목에서 케이스를 달리한 무브 1개 — 케이스가 5곳이라 같은 병목 안에서 케이스만 바꿔 비교할 수 있다. 부트스트랩 구간(기준선 0건)에서 변수를 하나만 바꾸는 쪽이 읽기 쉽다.
- DISTRIBUTION 또는 SUPPLY 병목에서 무브 1개 — 케이스 3곳으로 가장 얇아 갭 직전이다. 승인 케이스 수가 더 줄기 전에 커버리지를 쓰면서 지켜볼 필요가 있다. 소재가 약해 보이면 후보에서 뺀다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-10-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-10 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-11T10:13:23.135Z)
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
- ℹ️ Notion 푸시: s-paid-supply-never-ca-433100b7ffb48102b0addf8247c9af70 ✅ DISCOVERY-2026-12-10 → https://app.notion.com/p/DISCOVERY-2026-12-10-433100b7ffb481aea8fcf4a7911994b4 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-11-CMO 기록·재확인

_실행 키 `cmo-2026-12-10-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
