# CMO 데일리 다이제스트 2026-12-04

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 263시간 경과) — /dashboard 에서 연결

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

# 성과 해설 — 2026-12-04

**지금 할 일: 채점으로 규칙 신뢰도를 판단할 수 있는 단계가 아닙니다.** 발행 글 수집이 먼저고, 커버리지는 7/7이라 조사를 서두를 이유가 없습니다.

- 유효 규칙 0개, 무효 규칙 0개입니다. 6개 규칙 전부 보류이고 Wilson 하한은 계산되지 않았습니다.
- `LOG-20260907-01` 은 연결된 발행 글이 없어 채점할 수 없습니다. 글을 연결하면 채점 대상이 됩니다. 연결은 사람 몫입니다.
- 아래 앵글 후보는 성과가 아니라 소재 여유로 고른 것입니다. 성과 근거는 아직 없습니다.

## 채점 (예측 대 실측)

- 유효 0 / 무효 0 / 보류(표본 부족) 3엔트리, 예측 항목 6개 / 채점 불가 1엔트리
- 판정 로그는 23엔트리입니다. 그중 예측이 달린 것은 4엔트리, 예측 항목은 7개입니다.
- 보류 3엔트리의 항목 6개는 `LOG-20260906-01`, `LOG-20260907-02`, `LOG-20260907-03` 에 각 2개씩입니다.
- 채점 불가 엔트리 `LOG-20260907-01` 의 항목 내역은 원자료에 없습니다. 항목 7개 중 나머지 1개가 거기 속하는지는 확인하지 못했습니다.
- `LOG-20260906-01` 은 like_rate·share_rate 둘 다 h168 스냅샷이 없습니다. 그 시점이 아직 안 된 것인지 수집에 실패한 것인지는 원자료로 구분되지 않습니다. 확인 불가입니다.
- `LOG-20260907-03` 도 share_rate·like_rate 둘 다 h168 스냅샷이 없고, 같은 확인 불가입니다.
- `LOG-20260907-02` 는 실측값이 있지만 기준선 표본이 0건입니다. 4건 미만은 채점하지 않으므로 부트스트랩 구간 보류입니다. 이 값은 규칙 근거로 쓰지 않습니다.
- ⚠️ `LOG-20260907-02` 의 reply_rate 와 like_rate 실측이 둘 다 0.0315로 똑같습니다. 우연일 수도 있고, 같은 분자를 읽은 것일 수도 있습니다. 원자료만으로는 가를 수 없어 확인 대상으로 남깁니다.
- 스냅샷은 14개(글 8건)입니다. 별도로 `catchup` 4건은 명목 창(h1/h24/h168)과 나이가 맞지 않아 뺐습니다. 14개가 그 4건을 뺀 뒤의 수인지는 원자료에 명시돼 있지 않습니다.

## 규칙별 신뢰도 (보류는 분모에서 뺌)

- C-12, G-4, G-8, H3, P-03, P-09: 유효 0 / 무효 0 / 보류 1. 6개 모두 n=1(보류)이라 신뢰도를 말할 수 없습니다.

## 커버리지

- 매칭 가능 병목은 7/7입니다. 케이스 0곳이거나 1곳인 갭은 없습니다.
- 여유가 가장 얇은 병목은 DISTRIBUTION(케이스 3곳·무브 6건)과 SUPPLY(케이스 3곳·무브 5건)입니다.
- 승인 케이스가 1곳만 빠져도 매칭 최소선(2곳)까지 1곳 여유만 남는 병목은 이 둘입니다.
- 가장 두터운 병목은 UNIT_ECONOMICS(케이스 5곳·무브 7건)입니다. 무브가 가장 많은 병목은 TRUST(케이스 4곳·무브 11건)입니다.
- 이 커버리지는 승인된 소재의 폭이지 성과 근거가 아닙니다. 어느 병목이 잘 먹히는지는 이 데이터로 판단할 수 없습니다.

## 자가검증 (§0)

- 검토한 것: 보류 사유 3종(h168 없음·부트스트랩·발행 글 없음)을 따로 세었고, 보류를 유효나 무효로 접지 않았습니다.
- 개선한 것: 후보를 "성과가 좋은 병목"이 아니라 "소재 여유 기준"으로 낮춰 적었습니다. 성과 데이터가 없는데 성과 기반처럼 쓰면 근거 없는 수치가 됩니다.
- 남은 한계: 원자료에 무브 ID가 없어 후보를 무브 단위로 못 지정했습니다. 병목 단위까지만 적었습니다.

## 확인 못 한 것

- h168 스냅샷이 없는 이유(시점 미도래 / 수집 실패): 발행 시각과 collect-metrics 로그가 필요합니다.
- `LOG-20260907-01` 의 예측 항목 내역과 연결할 글: 원자료에 없습니다.
- reply_rate = like_rate = 0.0315 가 우연인지 읽기 오류인지: 원 스냅샷 값이 필요합니다.
- 발행 누적이 10건에 도달했는지: `threads-report.mjs` 결과가 이번 원자료에 없어 확인하지 못했습니다.
- 후보를 어느 무브로 구체화할지: `case-match.mjs` 로 승인 무브 목록을 봐야 합니다.

## 카드 후보

- TRUST 병목 무브 — 승인 무브 11건으로 소재가 가장 많습니다. 기준선이 0건이라 같은 병목에서 형식을 맞춘 글을 반복해 4건 기준선부터 쌓기에 적합합니다. (무브는 `case-match.mjs` 로 선정)
- UNIT_ECONOMICS 병목 무브 — 서로 다른 케이스가 5곳으로 가장 많습니다. TRUST와 번갈아 발행하면 병목 간 비교 표본이 생깁니다. (무브는 `case-match.mjs` 로 선정)
- DISTRIBUTION 병목 무브 — 케이스 3곳으로 여유가 가장 얇은 쪽입니다. 앵글로 쓰는 것과 별개로 승인 케이스를 보충해 두면 매칭 불가를 막을 수 있습니다. (무브는 `case-match.mjs` 로 선정)

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-04-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-04 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-05T02:25:30.530Z)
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
- ℹ️ Notion 푸시: ✅ 대기함 설명서 동기화 1150자 ✅ DISCOVERY-2026-12-04 → https://app.notion.com/p/DISCOVERY-2026-12-04-42d100b7ffb481a29962dda20e5106f6 푸시 완료 — 초안 0건 · 신규케이스 0건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-05-CMO 기록·재확인

_실행 키 `cmo-2026-12-04-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
