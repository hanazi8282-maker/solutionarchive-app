# CMO 데일리 다이제스트 2026-12-08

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

# 성과 해설 — 2026-12-08

- **결론: 이번 주기에는 판정이 하나도 확정되지 않았습니다.** 규칙 신뢰도는 채점이 쌓일 때까지 근거로 쓰지 마세요.
- **병목 7개가 모두 매칭 가능합니다.** 커버리지 갭은 0이라, 앵글은 갭 메우기가 아니라 얇은 병목 쪽으로 고르면 됩니다.
- **수집 쪽 확인이 먼저입니다.** 09-06·09-07 로그 2건의 h168 스냅샷이 3개월째 없습니다. 아래 "확인 못 한 것"에 적었습니다.

## 채점 (예측 대 실측)
- **유효 0 / 무효 0 / 보류 6항목(엔트리 3건, 표본 부족).** 보류는 실패도 성공도 아닙니다.
- 보류 사유 ① h168 스냅샷 없음(확인 불가) 4항목: LOG-20260906-01 의 like_rate·share_rate, LOG-20260907-03 의 share_rate·like_rate.
- 보류 사유 ② 부트스트랩 구간(기준선 표본 0건, 4건 미만은 채점하지 않음) 2항목: LOG-20260907-02 의 reply_rate·like_rate.
- **채점 불가 1건:** LOG-20260907-01 은 연결된 발행 글이 없습니다. 0건이 아니라 확인 불가입니다.
- **규칙별 신뢰도(C-12·G-4·G-8·H3·P-03·P-09):** 6개 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산되지 않았습니다. 어느 규칙도 "먹힌다/안 먹힌다"로 결론 낼 수 없습니다.
- **규모:** 판정 로그 23개 중 예측이 달린 것은 4개뿐입니다. 실측 스냅샷은 14개(글 8건)입니다. 스냅샷 4건은 h1/h24/h168 창에 안 맞아 제외했습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.
- **LOG-20260907-02 의 실측값:** reply_rate 와 like_rate 가 둘 다 0.0315입니다. 우연일 수도 있고 같은 값을 두 번 읽은 것일 수도 있습니다. 원자료만으로는 구분할 수 없습니다.

## 커버리지
- **매칭 가능 병목 7/7.** 갭(케이스 0~1곳)은 없습니다.
- 가장 얇은 병목은 케이스 3곳입니다. SUPPLY(무브 5건)와 DISTRIBUTION(무브 6건)이 해당하고, 한 곳만 빠져도 매칭이 끊깁니다.
- AWARENESS·TRUST·CONVERSION·RETENTION 은 케이스 4곳, UNIT_ECONOMICS 는 5곳(무브 7건)입니다.
- TRUST 는 무브 11건으로 가장 두껍습니다. 소재가 이미 충분하다는 뜻입니다.

## 확인 못 한 것
- **h168 스냅샷이 왜 없는지:** 09-06·09-07 로그라면 지금은 시간이 지나 "아직 안 됨"일 가능성이 낮습니다. 다만 이 날짜가 발행일인지 판정 기록일인지 원자료만으로는 알 수 없습니다. 수집 실패라면 `collect-metrics` 쪽 점검이 필요합니다.
- **예측 항목 수 7 중 6만 보입니다.** 1개는 채점 불가 엔트리의 것으로 추정하지만 확인하지 못했습니다.
- **발행 누적이 10건을 넘었는지:** 원자료에 `threads-report` 출력이 없어 알 수 없습니다. 부트스트랩 구간 판정을 규칙 근거로 쓰지 않는다는 원칙은 그대로 적용합니다.
- **무브 단위 후보를 못 고른 이유:** 커버리지 출력에 무브 내용이 없습니다. 아래 후보는 병목·케이스 단위로만 적고, 구체 무브는 CMO 가 승인 무브 목록에서 고릅니다.

## 카드 후보
- SUPPLY (Fathom Analytics·Magic Spoon·Purple Innovation 중 무브 선택): 케이스가 3곳뿐입니다. 이 병목에서 글이 나가야 매칭 성립 여부와 성과 표본이 먼저 쌓입니다.
- DISTRIBUTION (Figma·Testimonial.to·Zapier 중 무브 선택): 케이스 3곳, 무브 6건으로 SUPPLY 와 같이 얇습니다. 발행 글이 늘어야 h168 채점이 시작됩니다.
- TRUST (Everlane·Ritual·Seed Health·Tuft & Needle 중 무브 선택): 무브 11건으로 소재가 가장 많습니다. 기준선 표본(4건 이상)을 가장 빨리 채울 수 있어, 보류 6항목의 부트스트랩 구간을 벗어나는 데 쓸 수 있습니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-08-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-08 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-09T04:46:11.082Z)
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
- ℹ️ Notion 푸시: lapse-after-api-change-431100b7ffb481e2aae9d090aef10e60 ✅ DISCOVERY-2026-12-08 → https://app.notion.com/p/DISCOVERY-2026-12-08-431100b7ffb4812f9fb1f700dfd97227 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-09-CMO 기록·재확인

_실행 키 `cmo-2026-12-08-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
