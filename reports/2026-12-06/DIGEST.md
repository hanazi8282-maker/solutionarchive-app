# CMO 데일리 다이제스트 2026-12-06

**붙여넣기 대기: 0건**

## TL;DR

1. 조사 1건 · 적립 1건 · 초안 0건.
2. 막힌 단계 없음.
3. 오늘 발행 대기 없음.
4. ⚠️ 발행됐는데 연결 안 된 Threads 게시물 1건(가장 오래된 것 311시간 경과) — /dashboard 에서 연결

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

# 성과 해설 — 2026-12-06 (읽기 전용, 원자료 텍스트만 근거)

## 결론 (맨 위 3줄)
- 채점으로 확정된 규칙은 **0개**다. 유효 0 / 무효 0 / 보류 6이라, 어떤 훅·규칙도 "먹힌다"거나 "안 먹힌다"고 말할 수 없다.
- 커버리지는 문제없다(매칭 가능 병목 7/7). 병목이 모자라서가 아니라, **측정이 막혀 있어서** 다음 앵글을 성과로 고를 수 없다.
- 지금 할 일은 새 앵글 발굴이 아니다. 7일치 스냅샷이 쌓이도록 기다리고, 연결된 발행 글이 없는 `LOG-20260907-01` 을 확인하는 것이다.

## 채점 (예측 항목 7개, 엔트리 4개)
- **유효 0**
- **무효 0**
- **보류 6** (표본 부족, 성공도 실패도 아니다). 아래 두 사유로 나뉜다.
  - h168 스냅샷 없음: 4개 (`LOG-20260906-01` 2개, `LOG-20260907-03` 2개). 그 시점이 안 됐거나 수집이 실패했다. 둘 중 어느 쪽인지는 원자료로 **확인 불가**다.
  - 부트스트랩 구간: 2개 (`LOG-20260907-02`). 기준선 표본이 0건이다(4건 미만은 채점하지 않는다).
- **채점 불가 1건**: `LOG-20260907-01`. 연결된 발행 글이 없다. 이 건은 보류 6개에 들어 있지 않고 따로 센다.
- 7개 중 6개만 판정에 올라와서, 나머지 1개는 이 건의 항목으로 보인다. 다만 원자료에 항목 내역이 없어 **확인 불가**다.

## 규칙별 신뢰도
- C-12, G-4, G-8, H3, P-03, P-09: 각각 유효 0 / 무효 0 / 보류 1, Wilson 하한은 계산 불가(`-`).
- 규칙 6개 모두 n=0이라 규칙 근거로 쓸 수 있는 판정이 없다. 부트스트랩 판정은 참고값일 뿐이다.

## 측정 상태
- 실측 스냅샷은 14개(post 8건)다.
- 스냅샷 4건은 제외됐다. h1/h24/h168 명목 창과 안 맞는 'catchup' 1회성 관측이다. 그 글에 데이터가 없다는 뜻은 아니다.
- **확인 필요**: `LOG-20260907-02` 의 `reply_rate` 와 `like_rate` 실측이 둘 다 0.0315 로 같다. 우연일 수도 있고 수집·매핑 오류일 수도 있다. 원자료만으로는 가를 수 없어 **확인 불가**다. 채점이 열리기 전에 CTO 쪽 점검을 권한다.

## 커버리지
- **매칭 가능 병목 7/7.** 케이스 0~1곳인 갭 병목은 **없다**.
- 가장 얇은 곳은 DISTRIBUTION(케이스 3·무브 6)과 SUPPLY(케이스 3·무브 5)다. 매칭 하한(케이스 2곳)에서 1곳 여유뿐이다. 케이스 하나가 반려되거나 내려가면 SUPPLY 는 2곳이 된다.
- 가장 두터운 곳은 TRUST(케이스 4·무브 11)와 UNIT_ECONOMICS(케이스 5·무브 7)다.
- 나머지 AWARENESS(4·6)·CONVERSION(4·7)·RETENTION(4·6)은 중간이다.

## 확인 못 한 것
- 어떤 병목·무브가 이미 발행됐는지. 원자료에 없다.
- 후보를 무브 단위로 확정하는 것. 무브 제목과 id 가 원자료에 없어 병목·케이스 단위까지만 적는다.
- h168 스냅샷이 없는 이유(시점 미도래 vs 수집 실패).
- `LOG-20260907-01` 의 발행 글 연결이 끊긴 이유.

## 카드 후보
- TRUST 병목 — Everlane·Ritual·Seed Health·Tuft & Needle 중 무브 선정. 무브가 11건으로 가장 많아서, 성과 판정이 열렸을 때 같은 병목 안에서 훅만 바꿔 비교하기 좋다. 성과 근거는 아직 없고 소재 여유가 근거다.
- UNIT_ECONOMICS 병목 — Bannerbear·Blueland·Plausible·Shyp·Harry's 중 무브 선정. 케이스가 5곳으로 가장 넓어 교차 매칭이 안정적이고, 한 곳이 빠져도 매칭 하한 아래로 안 내려간다.
- SUPPLY 병목 — Fathom Analytics·Magic Spoon·Purple Innovation 중 무브 선정. 무브 5건·케이스 3곳으로 가장 얇아서, 케이스가 하나 빠지기 전에 글감과 근거를 먼저 검증해 두는 편이 안전하다.

## 다음 주 주목 지표

- `like_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `share_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.
- `reply_rate` — 지난 예측이 보류다(표본 부족). 다음 주 실측을 본다.

## 실행 기록

- 실행 키: `cmo-2026-12-06-cron` · 트리거 cron · 목표 조사 6 / 초안 2
- 기준 날짜 2026-12-06 — 예정 크론 `17 20 * * *` 의 UTC 날짜 (실행 시각 2026-12-07T01:52:24.603Z)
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
- ℹ️ Notion 푸시: tion.com/p/CASE-snip-salon-scheduling-no-domain-unreachable-niche-solo-saas-shutdown-42f100b7ffb481b5a825dc178fb60bdd ⏭️ 발굴 — 채택·확인불가 0건 (후보 3건). 페이지를 만들지 않는다. 푸시 완료 — 초안 0건 · 신규케이스 1건 · 발굴 0건 · 스킵 0건
- ✅ `status_log` Notion 일일 상태 로그 — 2026-12-07-CMO 기록·재확인

_실행 키 `cmo-2026-12-06-cron` · 상세 상태는 reports/status/DASHBOARD.md_

⛔ 이 루프는 발행하지 않는다. 발행 버튼은 사람이 Threads 앱에서 직접 누른다 (CLAUDE.md §10).
