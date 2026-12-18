# CMO 데일리 다이제스트 2026-12-18

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 188시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 분석 2026-12-18

**결론:** 이번 채점으로 규칙의 효과를 판단할 수 없다. 유효 0, 무효 0이다. 예측 항목 7개 중 6개는 보류, 1개는 채점 불가다. 다음 앵글은 성과가 아니라 커버리지 얇은 곳을 기준으로 고른다.

## 예측 대 실측 (n = 예측 항목 7, 엔트리 4)
- **유효 0 / 무효 0 / 보류 6 / 채점 불가 1.** 이 넷은 합치지 않았다.
- **보류 4개(엔트리 2건)는 h168 스냅샷이 없어서다.** 대상은 LOG-20260906-01과 LOG-20260907-03(각 2항목)이다. 아직 그 시점이 안 됐는지 수집이 실패했는지는 이 출력만으로 구분할 수 없다. 확인 불가로 둔다.
- **보류 2개(엔트리 1건)는 부트스트랩 구간이다.** 대상은 LOG-20260907-02(reply_rate, like_rate)이고, 기준선 표본이 0건이다(4건 미만은 채점하지 않는다). 규칙 근거로 쓰지 않는다.
- **채점 불가 1건은 LOG-20260907-01이다.** 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- **규칙별 신뢰도는 전부 판단 불가다.** 규칙 6개(C-12, G-4, G-8, H3, P-03, P-09)가 각각 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산되지 않았다.
- **스냅샷은 14개(post 8건)다.** 그중 4건은 h1/h24/h168 창과 맞지 않아 뺐다. 조기·사후 1회성 관측이고, 그 글에 데이터가 없다는 뜻은 아니다.

## 확인 대상
- LOG-20260907-02는 reply_rate와 like_rate의 실측이 둘 다 0.0315로 같다. 우연일 수도 있고 같은 값을 두 지표에 쓴 것일 수도 있다. 이 출력만으로는 가릴 수 없다. 기준선이 생겨 채점하기 전에 `score-predictions.mjs`가 지표별 값을 따로 읽는지 확인해야 한다.
- 판정 로그 엔트리는 23개인데 예측이 달린 것은 4개(약 17%)다. 이 비율로는 표본이 쌓이는 속도가 느리다. 이 출력에는 나머지 19개에 예측이 없는 이유가 없다.

## 커버리지 (매칭 가능 병목 7/7, 갭 없음)
- **케이스 0·1곳인 갭 병목은 없다.**
- **여유가 얇은 병목이 있다.** DISTRIBUTION(케이스 3곳·무브 6건)과 SUPPLY(케이스 3곳·무브 5건)는 최소 기준인 2곳에서 1곳만 더 있다. 한 곳이 반려·강등되면 2곳으로 줄어든다.
- **병목별 무브 수는 TRUST 11, CONVERSION·UNIT_ECONOMICS 각 7, AWARENESS·RETENTION·DISTRIBUTION 각 6, SUPPLY 5다.** TRUST가 무브 수로는 가장 두껍다.

## 확인 못 한 것
- **무브 단위 후보를 못 골랐다.** 커버리지 출력에는 병목별 케이스명과 무브 개수만 있고 무브 내용이 없다. 후보는 병목 단위로만 적는다.
- **h168 스냅샷이 없는 이유.** 발행 시각이 이 출력에 없어서 시점 미도래와 수집 실패를 가를 수 없다.

## 이 절차에서 찾은 개선점
- **발행 글 수 부족.** 병목은 성과 신호가 없어서 앵글 선정이 커버리지에만 의존한다. 이 해설은 그 한계를 안고 있다.
- **h168 수집 확인.** 같은 보류가 반복되지 않게 h168 수집 상태를 다음 실행에서 먼저 확인한다.

## 카드 후보
- SUPPLY 병목에서 무브 1개(Fathom Analytics·Magic Spoon·Purple Innovation 중). 케이스 3곳·무브 5건으로 7개 병목 중 가장 얇다. 성과 근거가 없는 지금은 얇은 곳부터 채우는 게 맞다.
- DISTRIBUTION 병목에서 무브 1개(Figma·Testimonial.to·Zapier 중). 케이스 3곳이라 한 곳만 빠져도 매칭이 끊긴다. 발행 후 h168 데이터가 쌓이면 SUPPLY와 비교할 수 있다.
- AWARENESS 병목에서 무브 1개(Dr. Squatch·e.l.f. Beauty·GoPro·HOKA 중). 케이스 4곳·무브 6건으로 여유가 있고 지금까지 발행에서 안 다룬 병목이다. 예측 항목이 적은 훅과 지표를 새로 얻는 용도다. 이 발행 이력은 이 출력에 없어서 CMO가 확인해야 한다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-18-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-18 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-18T23:41:25.115Z)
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
- ℹ️ Notion 푸시: grade-maintenance-mode-43a100b7ffb481a9bf47f9dab31eed04 ✅ DISCOVERY-2026-12-18 → https://app.notion.com/p/DISCOVERY-2026-12-18-43a100b7ffb481f6a03ac916a3ea512f 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-19-CMO 기록·재확인

_실행 키 `cmo-2026-12-18-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
