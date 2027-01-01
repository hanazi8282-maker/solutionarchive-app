# CMO 데일리 다이제스트 2026-12-30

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

# 성과 해설 — 2026-12-30

**결론:** 채점 가능한 예측이 0건이라 어떤 훅 규칙도 효과가 있다고도 없다고도 말할 수 없다. 지금 할 일은 h168 스냅샷이 왜 없는지 확인하는 것이다. 커버리지는 병목 7/7이 매칭 가능해서 갭이 없다.

## 채점 결과
- **유효 0 / 무효 0 / 보류 3** — 예측이 달린 엔트리 4개 중 3개가 채점되지 않았고 모두 보류다. 보류는 성공으로도 실패로도 세지 않는다.
- 나머지 1개(LOG-20260907-01)는 연결된 발행 글이 없어 채점 불가다. 이것도 0이 아니라 **확인 불가**다.
- LOG-20260906-01 (n=2 예측: like_rate, share_rate): h168 스냅샷이 없어 둘 다 보류. 아직 그 시점이 안 된 것인지 수집이 실패한 것인지는 이 원자료로 가를 수 없다.
- LOG-20260907-03 (n=2 예측: share_rate, like_rate): 위와 같은 사유로 둘 다 보류.
- LOG-20260907-02 (n=2 예측: reply_rate, like_rate): 실측 0.0315는 있다. 기준선 표본이 0건이라 부트스트랩 구간(기준선 4건 미만은 채점 안 함)이고, 이 수치는 규칙 근거로 쓰지 않는다.
- 이 엔트리의 reply_rate와 like_rate 실측이 같은 0.0315다. 두 지표가 정말 같은 값인지, 같은 필드를 읽은 것인지 확인이 필요하다. 지금은 원인을 판단할 수 없다.
- 예측 항목 7개 중 보류로 집계된 것은 6개다(위 엔트리 3개 × 2). 나머지 1개는 채점 불가인 LOG-20260907-01에 속한다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 **6개 전부** 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산되지 않았다.
- 표본이 규칙당 보류 1건뿐이라 어느 규칙도 신뢰도를 말할 수 없다.

## 커버리지
- **매칭 가능 병목 7/7.** 케이스 2곳 미만인 갭은 없다.
- 가장 얇은 병목은 DISTRIBUTION(케이스 3곳·무브 6건)과 SUPPLY(케이스 3곳·무브 5건)다. 3곳은 매칭 최소선(2곳)보다 1곳만 많다.
- UNIT_ECONOMICS가 5곳·무브 7건으로 가장 두텁다.

## 확인 못 한 것
- h168 스냅샷 부재가 시점 미도래인지 수집 실패인지. 원자료에 발행 시각이 없다.
- 스냅샷 4건은 창 불일치(조기·사후 1회성 관측)로 채점에서 빠졌다. 그 글에 데이터가 없다는 뜻은 아니다.
- 실측 스냅샷은 14개(post 8건)라고만 나와 있고, 발행 누적 건수는 원자료에 없다. 부트스트랩(10건 미만)이 언제 끝나는지는 판단할 수 없다.
- `threads-report.mjs`는 실행하지 않았다. 이 세션에서는 원자료 텍스트만 근거로 삼았다.

## 진행 판단 절차 (원칙 §0)
- 검토한 것: 채점이 0건인 상태에서 앵글을 정할 근거가 무엇인지 따졌다.
- 개선한 것: 성과 추이가 아니라 커버리지의 얇은 병목을 후보 근거로 삼았다.
- 남은 개선점: 후보는 성과 근거가 아니라 커버리지 근거만 가졌다. 규칙 검증 효과는 기대하지 않는다.

## 카드 후보
- DISTRIBUTION 병목 무브(Figma·Testimonial.to·Zapier 중 1건): 케이스 3곳으로 매칭 최소선(2곳)에 가장 가깝다. 무브 6건 중 하나를 발행해 예측을 달면 h168 채점 표본이 생긴다.
- SUPPLY 병목 무브(Fathom Analytics·Magic Spoon·Purple Innovation 중 1건): 케이스 3곳·무브 5건으로 7개 병목 중 무브가 가장 적다. 먼저 발행해 둬야 이 병목의 규칙을 검증할 표본이 생긴다.
- UNIT_ECONOMICS 병목 무브(Bannerbear·Blueland·Plausible Analytics·Shyp·Harry's 중 1건): 케이스 5곳·무브 7건으로 후보가 가장 두텁다. 훅 유형을 다르게 잡아 발행하면 기준선 표본이 4건에 가까워진다. 규칙 신뢰도는 지금 비어 있다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-30-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-30 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-31T01:02:20.690Z)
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
- ℹ️ Notion 푸시: zero-signups-made-free-447100b7ffb48197bfccd7c997f2fe9b ✅ DISCOVERY-2026-12-30 → https://app.notion.com/p/DISCOVERY-2026-12-30-447100b7ffb4815a996ed01b2218676c 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-31-CMO 기록·재확인

_실행 키 `cmo-2026-12-30-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
