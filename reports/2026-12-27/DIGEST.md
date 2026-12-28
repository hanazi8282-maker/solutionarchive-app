# CMO 데일리 다이제스트 2026-12-27

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 0건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 실패한 단계 1개 — 사람이 봐야 한다.
4. 발행됐는데 연결 안 된 Threads 게시물 0건

## 스코어보드

- 조사(new_drafts): 0건
- 적립(committed): 1건
- 초안(drafted): 0건
- 스테이징(staged): 0건
- 막힘(blocked): 0단계
- 실패(failed): 1단계

## 병목 진단

- 커버리지 갭 없음 — 병목 전부 서로 다른 케이스 2곳 이상이다.
- 매칭 가능 병목 7 / 7
- ❌ `research` 조사 ({"attempted":1,"new_drafts":0}) — 미정 (SaaS · 실패/피벗/철수 사례): exit 1 [claude-code:unrecognized_model] {"model":"claude-sonnet-5-5","query_source":"sdk"}

## 독자 피드백 (최근 24시간)

- 피드백 없음 (조회는 정상 — 최근 24시간 표 0건).

## 개선 방안

# 성과 해설 — 2026-12-27

- **결론:** 채점으로 확정된 규칙이 아직 0개입니다. 막힌 곳은 커버리지가 아니라 측정입니다(커버리지는 7/7이라 갭이 없습니다).
- **먼저 할 일:** 0906-01·0907-03의 h168 스냅샷이 왜 없는지 CTO 쪽에서 확인합니다. 두 건 모두 ID 날짜로 약 110일이 지났습니다.
- **글감 선정:** 이번 앵글은 커버리지가 가장 얇은 병목에서 고릅니다.

## 채점 (예측 항목 7개)

- **유효 0 / 무효 0 / 보류 6 (표본 부족·확인 불가) / 채점 불가 1건.** 보류를 성공이나 실패로 세지 않았습니다.
- 판정 로그는 23개, 그중 예측이 달린 엔트리는 4개입니다. 채점된 엔트리는 3개(항목 6개)이고, 나머지 1개는 채점 불가입니다.
- 채점 불가 엔트리는 `LOG-20260907-01`입니다. 연결된 발행 글이 없어서 0건이 아니라 확인 불가입니다. 7개 중 나머지 1개 항목이 이 엔트리 것이라는 점은 6+1로 추정한 것이며, 원자료에 명시되어 있지는 않습니다.
- `LOG-20260906-01`은 보류(n=2 항목)입니다. like_rate·share_rate 둘 다 h168 스냅샷이 없어 확인 불가입니다.
- `LOG-20260907-03`도 보류(n=2 항목)입니다. share_rate·like_rate 둘 다 h168 스냅샷이 없어 확인 불가입니다.
- `LOG-20260907-02`는 보류(n=2 항목)입니다. 실측값 0.0315는 있지만 기준선 표본이 0건입니다. 4건 미만은 채점하지 않으므로 이 값은 참고용입니다.

## 규칙 신뢰도

- C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 `-`입니다.
- 이 상태에서는 어떤 훅이나 규칙도 "먹힌다"거나 "안 먹힌다"고 결론 낼 수 없습니다.
- 규칙마다 표본이 1개(보류)라서, 한 건이 채점되어도 하한이 바로 의미 있어지지는 않습니다.

## 이상 징후 (원인은 확인 못 함)

- **h168 스냅샷 부재:** 0906-01과 0907-03의 로그 ID는 9월 6~7일 날짜이고 오늘은 12월 27일입니다.
  - "아직 그 시점이 안 됐다"는 설명은 맞지 않아 보입니다. 로그 ID 날짜가 발행일과 같다는 가정이 틀렸을 수는 있습니다.
  - 남는 후보는 수집 실패, 또는 글과 스냅샷의 연결 누락입니다. 어느 쪽인지는 원자료만으로 가려낼 수 없습니다.
- **같은 값 0.0315:** 0907-02에서 reply_rate와 like_rate의 실측이 똑같습니다.
  - 우연일 수도 있고, 두 지표가 같은 값을 읽는 버그일 수도 있습니다. 어느 쪽인지 확인 불가이므로, 이 값은 규칙 근거로 쓰지 마십시오.
- **스냅샷 4건 제외:** 명목 창(h1/h24/h168)에 맞지 않는 `catchup`성 관측이라 뺐습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.
  - 실측 스냅샷은 14개(post 8건)입니다. 채점 대상 글은 많아야 3건이라, 나머지 글에는 예측이 달리지 않았습니다.

## 커버리지

- **매칭 가능 병목 7/7.** 갭인 병목은 없습니다. 기준은 서로 다른 케이스 2곳 이상입니다.
- 가장 얇은 곳은 DISTRIBUTION(케이스 3곳·무브 6건)과 SUPPLY(케이스 3곳·무브 5건)입니다. 둘 다 기준을 넘지만 여유는 1곳입니다.
- SUPPLY는 무브가 5건으로 7개 병목 중 가장 적습니다. 케이스 한 곳이 빠지면 매칭이 흔들릴 수 있습니다.
- 가장 두터운 곳은 TRUST(케이스 4곳·무브 11건)와 UNIT_ECONOMICS(케이스 5곳)입니다.

