# 한도 대장 일일 갱신 2026-12-30

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-29T17:12Z -->
[병목 2026-12-30]
- 앱스토어 N/T/여유: 활성 9 / 필요 210 / 30% 여유 51 · 24h 방문 19 요청 25 신규 309 (exhausted 1058는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 157 (appstore 150 · danawa 7)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): googleplay 11/11 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-29T17:12Z -->
[재고 게이지 2026-12-30]
- 수집 연료계: 소비형 appstore 18.5일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 18.5일(활성 9 + 즉시 예약 656) · 대기 예약 402 · 다음 자격 2026-12-29T21:00Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 21 · 다음 자격 2026-12-30T01:57Z · 정상
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-30T04:36Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-30T08:07Z · 긴급
- retool_community: 순환형(활성 2) · 대기 예약 0 · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 1) · 대기 예약 2 · 다음 자격 2027-01-09T12:12Z · 경고
- youtube: 재고 3.3일(활성 20 + 즉시 예약 209) · 대기 예약 290 · 다음 자격 2026-12-29T21:02Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-30T04:36:04.507Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 290개가 간격 대기 중(다음 자격 2026-12-29T21:02:15.475Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 21곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-29T17:12Z -->
[한도 재평가 2026-12-30]
- dcinside 16→8 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- hackernews 540→300 (2026-12-27T22:47Z, yield-realloc): rollback — 요청당 신규 5.2 → 2.3 (45% < 70%)
    롤백(적용 안 함): -- 롤백법이 reason 에 없음 — 한도 대장 확인
- okky 150→75 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- youtube 100→50 (2026-12-27T22:47Z, yield-realloc): keep — 요청당 신규 75.4 → 58.2
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 3935건 × 보수 단가) ≈ $3.54 / 한도 $15 (24%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-29T21:49Z -->
[병목 2026-12-30]
- 앱스토어 N/T/여유: 활성 8 / 필요 209 / 30% 여유 54 · 24h 방문 25 요청 42 신규 977 (exhausted 1059는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 154 (appstore 147 · danawa 7)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): github_issues 29/30 근접 · googleplay 11/11 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-29T21:49Z -->
[재고 게이지 2026-12-30]
- 수집 연료계: 소비형 appstore 18.4일 · youtube 3.5일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 18.4일(활성 8 + 즉시 예약 653) · 대기 예약 406 · 다음 자격 2026-12-30T01:39Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 21 · 다음 자격 2026-12-30T01:57Z · 정상
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-30T04:36Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-30T08:07Z · 긴급
- retool_community: 순환형(활성 2) · 대기 예약 0 · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 1) · 대기 예약 2 · 다음 자격 2027-01-09T12:12Z · 경고
- youtube: 재고 3.5일(활성 23 + 즉시 예약 216) · 대기 예약 280 · 다음 자격 2026-12-30T06:15Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-30T04:36:04.507Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 280개가 간격 대기 중(다음 자격 2026-12-30T06:15:53.603Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 21곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-29T21:49Z -->
[한도 재평가 2026-12-30]
- dcinside 16→8 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- hackernews 540→300 (2026-12-27T22:47Z, yield-realloc): rollback — 요청당 신규 5.2 → 2.3 (45% < 70%)
    롤백(적용 안 함): -- 롤백법이 reason 에 없음 — 한도 대장 확인
- okky 150→75 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- youtube 100→50 (2026-12-27T22:47Z, yield-realloc): keep — 요청당 신규 75.4 → 58.2
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2838건 × 보수 단가) ≈ $2.55 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-30T01:52Z -->
[병목 2026-12-30]
- 앱스토어 N/T/여유: 활성 10 / 필요 207 / 30% 여유 56 · 24h 방문 12 요청 29 신규 977 (exhausted 1057는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 148 (appstore 141 · danawa 7)
- 등록 속도(24h 새 타깃): 21
- 요청 예산 사용률(목표 90%↑): 없음
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-30T01:52Z -->
[재고 게이지 2026-12-30]
- 수집 연료계: 소비형 appstore 20.9일 · youtube 3.8일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 20.9일(활성 10 + 즉시 예약 660) · 대기 예약 397 · 다음 자격 2026-12-30T04:33Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 21 · 다음 자격 2026-12-30T01:57Z · 정상
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-30T04:36Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-30T08:07Z · 긴급
- retool_community: 순환형(활성 2) · 대기 예약 0 · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 1) · 대기 예약 2 · 다음 자격 2027-01-09T12:12Z · 경고
- youtube: 재고 3.8일(활성 34 + 즉시 예약 216) · 대기 예약 284 · 다음 자격 2026-12-30T06:15Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-30T04:36:04.507Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 284개가 간격 대기 중(다음 자격 2026-12-30T06:15:53.603Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 21곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-30T01:52Z -->
[한도 재평가 2026-12-30]
- dcinside 16→8 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- hackernews 540→300 (2026-12-27T22:47Z, yield-realloc): rollback — 요청당 신규 5.2 → 2.3 (45% < 70%)
    롤백(적용 안 함): -- 롤백법이 reason 에 없음 — 한도 대장 확인
- okky 150→75 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- youtube 100→50 (2026-12-27T22:47Z, yield-realloc): keep — 요청당 신규 75.4 → 58.2
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4267건 × 보수 단가) ≈ $3.84 / 한도 $15 (26%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-30T10:36Z -->
[병목 2026-12-30]
- 앱스토어 N/T/여유: 활성 6 / 필요 203 / 30% 여유 54 · 24h 방문 22 요청 42 신규 1170 (exhausted 1061는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 150 (appstore 143 · danawa 7)
- 등록 속도(24h 새 타깃): 15
- 요청 예산 사용률(목표 90%↑): googleplay 11/11 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-30T10:36Z -->
[재고 게이지 2026-12-30]
- 수집 연료계: 소비형 appstore 21.2일 · youtube 3.5일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 21.2일(활성 6 + 즉시 예약 672) · 대기 예약 389 · 다음 자격 2026-12-30T16:23Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 20 · 다음 자격 2027-01-01T06:02Z · 정상
- hackernews: 순환형(활성 14) · 대기 예약 6 · 다음 자격 2026-12-31T16:00Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 0 · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 1) · 대기 예약 2 · 다음 자격 2027-01-09T12:12Z · 경고
- youtube: 재고 3.5일(활성 19 + 즉시 예약 211) · 대기 예약 304 · 다음 자격 2026-12-30T13:00Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 6개가 간격 대기 중(다음 자격 2026-12-31T16:00:46.550Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 304개가 간격 대기 중(다음 자격 2026-12-30T13:00:29.619Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 22곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-30T10:36Z -->
[한도 재평가 2026-12-30]
- dcinside 16→8 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- hackernews 540→300 (2026-12-27T22:47Z, yield-realloc): rollback — 요청당 신규 5.2 → 2.3 (45% < 70%)
    롤백(적용 안 함): -- 롤백법이 reason 에 없음 — 한도 대장 확인
- okky 150→75 (2026-12-27T22:47Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- youtube 100→50 (2026-12-27T22:47Z, yield-realloc): keep — 요청당 신규 75.4 → 58.2
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2787건 × 보수 단가) ≈ $2.51 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음
