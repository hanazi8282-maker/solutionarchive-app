# CMO 데일리 다이제스트 2026-12-17

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 2건(가장 오래된 것 164시간 경과) — /dashboard 에서 연결 · 파이프라인 외 게시물 1건(초안 없이 직접 쓴 글 — 연결 대상 아님)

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

# 성과 해설 2026-12-17

**결론:** 채점으로 확인된 규칙은 아직 없습니다. 지금은 규칙을 평가하지 말고 표본을 쌓아야 합니다. 커버리지는 7/7이라 갭이 없습니다. 병목 선택을 막는 요인은 아니고, 막는 건 측정 쪽입니다.

## 채점 (score-predictions)
- **유효 0 / 무효 0 / 보류 6 (표본 부족)**. 보류 6은 아래 엔트리 3개에 달린 예측 항목입니다. 보류는 성공도 실패도 아닙니다.
- **채점 불가 1건**: LOG-20260907-01은 연결된 발행 글이 없습니다. 0건이 아니라 확인 불가입니다.
- 예측 항목은 7개인데 원자료에 항목별 판정이 나온 건 6개입니다. 7번째는 채점 불가 엔트리의 항목으로 보이지만, 원자료로는 확인 못 했습니다.
- LOG-20260906-01: like_rate·share_rate 모두 h168 스냅샷이 없어 보류입니다. 아직 그 시점이 안 됐거나 수집이 실패한 것이고, 원자료로는 둘을 구분할 수 없습니다.
- LOG-20260907-03: share_rate·like_rate 모두 h168 스냅샷이 없어 보류입니다. 사유는 위와 같습니다.
- LOG-20260907-02: 실측은 있으나 기준선 표본이 0건입니다. 4건 미만은 채점하지 않으므로 부트스트랩 구간 보류입니다.
- **규칙 근거로 쓰지 않습니다.** 부트스트랩 구간의 이 값은 참고값입니다.
- ⚠️ LOG-20260907-02는 reply_rate와 like_rate 실측이 둘 다 0.0315로 같습니다. 우연일 수 있지만, 지표 매핑 오류일 수도 있어 확인이 필요합니다. 원자료만으로는 판단하지 못했습니다.

## 규칙 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09 여섯 개 모두 유효 0 / 무효 0 / 보류 1이고 Wilson 하한은 계산되지 않았습니다.
- 어떤 규칙도 "먹힌다"거나 "안 먹힌다"고 말할 수 없습니다. 근거가 되는 n이 0입니다.

## 측정 상태
- 판정 로그 23개 중 예측이 달린 건 4개(약 17%)입니다. 나머지 19개는 채점 대상이 아닙니다. 예측 6필드가 비어 있는지는 이 자료로 확인하지 못했습니다.
- 실측 스냅샷은 14개이고 글 8건에 붙어 있습니다. 스냅샷 4건은 h1/h24/h168 창과 안 맞는 조기·사후 1회성 관측(catchup)이라 뺐습니다. 그 글에 데이터가 없다는 뜻은 아닙니다.
- 병목은 h168 스냅샷 부재입니다. 6항목 중 4항목이 여기서 막혔고, 나머지 2항목은 기준선 표본 0건에서 막혔습니다.
- 발행 누적 건수는 원자료에 없습니다. 스냅샷이 있는 글 8건을 발행 10건 문턱 미달의 간접 신호로만 보며, 확정은 아닙니다.

## 커버리지 (case-match --coverage)
- **매칭 가능 병목 7/7.** 케이스 2곳 미만인 갭 병목은 없습니다.
- 가장 얇은 곳은 DISTRIBUTION입니다. 케이스 3곳, 무브 6건(Figma, Testimonial.to, Zapier)입니다.
- SUPPLY도 케이스 3곳, 무브 5건으로 가장 적습니다(Fathom Analytics, Magic Spoon, Purple Innovation).
- 가장 두터운 곳은 TRUST입니다. 케이스 4곳, 무브 11건입니다.
- UNIT_ECONOMICS는 케이스 5곳, 무브 7건입니다. 나머지 AWARENESS, CONVERSION, RETENTION은 케이스 4곳이고 무브는 6~7건입니다.
- 얇은 곳은 3곳이라 매칭이 성립하긴 하지만 여유가 한 곳뿐입니다. 케이스 하나가 반려되거나 숨김 처리되면 2곳으로 줄어듭니다.

## 확인 못 한 것
- 무브별 제목, 훅, 예측 내용이 원자료에 없어서 무브 단위 후보는 고르지 못했습니다. 아래 후보는 병목 단위이고, 무브 선택은 CMO가 목록을 보고 정합니다.
- h168 스냅샷이 없는 이유(시점 미도래와 수집 실패 중 어느 쪽인지)를 구분하지 못했습니다.
- 발행 누적 건수와 `views < 100` 해당 건수는 확인 못 했습니다.
- `threads-report.mjs` 는 실행하지 않았습니다. 제공된 원자료만 근거로 삼았습니다.

## 진행 절차 점검 (_principles §0)
- 개선점: 이번 해설의 병목은 앵글이 아니라 채점 대기입니다. h168 스냅샷 수집이 되고 있는지부터 CTO 쪽에서 확인해야 합니다.
- 더 나은 방법: 새 앵글을 늘리기 전에, 이미 예측이 달린 글이 h168 시점에 도달하는 걸 기다리는 편이 규칙 신뢰도를 만드는 데 더 효율적입니다.

## 카드 후보
- SUPPLY 병목(Magic Spoon·Fathom Analytics·Purple Innovation) 무브 1개 — 케이스 3곳·무브 5건으로 전 병목 중 풀이 가장 얇아, 앞으로 케이스가 하나만 빠져도 매칭이 깨진다.
- DISTRIBUTION 병목(Figma·Testimonial.to·Zapier) 무브 1개 — 케이스 3곳으로 SUPPLY와 함께 최소 여유 구간이고, 두 병목을 번갈아 쓰면 같은 케이스가 연속으로 소진되는 것을 피할 수 있다.
- TRUST 병목(Everlane·Ritual·Seed Health·Tuft & Needle) 무브 1개 — 무브 11건으로 선택지가 가장 많아 예측이 달린 글을 만들기 쉽고, 기준선 표본 0건 상태를 4건 이상으로 끌어올리는 데 가장 빠른 풀이다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-17-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-17 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-17T23:37:16.513Z)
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
- ℹ️ Notion 푸시: ted-takedowns-shutdown-439100b7ffb481f287c4c248fa39c676 ✅ DISCOVERY-2026-12-17 → https://app.notion.com/p/DISCOVERY-2026-12-17-439100b7ffb4819f8104ee7bdc791acf 푸시 완료 — 초안 0건 · 신규케이스 2건 · 발굴 1건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-18-CMO 기록·재확인

_실행 키 `cmo-2026-12-17-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
