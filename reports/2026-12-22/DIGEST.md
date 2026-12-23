# CMO 데일리 다이제스트 2026-12-22

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 285시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 2026-12-22 성과 해설 (sa-cmo-analyst, 읽기 전용)

**결론: 오늘 근거로 쓸 수 있는 채점은 0건이다. 예측 7개 중 6개는 보류이고 1개는 채점 불가다. 커버리지는 7/7이라 갭은 없다.**

- 지금 필요한 일은 새 훅을 시험하는 게 아니다. h168 스냅샷을 모으고 기준선 표본 4건을 채우는 일이다.
- 아래 수치의 출처는 모두 `score-predictions`와 `coverage` 출력이다.

## 채점 (예측 항목 7개 기준)

- **유효 0 / 무효 0 / 보류 6 (표본 부족)** / 채점 불가 1 (확인 불가)
- 보류 6개는 LOG 3건(LOG-20260906-01, LOG-20260907-02, LOG-20260907-03)에 각 2개씩 달려 있다.
- 항목 7개는 엔트리 4건에 걸려 있다. 나머지 1개는 LOG-20260907-01에 있다.
- 보류 사유 A (4개): h168 스냅샷이 없다.
  - 해당 엔트리는 LOG-20260906-01(like_rate, share_rate)과 LOG-20260907-03(share_rate, like_rate)이다.
  - 아직 그 시점이 안 됐거나 수집이 실패했다. 이 출력만으로는 둘을 구분할 수 없다.
- 보류 사유 B (2개): 부트스트랩 구간이다. LOG-20260907-02(reply_rate, like_rate)는 기준선 표본이 0건이다. 4건 미만은 채점하지 않는다.
- 채점 불가 1건: LOG-20260907-01은 연결된 발행 글이 없다. "0건"이 아니라 "확인 불가"이고, 연결이 끊긴 것인지 아직 발행 전인지는 이 출력으로 알 수 없다.
- 표본 규모: 실측 스냅샷 14개(post 8건). 명목 창(h1/h24/h168)과 안 맞는 'catchup' 스냅샷 4건은 채점에서 뺐다. 그 글에 데이터가 없다는 뜻은 아니다.

## 규칙별 신뢰도

- C-12, G-4, G-8, H3, P-03, P-09는 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 "-"다.
- 6개 규칙 모두 판정할 근거가 없다. "먹힌다"도 "안 먹힌다"도 말할 수 없다.

## 눈여겨볼 점

- LOG-20260907-02는 reply_rate와 like_rate 실측값이 둘 다 0.0315로 같다. 우연일 수 있지만, 지표 매핑 문제일 가능성도 있다.
  - 이 출력만으로는 가를 수 없다.
  - 이 건은 부트스트랩 구간이라 어차피 규칙 근거로 쓰지 않는다.
  - 값 출처는 `collect-metrics` 쪽에서 확인하면 된다.
- 보류 6개 중 4개가 "h168 없음"이다. 수집 지연이 일시적인지 구조적인지 확인해야 한다. 같은 사유가 계속 쌓이면 보류 처리가 수집 실패를 가리는 안전장치가 된다(§7.2).

## 커버리지 갭

- **매칭 가능 병목 7/7. 갭 없음.** 케이스 0곳 또는 1곳인 병목은 없다.
- 가장 얇은 병목은 케이스 3곳짜리 둘이다. 한 곳이 반려되어도 매칭 하한(2곳)은 유지되지만 여유는 1곳뿐이다.
  - DISTRIBUTION: 케이스 3곳, 무브 6건
  - SUPPLY: 케이스 3곳, 무브 5건
- 나머지: AWARENESS 4곳/6건, TRUST 4곳/11건, CONVERSION 4곳/7건, RETENTION 4곳/6건, UNIT_ECONOMICS 5곳/7건.

## 확인 못 한 것

- 개별 무브의 내용·등급·발행 이력은 원자료에 없다. 그래서 앵글 후보는 병목 단위로만 적었고, 무브 단위 선정은 확인 불가다.
- 발행 글의 views 수와 posts별 발행 누적 건수는 원자료에 없다. 부트스트랩 구간(발행 10건 미만)을 벗어났는지는 이 출력만으로 확인할 수 없다.
- `threads-report.mjs`는 이번 원자료에 포함되지 않았다. 성과 추이는 평가하지 않았다.
- 진행 판단 절차(§0)로 점검한 것: "가장 효율적인가"를 따졌고, 새 예측을 더 쌓기보다 대기 중인 예측을 풀 시료를 먼저 확보하는 쪽이 효율적이라고 판단했다. 개선점으로 위의 h168 수집 확인과 LOG-20260907-01 연결 확인을 찾았다.

## 카드 후보

- SUPPLY 병목에서 무브 1개 (Fathom Analytics · Magic Spoon · Purple Innovation 중). 케이스 3곳·무브 5건으로 7개 병목 중 무브 수가 가장 적다. 이 병목의 글이 규칙 신뢰도에 쌓이는 첫 표본이 된다.
- DISTRIBUTION 병목에서 무브 1개 (Figma · Testimonial.to · Zapier 중). 케이스 3곳으로 여유가 한 곳뿐이라, 지금 실측을 쌓아 두면 병목 단위 평가의 근거가 된다.
- TRUST 병목에서 무브 1개. 무브 11건으로 후보가 가장 많아 앞의 둘과 달리 고를 폭이 넓고, 보류 중인 규칙 6개의 기준선 표본(4건)을 빨리 채울 수 있다. 기준선이 차기 전에는 어떤 훅도 채점되지 않는다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-22-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-22 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-23T00:27:47.511Z)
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
- ℹ️ Notion 푸시: tains-shutdown-23-days-43f100b7ffb4819db67bf953bc41ed06 ✅ DISCOVERY-2026-12-22 → https://app.notion.com/p/DISCOVERY-2026-12-22-43f100b7ffb481389bd4fa57f92f168c 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-23-CMO 기록·재확인

_실행 키 `cmo-2026-12-22-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
