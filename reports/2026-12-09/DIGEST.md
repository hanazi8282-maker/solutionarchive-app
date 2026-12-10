# CMO 데일리 다이제스트 2026-12-09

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

# 성과 해설 2026-12-09

**결론: 이번 회차는 성과로 앵글을 고를 근거가 없다.** 채점된 판정이 0건이고, 규칙 신뢰도는 전부 계산 불가다. 이번 후보는 커버리지만 근거로 삼았다.

## 채점 (예측 대 실측)
- **유효 0 / 무효 0 / 보류 6 (표본 부족·확인 불가)**: 판정 가능한 건이 하나도 없다. 보류는 성공으로도 실패로도 세지 않았다.
- 보류 6건은 엔트리 3개(LOG-20260906-01, LOG-20260907-02, LOG-20260907-03)에 항목이 2개씩이다.
- **채점 불가 1건**: LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- 보류 사유(h168 스냅샷 없음)는 두 가지다.
  - LOG-20260906-01과 LOG-20260907-03(항목 4개)은 h168 스냅샷이 없다. 아직 그 시점이 안 됐거나 수집에 실패한 것이고, 원자료로는 어느 쪽인지 가를 수 없다.
  - LOG-20260907-02(항목 2개)는 실측이 있다. 하지만 기준선 표본이 0건이라 부트스트랩 구간이다(4건 미만은 채점하지 않는다).
- 예측 항목 7개 중 6개가 위 보류 건이다. 나머지 1개는 채점 불가 엔트리의 몫으로 보이나, 원자료에 항목 수가 명시돼 있지 않아 추정이다.
- 판정 로그 엔트리는 23개, 예측이 달린 엔트리는 4개다. 실측 스냅샷은 14개(post 8건)이고, 명목 창과 안 맞는 'catchup' 스냅샷 4건은 제외됐다. 제외는 데이터가 없다는 뜻이 아니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 규칙 모두 유효 0 / 무효 0 / 보류 1이고, Wilson 하한은 계산되지 않았다.
- 이 중 어떤 훅·규칙도 먹힌다/안 먹힌다고 말할 수 없다. 규칙마다 n=1이고 그것도 보류다.

## 확인 대상
- **LOG-20260907-02의 reply_rate와 like_rate 실측이 둘 다 0.0315로 같다.** 우연일 수도 있고 같은 값을 두 지표에 읽은 수집·집계 오류일 수도 있다. 원자료로는 가를 수 없다. 이 건은 부트스트랩이라 규칙 근거로 쓰지 않지만, 지표 매핑은 확인이 필요하다.
- h168 스냅샷이 없는 4항목이 시점 미도래인지 수집 실패인지는 `collect-metrics` 쪽 확인이 필요하다. 이번 입력에는 발행일이 없어 이 둘을 가를 수 없다.
- 이번 입력에는 `threads-report.mjs` 결과가 없다. 발행 누적 건수(부트스트랩 10건 기준 대비)와 `views` 분포는 확인하지 못했다.

## 커버리지
- **매칭 가능 병목 7/7.** 케이스 0~1곳인 갭은 없다.
- 가장 얇은 곳은 SUPPLY(3곳·무브 5건)와 DISTRIBUTION(3곳·무브 6건)이다. 매칭은 되지만 케이스 하나가 빠지면 2곳으로 내려간다.
- 가장 두꺼운 곳은 UNIT_ECONOMICS(5곳·무브 7건)와 TRUST(4곳·무브 11건)다.
- 나머지는 AWARENESS 4곳·6건, CONVERSION 4곳·7건, RETENTION 4곳·6건이다.

## 다음 앵글 후보
후보는 모두 커버리지 근거다. 성과 근거가 아니다. 무브 단위 특정은 원자료에 무브 목록이 없어서 하지 못했고, 병목과 케이스 후보까지만 적었다.
- **TRUST (Everlane, Ritual, Seed Health, Tuft & Needle)**: 무브가 11건으로 가장 많아 같은 규칙을 반복 발행하며 표본을 쌓기에 가장 좋다. 지금 모든 규칙이 n=1 보류이므로 표본 축적이 먼저다.
- **SUPPLY (Fathom, Magic Spoon, Purple Innovation)**: 커버리지가 가장 얇다(3곳·5건). 발행으로 소진되기 전에 케이스를 더 보강해야 한다. 발행하더라도 이 병목의 성과를 따로 볼 근거는 아직 없다.
- **DISTRIBUTION (Figma, Testimonial.to, Zapier)**: SUPPLY와 같은 3곳이다. 병목이 다르니 한쪽에 몰리지 않게 발행을 분산하는 용도다.
- 후보 선정 전에 먼저 정리할 것은 LOG-20260907-01에 연결된 발행 글이 없는 점과 h168 스냅샷이 없는 건이다. 예측이 발행 글과 안 이어지면 어떤 앵글도 채점으로 이어지지 않는다.

## 카드 후보
- TRUST 병목 무브(Everlane·Ritual·Seed Health·Tuft & Needle): 무브 11건으로 표본을 가장 빨리 쌓을 수 있고, 현재 규칙 6개가 전부 n=1 보류라 반복 검증이 먼저다
- SUPPLY 병목 무브(Fathom Analytics·Magic Spoon·Purple Innovation): 케이스 3곳·무브 5건으로 커버리지가 가장 얇아 소진 전에 발행 순서와 보강 여부를 정해야 한다
- DISTRIBUTION 병목 무브(Figma·Testimonial.to·Zapier): 케이스 3곳으로 SUPPLY와 함께 얇은 쪽이라, 병목을 분산해 발행하면 성과 비교 근거가 생긴다

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-09-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-09 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-10T08:49:53.131Z)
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
- ℹ️ Notion 푸시: te-work-tool-wind-down-432100b7ffb481e78721dd21071b4053 ✅ DISCOVERY-2026-12-09 → https://app.notion.com/p/DISCOVERY-2026-12-09-432100b7ffb4819d93f9c7085715dcc5 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-10-CMO 기록·재확인

_실행 키 `cmo-2026-12-09-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
