# CMO 데일리 다이제스트 2026-12-23

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 309시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-23 (sa-cmo-analyst)

**결론: 채점된 예측이 0건이다. 이 데이터로는 어떤 훅·규칙도 먹힌다고도 안 먹힌다고도 말할 수 없다.** 병목 커버리지는 7/7이라 갭은 없다. 지금 막힌 곳은 케이스 공급이 아니라 실측 수집과 채점 연결이다.

## 채점 (예측 항목 7개 = 판정 6 + 채점 불가 1)

- 유효 **0** / 무효 **0** / 보류 **6** (표본 부족). 보류는 성공도 실패도 아니다.
- 보류 4건은 h168 스냅샷이 없어서다. LOG-20260906-01(like_rate, share_rate)과 LOG-20260907-03(share_rate, like_rate)이다. 아직 그 시점이 안 됐는지 수집이 실패했는지 이 출력만으로는 구분할 수 없다. 둘 다 확인 불가다.
- 보류 2건은 부트스트랩 구간이라서다. LOG-20260907-02(reply_rate, like_rate)는 기준선 표본이 0건이다. 4건 미만은 채점하지 않는다.
- 채점 불가 1건: LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- 규칙별 신뢰도: C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이다. Wilson 하한은 전부 "-"라서 규칙 근거로 쓸 수 없다.
- 판정 로그 23개 중 예측이 달린 엔트리는 4개(17%)뿐이다. 나머지 19개는 채점 대상이 아니다.
- 실측 스냅샷은 14개(글 8건)다. 명목 창(h1/h24/h168)과 안 맞는 4건(catchup)은 제외했다. 이 4건은 그 글에 데이터가 없다는 뜻이 아니다.

## 이상 징후 (결론이 아니라 확인 대상)

- LOG-20260907-02에서 reply_rate와 like_rate의 실측값이 둘 다 0.0315로 똑같다. 우연일 수도 있고 지표 매핑 오류일 수도 있다. 이 출력만으로는 가를 수 없어서 `score-predictions` 의 지표 산출부를 확인해야 한다.
- 출력에 보이는 예측 엔트리는 LOG-20260906·0907 세 건이다. 그 뒤 예측이 붙은 엔트리가 이 출력에는 없다. 새 글에 예측 6필드가 안 붙는 건지, 붙었는데 연결이 안 되는 건지는 확인하지 못했다.

## 커버리지 갭

매칭 가능 병목은 **7/7**이다. 케이스 2곳 미만인 병목은 없다.

- 가장 얇은 곳은 DISTRIBUTION과 SUPPLY다. 둘 다 케이스 3곳이라 매칭 기준(2곳)보다 1곳 여유뿐이다. 한 곳이 반려되거나 숨김 처리되면 바로 갭이 된다.
  - DISTRIBUTION: 무브 6건 (Figma, Testimonial.to, Zapier)
  - SUPPLY: 무브 5건 (Fathom Analytics, Magic Spoon, Purple Innovation)
- 나머지 병목은 케이스 4~5곳이다.
  - UNIT_ECONOMICS 5곳·무브 7건
  - AWARENESS 4곳·6건
  - TRUST 4곳·11건
  - CONVERSION 4곳·7건
  - RETENTION 4곳·6건

## 다음 앵글 후보 (병목 단위)

이 원자료에는 무브별 제목·발행 이력이 없다. 그래서 후보는 병목까지만 좁히고, 무브 선택은 `case-match.mjs` 결과로 한다. 아래 후보는 맨 끝 `## 카드 후보`에 있다.

## 확인 못 한 것

- h168 스냅샷이 없는 이유(시점 미도래 vs 수집 실패): 수집 로그를 확인해야 한다.
- 0.0315 중복의 원인.
- 각 병목의 이미 발행된 무브 이력: `threads-report.mjs` 를 실행하지 않았다. 후보가 최근 발행과 겹치는지는 모른다.
- 무브 단위 후보: 무브 제목이 원자료에 없다.
- 이 분석은 위 원자료 텍스트만 근거로 했고, DB와 스크립트는 직접 실행하지 않았다.

## 카드 후보

- SUPPLY 병목(Fathom Analytics·Magic Spoon·Purple Innovation 중 무브 1개): 케이스 3곳으로 매칭 여유가 가장 얇다. 예측(지표·방향)을 붙여 발행하면 이 병목의 채점 표본이 쌓이기 시작한다.
- DISTRIBUTION 병목(Figma·Testimonial.to·Zapier 중 무브 1개): SUPPLY와 같은 3곳 구조다. 같은 주기로 발행하면 두 병목의 h168 실측을 비교할 수 있다.
- TRUST 병목(Everlane·Ritual·Seed Health·Tuft & Needle 중 무브 1개): 무브 11건으로 후보 풀이 가장 깊다. 기준선 표본이 4건 이상 쌓일 때까지는 이 풀에서 고르는 편이 발행 공백 위험이 낮다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-23-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-23 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-24T00:17:30.120Z)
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
- ℹ️ Notion 푸시: mer-left-code-for-sale-440100b7ffb481cab84ffc77ff12217e ✅ DISCOVERY-2026-12-23 → https://app.notion.com/p/DISCOVERY-2026-12-23-440100b7ffb4812c8436e4ddbf716326 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-24-CMO 기록·재확인

_실행 키 `cmo-2026-12-23-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
