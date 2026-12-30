# CMO 데일리 다이제스트 2026-12-29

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

# 성과 해설 — 2026-12-29

**결론:** 이번 채점은 유효·무효 0건, 전부 보류다. 이 결과로 규칙을 고치거나 훅을 판단할 수 없다. 지금 할 일은 새 앵글 발행보다 h168 스냅샷 수집이 되는지 먼저 확인하는 것이다. 커버리지는 7/7로 갭이 없다.

## 채점 결과
- **유효 0 / 무효 0 / 보류 7 (표본 부족).** 예측 항목 7개 전부 보류이고, 보류는 성공·실패 어느 쪽에도 세지 않았다.
- 판정 로그 23개 중 예측이 달린 엔트리는 4개다. 이 4개 중 3개(LOG-20260906-01, 20260907-02, 20260907-03)는 보류이고, LOG-20260907-01은 채점 불가다.
- LOG-20260906-01: h168 스냅샷이 없어 보류다. 2개 항목(like_rate, share_rate)이 걸려 있다. 원인이 아직 시점이 안 된 것인지 수집 실패인지는 원자료로 구분할 수 없다. **확인 불가.**
- LOG-20260907-03: 위와 같은 이유로 보류다. 2개 항목(share_rate, like_rate)이 걸려 있다. 원인 구분은 **확인 불가.**
- LOG-20260907-02: 실측은 0.0315로 나왔지만 기준선 표본이 0건이다. 부트스트랩 구간(4건 미만 미채점)이라 이 수치로 "먹힌다"고 결론 낼 수 없다. 2개 항목(reply_rate, like_rate)이 걸려 있다.
- LOG-20260907-01: 연결된 발행 글이 없어 채점 불가다. 0건이 아니라 **확인 불가**다. 연결 누락인지 미발행인지 원자료로는 알 수 없다.
- 실측 스냅샷은 post 8건에서 14개다. 이 가운데 4건은 h1/h24/h168 창과 안 맞는 'catchup' 관측이라 뺐다. 글에 데이터가 없다는 뜻은 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 규칙은 모두 유효 0 / 무효 0 / 보류 1이다.
- Wilson 하한은 전부 "-"다. 판단 근거가 아직 없다.
- 분모가 0이라 어떤 규칙도 "검증됨"이나 "기각됨"으로 쓰지 않는다.

## 커버리지 갭
- 매칭 가능 병목은 **7/7**이다. 케이스 2곳 미만인 갭 병목은 없다.
- 가장 얇은 곳은 DISTRIBUTION과 SUPPLY로 각각 케이스 3곳(무브 6건, 5건)이다. 갭은 아니지만 여유가 가장 적다.
- 가장 두꺼운 곳은 UNIT_ECONOMICS(케이스 5곳, 무브 7건)와 TRUST(케이스 4곳, 무브 11건)다.
- 이 수치는 승인된 케이스 수만 보여 준다. 글감이 충분한지와 성과가 좋은지는 별개다.

## 확인 못 한 것
- h168 스냅샷이 없는 이유(시점 미도달 vs 수집 실패): 원자료에 날짜·나이 정보가 없다.
- LOG-20260907-01에 발행 글이 연결되지 않은 이유.
- 발행 누적 건수: `threads-report.mjs`를 실행하지 않았다. 부트스트랩 10건 기준을 넘었는지 모른다.
- 병목별 발행 분포: 어느 병목의 글이 이미 나갔는지 모른다.

## 다음 앵글 후보
아래는 원자료에 무브 이름이 없어 병목 단위로 적었다. 구체 무브는 CMO가 승인된 무브 목록에서 고른다.

## 카드 후보
- DISTRIBUTION 병목 무브 (Figma·Testimonial.to·Zapier 중): 케이스 3곳으로 여유가 가장 적다. 채점이 전부 보류인 지금 발행 표본을 늘려야 하므로, 갭이 되기 전에 쓰는 편이 안전하다.
- SUPPLY 병목 무브 (Fathom Analytics·Magic Spoon·Purple Innovation 중): 케이스 3곳이고 무브는 5건이다. 7병목 중 무브 수가 가장 적어 소진 위험이 가장 크다.
- TRUST 병목 무브 (Everlane·Ritual·Seed Health·Tuft & Needle 중): 무브 11건으로 풀이 가장 넓다. 같은 병목을 반복 발행해야 부트스트랩 기준선 표본 4건을 가장 빨리 채울 수 있다. LOG-20260907-02는 기준선 0건이어서 보류됐다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-29-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-29 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-30T01:19:31.176Z)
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
- ℹ️ Notion 푸시: 4mo-retention-query-av-446100b7ffb48162b98ed2f23241d5ef ✅ DISCOVERY-2026-12-29 → https://app.notion.com/p/DISCOVERY-2026-12-29-446100b7ffb481c68a76dc4fea893d5f 푸시 완료 — 초안 0건 · 신규케이스 2건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-30-CMO 기록·재확인

_실행 키 `cmo-2026-12-29-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
