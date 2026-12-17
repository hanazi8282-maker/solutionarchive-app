# CMO 데일리 다이제스트 2026-12-16

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 142시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-16

**결론: 지금 채점으로 알 수 있는 건 없다. 규칙을 유효나 무효로 판정한 것이 0건이다.** 커버리지는 7/7이라 갭이 없다. 막힌 곳은 케이스 부족이 아니라 실측이다. 예측을 채점할 h168 스냅샷이 없거나 기준선이 비어 있다.

## 채점 (예측 항목 기준)
- 유효 0 / 무효 0 / **보류 6 (표본 부족)**, 이 셋은 따로 센다.
- 판정 로그 23개 중 예측이 달린 엔트리는 4개다. 그중 3개는 채점을 시도했고 모두 보류, 1개는 채점 불가다.
- 보류 6건 중 4건은 확인 불가다(LOG-20260906-01·LOG-20260907-03 각 2건). h168 스냅샷이 없어서이고, 아직 그 시점이 안 됐거나 수집이 실패한 것이다. 어느 쪽인지는 이 자료로 구분할 수 없다.
- 보류 6건 중 2건은 부트스트랩 구간이다(LOG-20260907-02 각 1건). 기준선 표본이 0건이고, 4건 미만은 채점하지 않는다. 참고값일 뿐 규칙 근거로 쓰지 않는다.
- 채점 불가 1건은 LOG-20260907-01이다. 연결된 발행 글이 없어서 0건이 아니라 확인 불가다.
- 예측 항목은 7개라고 나왔는데 위에 나열된 것은 6개다. 나머지 1개는 채점 불가 엔트리 몫으로 추정하지만 원자료만으로는 확인 못 했다.
- 스냅샷은 14개(글 8건)이고, 명목 창(h1/h24/h168)과 안 맞는 4건은 제외됐다. 제외는 그 글에 데이터가 없다는 뜻이 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09는 모두 유효 0 / 무효 0 / 보류 1이다.
- 여섯 규칙 모두 Wilson 하한이 계산되지 않았다. 표본이 없어서 신뢰도를 말할 수 없다.
- 어느 규칙도 "먹힌다"나 "안 먹힌다"로 결론 내지 않는다.

## 의심 지점
- LOG-20260907-02의 reply_rate와 like_rate 실측이 둘 다 0.0315로 같다.
- 우연일 수도, 지표가 같은 값에서 계산된 것일 수도 있다. 원자료만으로는 가를 수 없고, 어느 쪽이든 보류라 채점에는 영향이 없다.
- 이 값을 근거로 쓰기 전에 스냅샷 원값을 확인해야 한다.

## 커버리지
- 매칭 가능 병목은 **7/7이다. 케이스 0곳 또는 1곳인 갭은 없다.**
- 케이스 수는 AWARENESS 4, TRUST 4, CONVERSION 4, RETENTION 4, UNIT_ECONOMICS 5, DISTRIBUTION 3, SUPPLY 3곳이다.
- 가장 얇은 병목은 SUPPLY다. 케이스 3곳에 무브 5건이다.
- 그다음은 DISTRIBUTION으로 케이스 3곳이다(무브 6건).

## 확인 못 한 것
- h168 스냅샷이 없는 이유가 시점 미도래인지 수집 실패인지는 확인 못 했다.
- 무브 ID와 개별 무브 내용은 원자료에 없다. 그래서 아래 후보는 병목·케이스 단위까지만 적었고, 무브 단위로 좁히는 것은 CMO가 한다.
- 승인 무브가 이미 발행됐는지(중복 여부)는 확인 못 했다.

## 자가검증 메모
- 개선점은 후보를 "커버리지가 얇은 곳"이 아니라 "채점 가능한 예측이 생기는 곳"으로 고른 것이다. 갭이 0이라 커버리지는 선정 기준으로 약하고, 지금 병목은 채점 가능한 표본 부족이기 때문이다.
- 새 발행을 늘리기 전에 h168 수집 누락 여부를 먼저 보는 것이 더 효율적이다. 아니면 보류만 쌓인다.

## 카드 후보
- SUPPLY 병목에서 Fathom Analytics·Magic Spoon·Purple Innovation 중 한 곳의 무브. 지금인 이유: 7개 병목 중 무브가 5건으로 가장 적어 앞으로 매칭 선택지가 먼저 마른다.
- DISTRIBUTION 병목에서 Figma·Testimonial.to·Zapier 중 한 곳의 무브. 지금인 이유: 케이스가 3곳뿐인 두 병목 중 하나이고, 다른 병목과 달리 SUPPLY 다음으로 얇다.
- UNIT_ECONOMICS 병목에서 Bannerbear·Plausible Analytics·Blueland 등의 무브. 지금인 이유: 케이스 5곳으로 가장 두터워, 발행해도 같은 케이스에 반복해서 기대지 않고 예측이 달린 글을 새로 만들 수 있다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-16-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-16 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-17T01:25:40.533Z)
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
- ℹ️ Notion 푸시: .notion.com/p/CASE-zeabur-paas-unrotated-admin-key-customer-secrets-breach-wind-down-439100b7ffb4812fb64cff3417286792 ⏭️ 발굴 — 채택·확인불가 0건 (후보 1건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-17-CMO 기록·재확인

_실행 키 `cmo-2026-12-16-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
