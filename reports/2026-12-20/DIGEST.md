# CMO 데일리 다이제스트 2026-12-20

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 236시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 2026-12-20

- **결론:** 규칙 신뢰도는 판단할 수 없습니다. 채점 가능한 항목 6개가 전부 보류이고, 유효·무효는 0입니다. 어떤 훅도 먹힌다/안 먹힌다고 결론 내리지 마세요.
- **먼저 할 일:** h168 스냅샷이 없는 두 건(LOG-20260906-01, LOG-20260907-03)이 수집 실패인지 확인해야 합니다. 채점 불가 1건(LOG-20260907-01)은 발행 글 연결이 필요합니다.
- **커버리지:** 갭은 없습니다. 7개 병목 모두 케이스 3곳 이상으로 매칭 가능합니다.

## 채점 (예측 항목 기준)

- **유효 0 / 무효 0 / 보류 6**, 이 6건을 분모에서 뺍니다. 보류를 성공이나 실패로 세지 않았습니다.
- 보류 6건 중 4건은 h168 스냅샷이 없고, 2건은 부트스트랩 구간입니다(기준선 표본 0건, 4건 미만은 채점하지 않음).
- h168 스냅샷 없음 4건: LOG-20260906-01(like_rate, share_rate), LOG-20260907-03(share_rate, like_rate).
- 부트스트랩 구간 2건: LOG-20260907-02(reply_rate, like_rate).
- 채점 불가 1건(엔트리 단위): LOG-20260907-01, 연결된 발행 글이 없습니다. 이것은 0건이 아니라 확인 불가입니다.
- 예측 항목은 총 7개인데 채점 결과에는 6개만 보입니다. 나머지 1개는 채점 불가 엔트리 몫으로 추정하지만, 출력에 명시되어 있지 않아 확정하지 않습니다.
- 스냅샷 4건은 h1/h24/h168 창과 맞지 않아 제외됐습니다(catchup 1회성 관측). 해당 글에 데이터가 없다는 뜻은 아닙니다. 실측 스냅샷은 14개(post 8건)입니다.

## 규칙별 신뢰도

- 규칙 6개(C-12, G-4, G-8, H3, P-03, P-09)가 모두 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산되지 않았습니다.
- 규칙마다 표본이 n=1(보류)이라 우열을 가릴 근거가 없습니다.

## 이상 징후 (원인은 확정하지 않음)

- **LOG-20260907-02:** reply_rate와 like_rate의 실측값이 둘 다 0.0315로 같습니다. 우연일 수도 있고 지표 매핑 오류일 수도 있습니다. 기준선이 0건이라 어느 쪽이든 채점에는 쓰이지 않았지만, 지표 정의를 확인할 가치가 있습니다.
- **h168 스냅샷 없음 2건:** 엔트리 ID는 9월 6~7일인데 오늘은 12월 20일입니다. 발행일이 ID 날짜와 같다면 168시간 창은 이미 지났으므로 "아직 시점이 안 됐다"보다 수집 실패 쪽이 유력합니다. 발행일이 ID 날짜와 같은지는 이 자료로 확인할 수 없습니다.

## 커버리지

- **매칭 가능 병목 7/7.** 케이스 0~1곳인 갭은 없습니다.
- 여유가 가장 얇은 병목은 DISTRIBUTION(3곳, 무브 6건: Figma, Testimonial.to, Zapier)과 SUPPLY(3곳, 무브 5건: Fathom Analytics, Magic Spoon, Purple Innovation)입니다. 케이스 1곳만 빠져도 2곳 기준에 걸리기 직전입니다.
- 가장 두꺼운 병목은 TRUST(무브 11건, 4곳)와 UNIT_ECONOMICS(5곳, 무브 7건)입니다.
- 무브 단위 내용은 자료에 없어서, 아래 후보는 병목·케이스 단위로만 제안합니다.

## 확인 못 한 것

- 무브별 내용과 발행 이력은 주어진 자료에 없어서, 무브 단위 앵글은 고르지 못했습니다.
- 발행 누적 건수는 자료에 없습니다. 부트스트랩 구간 해제 여부는 확인 불가입니다.
- `threads-report.mjs`(발행 지표 요약)는 이번 입력에 없어서 views 기준 표본 부족 여부를 따로 보지 못했습니다.

## 검토 근거 (§0)

- 자가검증: 이번 주 보고의 핵심은 새 앵글이 아니라 측정 파이프라인(h168 수집, 글 연결)입니다.
- 개선: 후보를 "성과가 좋았던 것"이 아니라 "표본을 쌓기 좋은 것"으로 골랐습니다. 성과 근거가 아직 0이기 때문입니다.

## 카드 후보

- TRUST 병목(Everlane, Ritual, Seed Health, Tuft & Needle): 승인 무브가 11건으로 가장 많아 훅을 바꿔 가며 예측·실측 표본을 쌓기에 가장 좋고, 지금은 채점 가능한 표본이 0입니다.
- UNIT_ECONOMICS 병목(케이스 5곳: Bannerbear, Blueland, Plausible Analytics, Shyp, Harry's): 케이스가 가장 다양해 서로 다른 케이스를 비교하는 앵글을 만들 수 있고, 한 곳이 빠져도 매칭이 유지됩니다.
- CONVERSION 병목(ConvertKit, 종근당건강 락토핏, Notion, Slack): 무브 7건에 케이스 4곳이라 여유가 있고, 얇은 DISTRIBUTION·SUPPLY(각 3곳)를 소모하지 않으면서 표본을 늘릴 수 있습니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-20-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-20 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-20T23:30:07.133Z)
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
- ℹ️ Notion 푸시: nds-1-paid-self-killed-43c100b7ffb4817397aae4967cd1c2ac ✅ DISCOVERY-2026-12-20 → https://app.notion.com/p/DISCOVERY-2026-12-20-43c100b7ffb481adb22dc57234d509c0 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-21-CMO 기록·재확인

_실행 키 `cmo-2026-12-20-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
