# CMO 데일리 다이제스트 2026-12-12

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 53시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 — 2026-12-12

## 결론 (먼저)
- 채점 가능한 예측이 아직 없다. 유효 0 / 무효 0 / 보류 3엔트리 / 채점 불가 1엔트리다. 이 데이터로는 어떤 규칙도 "먹힌다" 또는 "안 먹힌다"고 말할 수 없다.
- 커버리지 갭은 없다. 매칭 가능 병목은 7/7이고, 케이스 1곳 이하인 병목도 없다.
- 지금 병목은 소재가 아니라 측정이다. h168 스냅샷이 비어 있어 채점이 멈춰 있다.

## 채점 (엔트리 단위)
- 유효 0 / 무효 0 / **보류 3 (표본 부족)** / 채점 불가 1.
- 판정 로그는 23엔트리이고, 그중 예측이 달린 것은 4엔트리, 예측 항목은 7개다.
- 보류 3엔트리는 모두 score 0이다. 보류는 실패로도 성공으로도 세지 않았다.
- LOG-20260906-01은 h168 스냅샷이 없어 보류다(like_rate, share_rate). 아직 그 시점이 안 됐거나 수집이 실패한 것인데, 원자료로는 어느 쪽인지 구분할 수 없다.
- LOG-20260907-03도 같은 이유로 보류다(share_rate, like_rate).
- LOG-20260907-02는 기준선 표본이 0건이라 보류다. 부트스트랩 구간이며 4건 미만은 채점하지 않는다.
- LOG-20260907-01은 연결된 발행 글이 없어 채점 불가다. 0건이 아니라 확인 불가다.
- 항목 7개 중 상세가 나온 것은 6개이고 전부 보류다. 7번째 항목은 채점 불가 엔트리 몫으로 보이지만 원자료에 상세가 없어 확인하지 못했다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09는 각각 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 "-"다.
- 표본이 규칙당 보류 1건뿐이라 어느 규칙도 근거로 쓸 수 없다. 부트스트랩 구간이라 참고값에 해당하지도 않는다.

## 확인 대상 (이상 신호)
- LOG-20260907-02에서 reply_rate와 like_rate의 실측값이 둘 다 0.0315로 같다. 우연일 수 있지만, 같은 필드를 두 번 읽었거나 지표 매핑이 어긋났을 가능성이 있다. 기준선 표본이 0건이라 이 값으로 채점은 못 하지만, 원본 스냅샷의 두 필드를 대조해 볼 가치가 있다.
- 스냅샷 4건은 h1/h24/h168 명목 창과 맞지 않는 나이라 제외했다. collect-metrics 'catchup' 같은 1회성 관측이며, 그 글에 데이터가 없다는 뜻은 아니다.
- 실측 스냅샷은 14개, 글은 8건이다. h168 스냅샷이 왜 비는지(시점 미도래 vs 수집 실패)는 발행 시각이 원자료에 없어 확인하지 못했다.
- 발행 누적 건수와 `views` 값도 원자료에 없다. 그래서 `views < 100` 기준 충족 여부와 발행 누적 10건 도달 여부는 확인하지 못했다.

## 커버리지
- 매칭 가능 병목은 7/7이고 갭인 병목은 없다.
- 케이스 수가 가장 적은 병목은 DISTRIBUTION과 SUPPLY로, 각각 3곳이다(무브 6건, 5건). 매칭 하한인 2곳과 여유가 1곳뿐이다.
- AWARENESS, TRUST, CONVERSION, RETENTION은 4곳이고, UNIT_ECONOMICS는 5곳이다.
- TRUST는 무브가 11건으로 가장 많다.

## 다음 앵글 후보
- 원자료에 무브 이름이 없어 병목 단위로 적는다. 무브 선정은 CMO가 `case-match` 로 한다.
- 후보 3개는 아래 `## 카드 후보`에 있다.

## 카드 후보
- SUPPLY 병목에서 한 무브(Fathom Analytics, Magic Spoon, Purple Innovation 중) — 승인 케이스가 3곳뿐인 갭 직전 병목이라 소재를 먼저 소진해 측정 표본을 만들 가치가 있다.
- DISTRIBUTION 병목에서 한 무브(Figma, Testimonial.to, Zapier 중) — SUPPLY와 같은 3곳짜리 병목이고, 다른 병목과 겹치지 않는 발행 건이라 규칙별 보류를 분산 없이 하나씩 해소할 수 있다.
- TRUST 병목에서 한 무브(Everlane, Ritual, Seed Health, Tuft & Needle 중) — 승인 무브가 11건으로 가장 풍부해 h168까지 채점 가능한 글을 가장 안정적으로 낼 수 있다. 부트스트랩 구간의 기준선 표본을 채우는 것이 목적이다.

## 이번 해설의 검토 근거 (§0)
- 검토한 것: 보류와 채점 불가의 분리, 부트스트랩 구간 판정을 규칙 근거로 쓰지 않을 것, 커버리지 0/1 케이스 병목의 갭 표시.
- 개선한 것: 후보를 무브 단위가 아니라 병목 단위로 적었다. 무브 이름은 원자료에 없고, 만들어 내면 §4 위반이다.
- 개선한 것: 같은 값 0.0315의 중복을 판정 근거가 아니라 확인 대상으로 분리했다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-12-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-12 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-13T08:34:12.035Z)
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
- ℹ️ Notion 푸시: -seats-80-mrr-shutdown-435100b7ffb481198656dfe485575838 ✅ DISCOVERY-2026-12-12 → https://app.notion.com/p/DISCOVERY-2026-12-12-435100b7ffb481688be0c0aa92701c95 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-13-CMO 기록·재확인

_실행 키 `cmo-2026-12-12-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
