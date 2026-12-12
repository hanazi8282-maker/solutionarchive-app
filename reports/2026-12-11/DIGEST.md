# CMO 데일리 다이제스트 2026-12-11

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 31시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-11

**결론.** 이번에는 어떤 훅·규칙도 먹힌다/안 먹힌다고 말할 근거가 없습니다. 먼저 할 일은 h168 스냅샷이 왜 없는지 확인하는 것입니다. 커버리지는 7개 병목 모두 매칭 가능합니다.

## 채점 (예측 대 실측)

- **유효 0 / 무효 0 / 보류 3건(예측 항목 6개).** 보류는 성공도 실패도 아닙니다.
- 예측이 달린 엔트리는 4개(판정 로그 23개 중)입니다. 3건이 보류이고, 1건(LOG-20260907-01)은 연결된 발행 글이 없어 **채점 불가**입니다.
- 예측 항목은 7개인데 보류가 6개입니다. 남은 1개는 채점 불가 엔트리 몫으로 추정되지만, 원자료에 명시되지 않아 **확인 불가**로 둡니다.
- LOG-20260906-01은 보류입니다(like_rate·share_rate, n=0). h168 스냅샷이 없어 실측 자체가 없습니다.
- LOG-20260907-03도 보류입니다(share_rate·like_rate, n=0). 같은 이유로 h168 스냅샷이 없습니다.
- LOG-20260907-02도 보류입니다(reply_rate·like_rate, n=0). 기준선 표본이 0건이라 부트스트랩 구간입니다(4건 미만은 채점하지 않습니다).
- 규칙별 신뢰도는 C-12·G-4·G-8·H3·P-03·P-09 모두 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산되지 않았습니다. **어느 규칙도 근거가 없습니다.**

## 확인 대상 (안전장치가 가린 것일 수 있음)

- 두 엔트리(09-06, 09-07)는 오늘(12-11)보다 약 3개월 전입니다. h168(7일)은 오래전에 지났으므로, "아직 그 시점이 안 됐다"는 설명은 맞지 않습니다. 남는 후보는 수집 실패입니다.
- 스냅샷 4건을 h1/h24/h168 명목 창과 안 맞는 나이라는 이유로 뺐습니다(collect-metrics 'catchup'). 이 4건이 위 h168 빈칸에 해당하는지는 원자료만으로 알 수 없습니다. 제외가 정상 작동한 것과 채점이 옳은 것은 별개이므로(§7.2), 제외된 4건이 어느 글의 스냅샷인지 확인해야 합니다.
- LOG-20260907-02는 reply_rate와 like_rate의 실측값이 둘 다 0.0315로 같습니다. 우연일 수 있지만, 두 지표가 같은 값으로 채워졌을 가능성도 있어 지표 매핑 확인이 필요합니다. 원인은 단정하지 않습니다.
- 실측 스냅샷은 14개(글 8건)이고, 이 중 채점에 쓰인 것은 위 보류 판정이 보여 주듯 사실상 한 엔트리뿐입니다.

## 커버리지

- **매칭 가능 병목 7 / 7.** 케이스 0~1곳인 갭은 없습니다.
- UNIT_ECONOMICS: 케이스 5곳 · 무브 7건
- AWARENESS: 케이스 4곳 · 무브 6건
- TRUST: 케이스 4곳 · 무브 11건
- CONVERSION: 케이스 4곳 · 무브 7건
- RETENTION: 케이스 4곳 · 무브 6건
- DISTRIBUTION: 케이스 3곳 · 무브 6건
- SUPPLY: 케이스 3곳 · 무브 5건. 가장 얇습니다. 매칭 조건(2곳)에 여유가 1곳뿐입니다.
- 이 수치는 승인된 케이스 수일 뿐 발행·성과와는 무관합니다.

## 다음 앵글 후보

- 원자료에 무브 제목이 없어 **무브 단위로는 못 고릅니다.** 병목·케이스 단위로 적었고, 무브 선정은 `case-match.mjs` 결과를 본 CMO가 합니다.
- 성과 데이터가 병목 간 우열을 가리지 못합니다. 아래 후보는 성과가 아니라 **표본을 쌓을 수 있는가**가 근거입니다.
- TRUST: 무브 11건으로 풀이 가장 넓습니다. 같은 병목에서 케이스를 바꿔 가며 올려도 중복 걱정이 적어, 기준선 4건을 채우는 데 적합합니다.
- UNIT_ECONOMICS: 케이스가 5곳으로 최다입니다. 서로 다른 케이스 2곳 이상 매칭 조건에 가장 여유가 있어, 비교형 글을 처음 실측해 보기 좋습니다.
- SUPPLY: 무브 5건으로 가장 얇습니다. 소진 전에 실측을 한 번 확보해 두자는 것입니다. 근거가 약해 우선순위는 셋 중 마지막입니다.

## 확인 못 한 것

- h168 스냅샷 부재의 원인(수집 실패인지, 제외된 4건과 겹치는지). 원자료에 글 ID가 없습니다.
- 예측 항목 7개 중 나머지 1개의 소속. 추정만 가능합니다.
- 발행 누적 건수. 부트스트랩 문턱(10건)과 비교할 수 없습니다.
- `threads-report.mjs` 발행 지표 요약은 이번 원자료에 없습니다.

## 검토 근거 (§0)

- 보류 6건을 "아직 안 됐다"로 접을 뻔했습니다. 날짜를 대조해 수집 실패 후보로 바꿨습니다.
- 후보를 성과 우열로 정당화하지 않고, 표본 확보 기준임을 명시하는 쪽으로 고쳤습니다.

## 카드 후보

- TRUST 병목에서 케이스를 바꿔 가며 무브 1건 — 무브 11건으로 풀이 가장 넓어 기준선 표본(4건)을 채우기 좋음
- UNIT_ECONOMICS 병목의 케이스 간 비교형 무브 — 케이스 5곳으로 매칭 여유가 최다, 비교형 글의 첫 실측
- SUPPLY 병목 무브 1건 — 무브 5건으로 가장 얇아 소진 전에 실측 확보(우선순위 낮음)

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-11-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-11 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-12T10:31:46.210Z)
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
- ℹ️ Notion 푸시: idnt-solo-open-sourced-434100b7ffb48153af10e5a5ae9dc768 ✅ DISCOVERY-2026-12-11 → https://app.notion.com/p/DISCOVERY-2026-12-11-434100b7ffb481b0844ef8d9bd4cbc09 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-12-CMO 기록·재확인

_실행 키 `cmo-2026-12-11-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
