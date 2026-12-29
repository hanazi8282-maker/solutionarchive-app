# CMO 데일리 다이제스트 2026-12-28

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

# 성과 해설 — 2026-12-28 (sa-cmo-analyst)

## 결론 (맨 위 3줄)
- 지금 규칙으로 쓸 수 있는 근거가 없다. 채점된 예측은 유효 0 · 무효 0 · 보류 6이다. 어떤 훅·규칙도 먹힌다/안 먹힌다고 말할 수 없다.
- 커버리지 갭은 없다. 병목 7개 전부 서로 다른 케이스 3곳 이상이다(매칭 가능 7/7).
- 병목은 성과 데이터가 비어 있다. 그래서 다음 앵글은 기준선 표본을 쌓고, 비교적 얇은 병목(SUPPLY·DISTRIBUTION)을 채우는 쪽으로 고른다.

## 채점 (예측 대 실측)
- 유효 0 / 무효 0 / **보류 6 (표본 부족)** / 채점 불가 1(항목 수 기준). 이 넷은 합치지 않는다. 항목은 7개(원자료 헤더)이고, 보류 6개는 아래 세 엔트리에 있다.
- 보류 6건은 성공도 실패도 아니다. 이유는 두 가지다.
  - **h168 스냅샷 없음(4항목):** LOG-20260906-01(like_rate, share_rate), LOG-20260907-03(share_rate, like_rate)이다. 확인 불가이고, 아직 그 시점이 안 됐거나 수집이 실패한 것이다. 둘 중 어느 쪽인지 원자료로는 가를 수 없다.
  - **부트스트랩 구간(2항목):** LOG-20260907-02(reply_rate, like_rate)는 기준선 표본이 0건이다. 4건 미만은 채점하지 않으므로 참고값조차 아니다.
- **채점 불가 1건:** LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- 규칙별 신뢰도: C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산 불가다. 규칙 신뢰도를 근거로 쓸 수 없다.
- 스냅샷은 14개(post 8건)다. 이 중 4건은 조기·사후 1회성 관측(catchup)이라 채점에서 뺐다. 그 글에 데이터가 없다는 뜻이 아니다.

## 확인이 필요한 이상 징후
- LOG-20260907-02에서 reply_rate와 like_rate의 실측이 둘 다 0.0315로 똑같다. 서로 다른 지표가 우연히 같을 수도 있다. 하지만 같은 값이 두 칸에 들어가는 매핑 오류일 수도 있다.
- 원자료만으로는 어느 쪽인지 판단할 수 없다. 둘 다 보류 상태라 채점에는 영향이 없다. 다만 기준선이 쌓이기 시작하면 오염될 수 있으니 CTO 쪽 수집 계층에서 확인이 필요하다.

## 커버리지
- 매칭 가능 병목 **7/7**. 0곳·1곳인 갭은 없다.
- 상대적으로 얇은 병목(케이스 3곳)은 DISTRIBUTION(무브 6건), SUPPLY(무브 5건)이다.
  - DISTRIBUTION: Figma, Testimonial.to, Zapier.
  - SUPPLY: Fathom Analytics, Magic Spoon, Purple Innovation. 무브 5건으로 전체에서 가장 적다.
- 가장 두터운 병목은 TRUST다. 케이스 4곳에 무브 11건이다.
- 케이스가 1곳만 빠져도 매칭이 성립하는 선(2곳)까지는 여유가 1곳뿐이다. 이 상태가 SUPPLY·DISTRIBUTION의 실질 여유다.

## 확인 못 한 것
- 누적 발행 건수: 원자료에 없다. 부트스트랩 구간(10건 미만) 여부를 단정하지 못한다. 기준선 표본 0건이라는 사실만 확인된다.
- 각 병목의 무브 이름·내용: 커버리지 출력에는 건수만 있다. 그래서 아래 후보는 병목 단위이고, 구체 무브 선정은 `case-match.mjs`로 해야 한다.
- h168 스냅샷이 없는 이유(시점 미도래 vs 수집 실패)는 판별할 수 없다.
- `threads-report.mjs` 결과는 이번 원자료에 없다. 조회수나 `views < 100` 여부는 확인하지 못했다.

## 다음 앵글 후보 (무브 단위 선정 전, 병목 단위)
1. **SUPPLY (Fathom / Magic Spoon / Purple)** — 무브 5건으로 가장 얇다. 지금 쓰지 않으면 이 병목의 성과 표본이 가장 늦게 쌓인다.
2. **DISTRIBUTION (Figma / Testimonial.to / Zapier)** — 케이스 3곳이라 매칭 여유가 1곳뿐이다. 성과 기준선이 비어 있으니 이 병목을 먼저 시험 대상으로 삼을 만하다.
3. **TRUST (Everlane / Ritual / Seed Health / Tuft & Needle)** — 무브 11건으로 선택지가 가장 많다. 예측이 달린 엔트리가 4개뿐이고 기준선 표본이 0이므로, 같은 병목에서 훅을 바꿔 비교하는 용도로 쓴다.

## 카드 후보
- SUPPLY 병목 무브 1개 — Fathom / Magic Spoon / Purple 중 선택. 무브 5건으로 가장 얇아 지금 표본을 쌓기 시작해야 한다.
- DISTRIBUTION 병목 무브 1개 — Figma / Testimonial.to / Zapier 중 선택. 케이스 3곳뿐이라 매칭 여유가 작고 성과 기준선이 비어 있다.
- TRUST 병목 무브 1개 — 무브 11건 중 선택. 기준선 표본이 0이라, 같은 병목에서 훅을 바꿔 비교할 수 있는 가장 두터운 풀이다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-28-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-28 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-29T02:57:01.810Z)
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
- ℹ️ Notion 푸시: nfig-sdk-generator-customers-loved-it-underpriced-never-asked-for-more-seed-shutdown-445100b7ffb48188ae8bd9ea7f9647ea ⏭️ 발굴 — 채택·확인불가 0건 (후보 0건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-29-CMO 기록·재확인

_실행 키 `cmo-2026-12-28-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
