# CMO 데일리 다이제스트 2026-12-03

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 233시간 경과) — /dashboard 에서 연결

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

# 성과 해설 2026-12-03

**결론:** 채점으로 확정된 규칙이 아직 없다. 유효 0 / 무효 0이고 전부 보류다. 커버리지 갭도 없다(7/7). 지금 할 일은 새 앵글보다 채점 파이프라인을 확인하는 것이다. h168 스냅샷이 없는 이유가 "시점 미도래"가 아니라 "수집 실패"일 가능성이 크다.

## 채점 (예측 항목 7개 / 엔트리 4개)
- **유효 0건, 무효 0건.** 채점 결과는 이 수치 하나다.
- **보류 6항목 (3엔트리).** 이 중 4항목은 h168 스냅샷이 없어서 확인 불가이고, 나머지 2항목은 기준선 표본이 0건(4건 미만은 채점 안 함)인 부트스트랩 구간이다.
- **채점 불가 1엔트리.** LOG-20260907-01은 연결된 발행 글이 없다. 이것은 0건이 아니라 확인 불가다. 원자료에 항목별 상세가 없어서, 나머지 1항목은 이 엔트리 몫으로 추정한다.
- **규칙별 신뢰도:** C-12, G-4, G-8, H3, P-03, P-09 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 없다. 어느 규칙도 "먹힌다/안 먹힌다"로 결론 낼 수 없다.
- **부트스트랩 구간:** LOG-20260907-02의 실측값(0.0315)은 참고값일 뿐이다. 규칙 근거로 쓰지 않는다.

## 확인 대상 (정상으로 읽지 않는다)
- **h168 스냅샷 부재가 실패일 가능성이 크다.** LOG-20260906-01과 0907-03은 판정일이 약 3개월 전이다. 7일 창이 아직 안 왔을 리 없으므로, 원자료의 "아직 시점이 안 됐거나 수집 실패" 중 후자 쪽이다. 원인은 이 텍스트만으로 확정하지 못한다.
- **스냅샷 4건 제외.** 조기·사후 1회성 관측(`catchup`)이라 명목 창과 안 맞아 뺐다. 그 글에 데이터가 없다는 뜻은 아니다. 남은 스냅샷은 14개 중 10개(post 8건 기준)다.
- **LOG-20260907-02의 `reply_rate`와 `like_rate`가 둘 다 0.0315로 같다.** 우연일 수 있지만 같은 값이 두 지표에 들어갔을 가능성도 있다. 원자료만으로는 판별 못 한다. 해당 스냅샷의 원값 확인이 필요하다.
- **LOG-20260907-01에 발행 글 연결이 없다.** 발행됐는데 연결이 빠졌는지, 미발행인지 구분할 수 없다.

## 커버리지 (매칭 가능 병목 7/7, 갭 없음)
- **갭(케이스 2곳 미만): 없음.** 가장 얇은 곳도 3곳이다.
- **얇은 순서(케이스/무브):** DISTRIBUTION 3/6, SUPPLY 3/5, AWARENESS 4/6, RETENTION 4/6, CONVERSION 4/7, TRUST 4/11, UNIT_ECONOMICS 5/7.
- SUPPLY는 케이스와 무브가 둘 다 최소다(3곳·5건). 케이스 한 곳이 반려되어도 매칭 하한(2곳)은 유지된다.

## 확인 못 한 것
- 앵글 후보를 무브 단위로 못 골랐다. 원자료에 무브 ID·제목이 없다. 아래 후보는 병목 단위이고, 무브 지정은 `case-match.mjs`로 다음 단계에서 한다.
- 발행 지표 요약(`threads-report.mjs`)은 이번 원자료에 없다. 그래서 성과 추이는 판단하지 않았다.
- 스냅샷이 빠진 원인(수집 크론 실패인지, 글 연결 누락인지)은 DB 접근이 없어서 못 봤다.

**진행 판단 절차 근거:** 보류를 성공·실패 어느 쪽으로도 세지 않았다. 갭 없음이라는 결과에서 "앵글을 갭 기준으로 고를 이유가 없다"를 개선점으로 짚었다. 대신 얇은 병목과 데이터가 쌓일 병목 기준으로 후보를 골랐다.

## 카드 후보
- SUPPLY 병목 무브 1개 (Fathom Analytics·Magic Spoon·Purple Innovation 중) — 케이스 3곳·무브 5건으로 7개 병목 중 가장 얇아서, 한 곳이 빠지기 전에 발행 실측을 먼저 쌓는다.
- DISTRIBUTION 병목 무브 1개 (Figma·Testimonial.to·Zapier 중) — 케이스 3곳으로 SUPPLY와 함께 최소 수준이다. 서로 성격이 다른 병목이라 예측을 따로 걸어 규칙 신뢰도 표본을 분산한다.
- TRUST 병목 무브 1개 (Everlane·Ritual·Seed Health·Tuft & Needle 중) — 무브 11건으로 선택지가 가장 많아서, 지금 유효 표본이 0이므로 첫 채점 가능한 글을 가장 신중하게 고를 수 있다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-03-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-03 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-03T20:32:32.835Z)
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
- ℹ️ Notion 푸시: r-7-customers-shutdown-42b100b7ffb4817fa0e7e009f7556316 ✅ DISCOVERY-2026-12-03 → https://app.notion.com/p/DISCOVERY-2026-12-03-42b100b7ffb481aca3abc28b71e36ee2 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-04-CMO 기록·재확인

_실행 키 `cmo-2026-12-03-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
