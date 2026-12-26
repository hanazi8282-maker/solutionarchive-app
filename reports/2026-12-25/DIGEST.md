# CMO 데일리 다이제스트 2026-12-25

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

# 성과 분석 2026-12-25

**결론:** 이번 판정으로 규칙이 맞는지 틀린지 말할 수 있는 건 0건이다. 예측 6개 항목은 전부 보류이고, 1건은 채점 대상이 아니다. 지금 할 일은 새 앵글을 늘리는 것보다 h168 스냅샷이 비어 있는 이유부터 확인하는 것이다.

## 채점 결과
- 유효 0 / 무효 0 / **보류 6 (표본 부족·확인 불가)**: 항목 기준이며 엔트리 3건이다.
- 판정 로그 엔트리는 23개다. 예측이 달린 것은 4개이고, 예측 항목은 7개다.
- 채점 불가 1건: LOG-20260907-01은 연결된 발행 글이 없다. 실패가 아니라 확인 불가다.
- 원자료에 항목 6개가 나열돼 있고 전체는 7개다. 남은 1개는 LOG-20260907-01의 항목으로 추정하며, 원자료에는 직접 나오지 않는다.
- 보류 사유 ①: LOG-20260906-01과 LOG-20260907-03은 항목 4개가 모두 h168 스냅샷이 없어서 보류다.
- 보류 사유 ②: LOG-20260907-02는 2항목(reply_rate, like_rate)이 모두 기준선 표본 0건이라 부트스트랩 구간이다. 기준선은 4건 이상이어야 채점한다.
- 부트스트랩 구간의 판정은 참고값이다. "이 훅이 먹힌다"는 근거로 쓰지 않는다.
- 스냅샷이 있는 글은 8건이고 스냅샷은 14개다. 이 중 4건은 명목 창(h1/h24/h168)과 나이가 안 맞아서 채점에서 뺐다. 그 글에 데이터가 없다는 뜻은 아니다.
- 발행 누적 수는 원자료에 없어서 "10건 미만"인지는 확인 불가다.

## 규칙별 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 규칙이 모두 유효 0 / 무효 0 / 보류 1이다. Wilson 하한은 계산되지 않았다.
- 어떤 규칙도 신뢰도를 논할 표본이 없다. 승격이나 폐기 근거로 쓰지 않는다.

## 이상 징후
- **LOG-20260907-02:** reply_rate와 like_rate의 실측이 둘 다 0.0315로 똑같다. 서로 다른 지표가 같은 값이므로 우연인지 집계 오류인지 확인 불가다. 표본이 작아 우연일 수도 있지만 채점 로직 확인을 권한다.
- **h168 스냅샷 부재(항목 4개, 엔트리 2건):** 원자료만으로는 "아직 시점이 안 됨"과 "수집 실패"를 구분할 수 없다. 로그 ID가 9월 6~7일자다. 발행이 그 무렵이었다면 168시간은 한참 전에 지났으므로 수집 실패 쪽이 의심된다. 다만 발행일은 원자료에 없어서 추정이다.

## 커버리지
- 매칭 가능 병목은 **7/7**이다. 케이스가 0곳이거나 1곳인 갭은 없다.
- 가장 얇은 곳은 DISTRIBUTION(케이스 3곳, 무브 6건)과 SUPPLY(3곳, 5건)다. 2곳 기준은 넘었지만 여유가 가장 적다.
- 가장 두꺼운 곳은 TRUST(4곳, 무브 11건)와 UNIT_ECONOMICS(5곳, 7건)다.

## 다음 앵글 후보 (3개)
원자료에는 병목별 케이스명과 무브 개수만 있고 무브 내용은 없다. 그래서 병목·케이스 단위로 적었고, 무브 선정은 `case-match.mjs`로 해야 한다.
1. **TRUST (Everlane, Ritual, Seed Health, Tuft & Needle):** 무브가 11건으로 가장 많다. 같은 병목의 글을 쌓아 기준선 4건을 먼저 채우기에 좋다. 이건 데이터가 아니라 판단이다.
2. **SUPPLY (Fathom Analytics, Magic Spoon, Purple Innovation):** 무브 5건으로 가장 얇다. 글로 옮겨서 반응이 나오면 공급 쪽 앵글이 쓸 만한지 일찍 알 수 있다.
3. **DISTRIBUTION (Figma, Testimonial.to, Zapier):** 케이스 3곳으로 최소선에 가장 가깝다. 지금 발행해 두면 이후 커버리지 점검에서 갭이 되기 전에 반응 데이터가 먼저 생긴다.

## 확인 못 한 것
- 발행 누적 건수와 각 글의 발행일: 원자료에 없다. 부트스트랩 여부와 h168 도래 여부를 확정하지 못했다.
- h168 스냅샷이 빠진 원인(미도래 또는 수집 실패): 원자료에 없다.
- LOG-20260907-02의 두 지표가 같은 값인 이유: 원자료에 없다.
- 병목별 무브의 구체 내용: 원자료에 개수만 있다.
- `threads-report.mjs` 발행 지표 요약: 오케스트레이터가 주지 않아 쓰지 않았다.

## 검토 근거 (원칙 §0)
- 처음에는 "보류 6건 = 아직 시간이 안 된 것"으로 읽기 쉬웠다. 로그 날짜가 석 달 전이라 그 해석이 불확실하다고 보고 수집 실패 가능성을 별도로 올렸다.
- 개선점으로 0.0315 중복값을 찾았다.

## 카드 후보
- TRUST 병목 무브 1건 선정 (Everlane·Ritual·Seed Health·Tuft & Needle 중, 승인 무브 11건): 같은 병목의 글을 쌓아 기준선 4건을 먼저 채우기 위해
- SUPPLY 병목 무브 1건 선정 (Fathom Analytics·Magic Spoon·Purple Innovation 중, 승인 무브 5건): 가장 얇은 병목이라 공급 쪽 앵글의 반응을 일찍 보기 위해
- DISTRIBUTION 병목 무브 1건 선정 (Figma·Testimonial.to·Zapier 중, 케이스 3곳): 케이스가 최소선에 가장 가까워 갭이 되기 전에 반응 데이터를 쌓기 위해

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-25-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-25 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-25T23:57:57.114Z)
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
- ℹ️ Notion 푸시: ✅ 대기함 설명서 동기화 1150자 ⏭️ 발굴 — 채택·확인불가 0건 (후보 5건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 0건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-26-CMO 기록·재확인

_실행 키 `cmo-2026-12-25-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