## 확인 못 한 것

- 발행 누적 건수와 `threads-report` 결과는 받지 못했습니다. 그래서 부트스트랩 구간(10건 미만)을 벗어났는지는 모릅니다.
- 승인된 무브의 개별 내용과 id는 받지 못했습니다. 아래 앵글은 병목·케이스 단위까지만 정했고, 무브 선택은 `case-match` 실행 뒤에 해야 합니다.

## 진행 판단 절차 (_principles §0) 요약

- **검토한 것:** 앵글을 커버리지 얇은 순으로 고르는 방식이 가장 효과적인지 따져 봤습니다. 지금은 규칙 검증이 막혀 있어서 새 글이 많아도 채점이 늘지 않습니다.
- **개선한 점:** 글감 후보에 "채점 가능한 예측을 단 글" 조건을 붙였습니다. 글을 내도 스냅샷이 안 쌓이면 같은 보류가 반복됩니다.

## 카드 후보

- SUPPLY 병목 — Magic Spoon·Fathom Analytics·Purple Innovation 중 무브 1개. 지금인 이유: 무브가 5건뿐이라 가장 먼저 바닥나고, 이 병목을 쓰면 케이스 3곳 중 1곳을 소진해 매칭이 흔들릴 수 있어서 쓰기 전에 보충 조사 여부를 같이 정해야 합니다. 발행할 때는 h168까지 스냅샷이 쌓이는 예측 6필드를 반드시 달아야 합니다.
- DISTRIBUTION 병목 — Figma·Testimonial.to·Zapier 중 무브 1개. 지금인 이유: SUPPLY와 같은 3곳 구성이라 한 병목만 쓰면 다른 쪽이 비어 보이고, 한 쌍으로 같이 돌려야 병목별 비교 표본이 생깁니다.
- TRUST 병목 — Everlane·Ritual·Seed Health·Tuft & Needle 중 무브 1개. 지금인 이유: 무브 11건으로 재료가 가장 두터워서, 같은 훅 규칙을 여러 글에 반복 적용해 규칙별 표본을 쌓기에 가장 쉽습니다. 규칙 신뢰도가 전부 보류인 지금 가장 필요한 일입니다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-27-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-27 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-27T23:49:07.844Z)
- ✅ `preflight` 사전 점검 ({"cases_reachable":1})
- ✅ `queue` 조사 큐 선정 ({"claimed":1})
- ⚠️ VOC 내보내기 확인 불가 — voc-export: 확인 불가 — 57014 canceling statement due to statement timeout. VOC 없이 조사한다.
- ❌ `research` 조사 ({"attempted":1,"new_drafts":0}) — 미정 (SaaS · 실패/피벗/철수 사례): exit 1 [claude-code:unrecognized_model] {"model":"claude-sonnet-5-5","query_source":"sdk"}
- ✅ `commit_cases` 케이스 적립 ({"commit_attempted":1,"committed":1,"all_draft":1,"partial_failed":0})
- ✅ `queue_resolve` 조사 큐 정리 ({"queue_attempted":1,"queue_done":1,"queue_failed":0,"queue_unresolved":0,"queue_stalled":0,"partial_failed":0})
- ⚠️ 열린 초안(미발행)이 있는 케이스 29곳은 형제 무브도 고르지 않았다: blue-apron-paid-acquisition-treadmill, ag1-single-sku-subscription-greens, content-goblin-low-tier-pricing-support-collapse, zapier-integration-page-seo-distribution, tuft-and-needle-amazon-review-trust, zenefits-licensing-macro-trust-collapse, juttu-nice-to-have-pricing-collapse, kite-individual-dev-pricing-collapse, peloton-owned-manufacturing-exit, seed-ds01-clinical-strain-probiotic
- ⚠️ 영역 밖·영역 모름으로 거른 케이스 35곳: blue-apron-paid-acquisition-treadmill, pets-com-mass-awareness-negative-margin, everlane-radical-transparency-trust, ag1-single-sku-subscription-greens, zapier-integration-page-seo-distribution, tuft-and-needle-amazon-review-trust, cydoc-cost-plus-pricing-collapse, slack-bottom-up-conversion, juttu-nice-to-have-pricing-collapse, kite-individual-dev-pricing-collapse
- ⏭️ `angle` 앵글 선정 — 쓸 수 있는 승인 무브가 0건 (승인은 사람이 한다 — 루프의 실패가 아니다)
- ⏭️ `draft` 초안 작성 + 게이트 — 앵글 0건
- ⏭️ `stage` 발행 대기 스테이징 — 스테이징 매니페스트 0건
- ✅ `performance` 성과 분석 ({"commented":1})
- ✅ `digest` 다이제스트·상태·커밋 ({"committed_files":8})
- ℹ️ Notion 푸시: ✅ 대기함 설명서 동기화 1150자 ✅ DISCOVERY-2026-12-27 → https://app.notion.com/p/DISCOVERY-2026-12-27-444100b7ffb48146b4bdf1f7c69f5f85 푸시 완료 — 초안 0건 · 신규케이스 0건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-28-CMO 기록·재확인

_실행 키 `cmo-2026-12-27-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
