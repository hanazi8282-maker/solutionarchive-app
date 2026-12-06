# CMO 데일리 다이제스트 2026-12-05

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 287시간 경과) — /dashboard 에서 연결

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

# 2026-12-05 성과 해설 (sa-cmo-analyst)

## 결론 (맨 위 3줄)
- 지금 채점으로 규칙을 평가할 수 없다. 채점된 예측 6항목이 전부 보류이고, 유효·무효는 0건이다.
- 커버리지는 매칭 가능 병목 7/7로 갭이 없다. 다만 SUPPLY와 DISTRIBUTION은 케이스가 3곳뿐이라 가장 얇다.
- 다음 앵글은 성과가 아니라 커버리지 여유를 기준으로 고른다. 근거가 되는 성과 데이터가 아직 없기 때문이다.

## 채점 (예측 대 실측)
- **유효 0 / 무효 0 / 보류 6**. 6은 채점 대상 엔트리 3개에 달린 항목 수이고, 유효·무효·보류를 합쳐 센 값이 아니다.
- 원자료의 예측 항목 7개 중 나머지 1개는 채점 불가 엔트리(LOG-20260907-01)에 속하는 것으로 보이지만, 원자료에 명시는 없다. 아래 "확인 못 한 것"에 적었다.
- **채점 불가 1건**: LOG-20260907-01은 연결된 발행 글이 없다. 실패가 아니라 확인 불가다.
- 보류 사유는 두 가지다.
  - h168 스냅샷 없음: LOG-20260906-01 (2항목), LOG-20260907-03 (2항목). 아직 그 시점이 안 됐거나 수집에 실패했다. 어느 쪽인지는 이 자료로 가를 수 없다.
  - 부트스트랩 구간(기준선 표본 0건, 4건 미만은 채점하지 않음): LOG-20260907-02 (2항목).
- LOG-20260907-02의 실측값은 reply_rate와 like_rate가 둘 다 0.0315로 같다. 우연일 수 있지만, 지표 매핑이 겹친 것인지 확인이 필요하다.
- 부트스트랩 구간의 값은 참고용이다. "이 훅이 먹힌다"는 결론에 쓰지 않는다.

## 규칙별 신뢰도
- 규칙 6개(C-12, G-4, G-8, H3, P-03, P-09)는 전부 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산되지 않았다.
- 표본이 전부 n=0이라 어느 규칙도 우열을 말할 수 없다.

## 스냅샷 품질
- 실측 스냅샷은 14개(글 8건)다.
- 스냅샷 4건은 h1/h24/h168 창과 맞지 않아 제외됐다(조기·사후 1회성 관측 'catchup'). 그 글에 데이터가 없다는 뜻은 아니다.
- 채점 가능한 h168 스냅샷이 몇 건인지는 원자료에서 알 수 없다.

## 커버리지 갭
- 매칭 가능 병목은 **7/7**이다. 케이스 0~1곳인 갭 병목은 없다.
- 케이스 수가 가장 적은 병목은 DISTRIBUTION(3곳·6무브)과 SUPPLY(3곳·5무브)다. SUPPLY는 무브도 5건으로 가장 적다.
- AWARENESS, TRUST, CONVERSION, RETENTION은 4곳이고, UNIT_ECONOMICS는 5곳이다.
- 케이스가 3곳이면 하나가 반려되거나 숨겨질 때 매칭 가능 하한(2곳)에 바로 근접한다.

## 확인 못 한 것
- 누적 발행 건수: 부트스트랩 문턱(10건)을 넘었는지 알 수 없다. 스냅샷이 있는 글은 8건이다.
- 예측 항목 7개 중 6개만 원자료에 나열됐다. 나머지 1개는 채점 불가 엔트리 몫일 가능성이 높다.
- 규칙 6개와 엔트리의 대응 관계가 원자료에 없어, 어느 규칙이 어느 글에 걸렸는지 말할 수 없다.
- 무브 단위 정보가 없다. 아래 후보는 병목 단위이고, 구체 무브는 CMO가 `case-match.mjs`로 고른다.
- `threads-report.mjs` 결과를 받지 못해 조회수·views<100 여부도 확인하지 못했다.

## 다음 앵글 후보 (병목 단위, 최대 3개)
- **SUPPLY** (케이스 3곳·5무브): 병목 중 무브가 가장 적다. 채점 근거가 없는 지금은 얇은 쪽을 먼저 두껍게 하는 편이 낫다.
- **DISTRIBUTION** (케이스 3곳·6무브): 케이스 3곳이라 매칭 하한 여유가 가장 작다.
- **AWARENESS** (케이스 4곳·6무브): 무브 수가 SUPPLY와 비슷하게 적은데 케이스는 4곳이라, 이 병목에서 첫 h168 실측을 쌓기 쉽다.

## 카드 후보
- SUPPLY 병목 무브 1개 — 병목 7개 중 무브가 가장 적은 5건(케이스 3곳)이라 얇은 쪽부터 보강한다. 성과 근거가 아직 없어 커버리지 기준으로 고른 후보다.
- DISTRIBUTION 병목 무브 1개 — 케이스 3곳으로 매칭 하한(2곳)과의 여유가 가장 작다.
- AWARENESS 병목 무브 1개 — 무브 6건에 케이스 4곳이라 보강 여지가 있고, 규칙 신뢰도가 전부 n=0인 지금 새 실측을 쌓기 좋다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-05-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-05 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-06T01:40:44.787Z)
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
- ℹ️ Notion 푸시: founders-left-shutdown-42e100b7ffb481eaa01ff902d27989b2 ✅ DISCOVERY-2026-12-05 → https://app.notion.com/p/DISCOVERY-2026-12-05-42e100b7ffb481809804fbbf02a9c53d 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-06-CMO 기록·재확인

_실행 키 `cmo-2026-12-05-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
