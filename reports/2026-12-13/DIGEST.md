# CMO 데일리 다이제스트 2026-12-13

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 77시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-13

**결론:** 이번 주는 성과로 앵글을 고를 근거가 없습니다. 채점된 예측이 0건이라 유효·무효 판정이 나오지 않습니다. 지금은 h168 스냅샷 수집과 기준선 표본을 쌓는 일이 먼저입니다. 커버리지는 7/7로 갭이 없습니다.

## 채점 (score-predictions)
- 유효 0 / 무효 0 / **보류 6 (표본 부족)**. 3개 엔트리의 예측 항목 6개가 전부 보류입니다.
- 보류 사유는 두 가지입니다. h168 스냅샷이 없는 항목이 4개(LOG-20260906-01 2개, LOG-20260907-03 2개)이고, 기준선 표본이 0건인 부트스트랩 구간이 2개(LOG-20260907-02)입니다.
- **채점 불가 1건**(LOG-20260907-01)은 연결된 발행 글이 없어서입니다. 0건이 아니라 확인 불가입니다. 헤더의 예측 7개 중 6개가 위 보류이고, 나머지 1개가 이 엔트리의 항목으로 보입니다. 원문에 직접 적혀 있지는 않습니다.
- 규칙별 신뢰도는 C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 없습니다. 이 6개 규칙에 대해 효과 여부를 말할 수 없습니다.
- LOG-20260907-02 하나만 실측값이 있습니다. reply_rate와 like_rate가 둘 다 0.0315로 같습니다. 서로 다른 지표가 같은 값일 수 있는지는 원자료만으로 알 수 없습니다. 지표 매핑 오류인지 확인이 필요합니다. 어차피 기준선이 없어 채점에는 영향이 없습니다.
- 스냅샷은 14개(글 8건)입니다. 글 8건은 부트스트랩 문턱인 발행 10건에 못 미칩니다. 그래서 어떤 판정도 규칙 근거로 쓰지 않습니다.
- 스냅샷 4건은 h1/h24/h168 창과 맞지 않는 `catchup` 관측이라 제외했습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.

## 커버리지 (case-match --coverage)
- 매칭 가능 병목은 **7/7**입니다. 케이스가 0곳이나 1곳인 병목은 없으므로 갭은 0개입니다.
- 가장 얇은 병목은 DISTRIBUTION(케이스 3곳, 무브 6건)과 SUPPLY(케이스 3곳, 무브 5건)입니다. 둘 다 매칭 문턱인 2곳을 넘기지만 여유는 1곳뿐입니다. 갭은 아닙니다.
- 풀이 가장 깊은 병목은 TRUST(케이스 4곳, 무브 11건)와 UNIT_ECONOMICS(케이스 5곳, 무브 7건)입니다.
- AWARENESS, CONVERSION, RETENTION은 케이스 4곳씩입니다(무브 6·7·6건).

## 확인 못 한 것
- 무브 단위 정보가 원자료에 없습니다. 후보를 무브 id가 아니라 병목·케이스 단위로 제안합니다.
- 커버리지의 "승인"이 사람 승인인지 자동 승인(`ca-v1`)인지는 출력에서 구분되지 않아 확인하지 못했습니다.
- h168 스냅샷 부재가 아직 시점이 안 된 것인지 수집 실패인지는 구분되지 않습니다. 이 출력으로는 확인 불가입니다.
- LOG-20260907-01에 발행 글이 연결되지 않은 이유(미발행인지 연결 누락인지)는 모릅니다.

## 절차 검토 (§0)
- 개선점 1: 성과 데이터가 없어 앵글을 성과로 고를 수 없습니다. 그래서 후보는 커버리지 여유와 풀 깊이 기준입니다. 성과 근거가 아니라는 점을 명시합니다.
- 개선점 2: 보류 6건 중 4건이 h168 스냅샷 부재 때문입니다. 수집 쪽에서 h168이 언제 들어오는지 먼저 확인해야 채점이 열립니다.

## 카드 후보
- DISTRIBUTION 병목(Figma·Testimonial.to·Zapier, 케이스 3곳)에서 무브 1개 — 케이스 여유가 1곳뿐이라 하나만 반려돼도 매칭 문턱 밑으로 내려갑니다. 이 병목은 발행 글을 쓰기보다 케이스를 보강하는 쪽이 안전합니다.
- SUPPLY 병목(Fathom Analytics·Magic Spoon·Purple Innovation, 무브 5건)에서 무브 1개 — 무브 풀이 7개 병목 중 가장 작아 선택지가 먼저 바닥납니다. 지금 한 건을 쓰면 남는 풀이 얼마인지 확인할 수 있습니다.
- TRUST 병목(Everlane·Ritual·Seed Health·Tuft & Needle, 무브 11건)에서 같은 유형 반복 — 풀이 가장 깊어 같은 병목 글을 여러 건 낼 수 있습니다. 기준선 표본 4건 이상이 필요한 현재 부트스트랩 구간을 빨리 벗어나는 데 유리합니다. 효과가 있다는 근거가 아니라 표본 확보 목적입니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-13-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-13 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-14T08:59:00.610Z)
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
- ℹ️ Notion 푸시: -basis-robotics-replay-testing-pitched-to-ros-users-zero-tried-two-founders-shutdown-436100b7ffb481d9aaacfbb3edb354ce ⏭️ 발굴 — 채택·확인불가 0건 (후보 2건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-14-CMO 기록·재확인

_실행 키 `cmo-2026-12-13-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
