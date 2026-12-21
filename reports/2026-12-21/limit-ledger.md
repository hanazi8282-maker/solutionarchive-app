# 한도 대장 일일 갱신 2026-12-21

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-20T15:13Z -->
[병목 2026-12-21]
- 앱스토어 N/T/여유: 활성 7 / 필요 210 / 30% 여유 59 · 24h 방문 24 요청 36 신규 216 (exhausted 1040는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 179 (appstore 144 · danawa 7 · googleplay 12 · wordpress_org 16)
- 등록 속도(24h 새 타깃): 20
- 요청 예산 사용률(목표 90%↑): dcinside 34/36 근접 · googleplay 22/22 도달
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-20T15:13Z -->
[재고 게이지 2026-12-21]
- 수집 연료계: 소비형 appstore 16일 · youtube 3.6일 (14일 미만 1/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 16일(활성 7 + 즉시 예약 554) · 대기 예약 486 · 다음 자격 2026-12-20T18:07Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 39) · 대기 예약 29 · 다음 자격 2026-12-21T16:22Z · 경고
- hackernews: 순환형(활성 15) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-23T00:36Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.6일(활성 20 + 즉시 예약 208) · 대기 예약 200 · 다음 자격 2026-12-20T16:58Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 29개가 간격 대기 중(다음 자격 2026-12-21T16:22:29.300Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 200개가 간격 대기 중(다음 자격 2026-12-20T16:58:10.280Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), invoiceninja_forum(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-20T15:13Z -->
[한도 재평가 2026-12-21]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2856건 × 보수 단가) ≈ $2.57 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-20T19:19Z -->
[병목 2026-12-21]
- 앱스토어 N/T/여유: 활성 1 / 필요 210 / 30% 여유 65 · 24h 방문 29 요청 42 신규 260 (exhausted 1046는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 185 (appstore 144 · danawa 7 · googleplay 15 · wordpress_org 19)
- 등록 속도(24h 새 타깃): 20
- 요청 예산 사용률(목표 90%↑): dcinside 37/36 도달 · googleplay 22/22 도달
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-20T19:19Z -->
[재고 게이지 2026-12-21]
- 수집 연료계: 소비형 appstore 15.9일 · youtube 3.4일 (14일 미만 1/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 15.9일(활성 1 + 즉시 예약 557) · 대기 예약 489 · 다음 자격 2026-12-20T21:26Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 39) · 대기 예약 29 · 다음 자격 2026-12-21T16:22Z · 경고
- hackernews: 순환형(활성 15) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-23T00:36Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.4일(활성 20 + 즉시 예약 198) · 대기 예약 210 · 다음 자격 2026-12-20T21:30Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 29개가 간격 대기 중(다음 자격 2026-12-21T16:22:29.300Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 210개가 간격 대기 중(다음 자격 2026-12-20T21:30:18.745Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), invoiceninja_forum(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-20T19:19Z -->
[한도 재평가 2026-12-21]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2856건 × 보수 단가) ≈ $2.57 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - dcinside: 사용 37/40, 차단 0, 한 단계 40 → 80

<!-- 2026-12-21T00:23Z -->
[병목 2026-12-21]
- 앱스토어 N/T/여유: 활성 5 / 필요 140 / 30% 여유 68 · 24h 방문 27 요청 50 신규 808 (exhausted 1050는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 144 (appstore 67 · danawa 7 · googleplay 5 · wordpress_org 65)
- 등록 속도(24h 새 타깃): 27
- 요청 예산 사용률(목표 90%↑): appstore 50/50 도달 · dcinside 45/18 도달 · googleplay 22/22 도달
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-21T00:23Z -->
[재고 게이지 2026-12-21]
- 수집 연료계: 소비형 appstore 28.4일 · youtube 12.4일 (14일 미만 1/2개) · 순환형 이상 23곳(82cook, bobaedream, brunch, clien, damoang 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 28.4일(활성 5 + 즉시 예약 563) · 대기 예약 487 · 다음 자격 2026-12-21T02:11Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 정상
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 정상
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 정상
- googleplay: 순환형(활성 39) · 대기 예약 29 · 다음 자격 2026-12-21T16:22Z · 경고
- hackernews: 순환형(활성 16) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 정상
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 정상
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 정상
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-23T00:36Z · 정상
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 정상
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 정상
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 12.4일(활성 38 + 즉시 예약 210) · 대기 예약 198 · 다음 자격 2026-12-21T07:50Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 29개가 간격 대기 중(다음 자격 2026-12-21T16:22:29.300Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 198개가 간격 대기 중(다음 자격 2026-12-21T07:50:52.960Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 15곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), invoiceninja_forum(활성 0), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-21T00:23Z -->
[한도 재평가 2026-12-21]
- dcinside 36→18 (2026-12-20T22:09Z, yield-realloc): pending — 변경 2h 경과 — 24h 뒤 재평가
- hackernews 458→300 (2026-12-20T22:09Z, yield-realloc): pending — 변경 2h 경과 — 24h 뒤 재평가
- okky 127→75 (2026-12-20T22:09Z, yield-realloc): pending — 변경 2h 경과 — 24h 뒤 재평가
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2859건 × 보수 단가) ≈ $2.57 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-21T10:24Z -->
[병목 2026-12-21]
- 앱스토어 N/T/여유: 활성 5 / 필요 208 / 30% 여유 61 · 24h 방문 32 요청 50 신규 625 (exhausted 1050는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 179 (appstore 142 · danawa 7 · googleplay 13 · wordpress_org 17)
- 등록 속도(24h 새 타깃): 27
- 요청 예산 사용률(목표 90%↑): appstore 50/50 도달 · dcinside 40/36 도달 · devto 59/54 도달 · googleplay 24/22 도달
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-21T10:24Z -->
[재고 게이지 2026-12-21]
- 수집 연료계: 소비형 appstore 17.8일 · youtube 3.7일 (14일 미만 1/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 17.8일(활성 5 + 즉시 예약 564) · 대기 예약 486 · 다음 자격 2026-12-21T10:38Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 39) · 대기 예약 29 · 다음 자격 2026-12-21T16:22Z · 경고
- hackernews: 순환형(활성 16) · 대기 예약 8 · 다음 자격 2026-12-23T10:54Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-23T00:36Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 0 · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.7일(활성 21 + 즉시 예약 213) · 대기 예약 212 · 다음 자격 2026-12-21T10:45Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 29개가 간격 대기 중(다음 자격 2026-12-21T16:22:29.300Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 8개가 간격 대기 중(다음 자격 2026-12-23T10:54:16.895Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 212개가 간격 대기 중(다음 자격 2026-12-21T10:45:38.635Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), invoiceninja_forum(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-21T10:24Z -->
[한도 재평가 2026-12-21]
- dcinside 36→18 (2026-12-20T22:09Z, yield-realloc): pending — 변경 12h 경과 — 24h 뒤 재평가
- hackernews 458→300 (2026-12-20T22:09Z, yield-realloc): pending — 변경 12h 경과 — 24h 뒤 재평가
- okky 127→75 (2026-12-20T22:09Z, yield-realloc): pending — 변경 12h 경과 — 24h 뒤 재평가
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2859건 × 보수 단가) ≈ $2.57 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - devto: 사용 59/60, 차단 0, 한 단계 60 → 120
