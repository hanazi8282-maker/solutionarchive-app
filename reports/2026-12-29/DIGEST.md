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

## 결론 (먼저 할 일)
- 이번 채점에서는 규칙 근거로 쓸 수 있는 판정이 0건이다. 유효 0 / 무효 0이고, 모두 보류이거나 채점 불가다.
- 바로 할 일은 두 가지다. LOG-20260907-01에 발행 글을 연결하고, h168 스냅샷이 비어 있는 원인을 확인한다.
- 커버리지는 매칭 가능 병목 7/7이라 갭이 없다. 다음 앵글은 케이스가 가장 얇은 병목에서 고른다.

## 채점 (엔트리 단위, 출처: score-predictions)
- 유효: **0**
- 무효: **0**
- 보류(표본 부족·스냅샷 없음): **3 엔트리 / 6 항목**. 성공도 실패도 아니다.
  - LOG-20260906-01: like_rate·share_rate 모두 h168 스냅샷이 없어 확인 불가다. 아직 그 시점이 안 됐거나 수집이 실패했다. 원자료로는 어느 쪽인지 구분하지 못한다.
  - LOG-20260907-03: 위와 같은 이유로 like_rate·share_rate 모두 h168 스냅샷이 없다.
  - LOG-20260907-02: 실측은 있으나 기준선 표본이 0건이다. 4건 미만이면 채점하지 않으므로 부트스트랩 구간이고, 참고값일 뿐 규칙 근거가 아니다.
- 채점 불가: **1 엔트리**. LOG-20260907-01은 연결된 발행 글이 없다. 0건이 아니라 확인 불가다.
- 규칙별 신뢰도: C-12·G-4·G-8·H3·P-03·P-09는 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 `-`다. 6개 규칙 어느 것도 "먹힌다"거나 "안 먹힌다"고 말할 수 없다.
- 스냅샷 규모: 14개(post 8건)다. 이 중 4건은 명목 창(h1/h24/h168)과 나이가 안 맞아 뺐다. 그 글에 데이터가 없다는 뜻은 아니다.

## 의심스러운 점
- LOG-20260907-02에서 reply_rate와 like_rate의 실측이 둘 다 0.0315로 같다. 우연일 수도 있고 같은 필드를 두 번 읽은 것일 수도 있다. 원자료만으로는 판단이 안 되니 **확인 불가**로 두고, 스냅샷 원값을 대조해야 한다.
- 보류가 나온 이유는 h168 스냅샷 부재와 기준선 표본 0건, 두 가지다. 안전장치(4건 미만 미채점)가 걸린 것이지 규칙이 검증된 것이 아니다. 채점이 안 되는 근본 원인은 표본 부족이다.

## 커버리지 (출처: coverage)
- 매칭 가능 병목은 **7/7**이다. 케이스 0~1곳인 갭 병목은 없다.
- 가장 얇은 병목은 케이스 3곳인 DISTRIBUTION(무브 6건)과 SUPPLY(무브 5건)다. 매칭 하한(2곳)은 넘었지만 여유가 가장 작다.
- 그다음은 케이스 4곳인 AWARENESS(무브 6건), TRUST(11건), CONVERSION(7건), RETENTION(6건)이다.
- UNIT_ECONOMICS는 케이스 5곳(무브 7건)으로 가장 두껍다.

## 확인 못 한 것
- 무브 단위의 앵글 선별은 못 했다. 원자료에 무브 내용과 이미 발행한 무브 목록이 없어서 병목·케이스 단위까지만 제안한다.
- 발행 누적 건수와 `views` 값이 원자료에 없어 10건 문턱과 `views < 100` 여부는 판정하지 못했다.
- `threads-report.mjs` 결과는 이번 원자료에 없어서 성과 추이는 읽지 못했다.

## 카드 후보
- SUPPLY 병목에서 Magic Spoon·Purple Innovation·Fathom Analytics 중 한 곳의 무브를 쓴다. 지금 케이스 3곳(무브 5건)으로 가장 얇아서, 발행해도 매칭 여유가 없다.
- DISTRIBUTION 병목에서 Figma·Zapier·Testimonial.to 중 한 곳의 무브를 쓴다. 케이스 3곳(무브 6건)으로 두 번째로 얇다. 같은 병목 글이 쌓이면 규칙(P-/G- 계열) 표본도 같이 쌓인다.
- 이미 승인된 TRUST 케이스(Everlane·Ritual 등)에서 무브 1건을 골라 새 예측을 붙인다. 무브가 11건으로 가장 많아 후보가 풍부하고, 기준선 표본 0건 상태를 벗어나려면 발행 건수부터 늘려야 한다. 예측 항목 설계는 h168 스냅샷 수집이 확인된 뒤에 한다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-29-manual` · 트리거 manual · 목표 조사 1 / 초안 0
- 기준 날짜 2026-12-29 — 폴백: 예정 시각 없음(CMO_SCHEDULE 미설정), 실행 시각 UTC 날짜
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
- ℹ️ Notion 푸시: 4mo-retention-query-av-445100b7ffb4810fb860e6f010229eef ✅ DISCOVERY-2026-12-29 → https://app.notion.com/p/DISCOVERY-2026-12-29-445100b7ffb4819d8905ddb9b50d3044 푸시 완료 — 초안 0건 · 신규케이스 2건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-29-CMO-2 기록·재확인

_실행 키 `cmo-2026-12-29-manual` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
