# 한도 대장 일일 갱신 2026-12-19

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-18T15:44Z -->
[병목 2026-12-19]
- 앱스토어 N/T/여유: 활성 7 / 필요 203 / 30% 여유 59 · 24h 방문 25 요청 71 신규 2441 (exhausted 1038는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 158 (appstore 137 · danawa 7 · googleplay 14)
- 등록 속도(24h 새 타깃): 9
- 요청 예산 사용률(목표 90%↑): appstore 71/50 도달 · github_issues 30/30 도달 · googleplay 43/22 도달
- 구글 플레이: 활성 41 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 3 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-18T15:44Z -->
[재고 게이지 2026-12-19]
- 수집 연료계: 소비형 appstore 11.1일 · youtube 3.2일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 11.1일(활성 7 + 즉시 예약 461) · 대기 예약 577 · 다음 자격 2026-12-18T16:12Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 41) · 대기 예약 33 · 다음 자격 2026-12-19T09:15Z · 경고
- hackernews: 순환형(활성 13) · 대기 예약 12 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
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
- wordpress_org: 순환형(활성 1) · 대기 예약 4 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 3.2일(활성 21 + 즉시 예약 180) · 대기 예약 204 · 다음 자격 2026-12-19T02:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 보충 보류 — 24h 차단·쿼터 신호 2건(상향 금지)
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 보충 보류 — 24h 차단·쿼터 신호 1건(상향 금지)
  - hackernews: 예약 12개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 204개가 간격 대기 중(다음 자격 2026-12-19T02:50:49.352Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-18T15:44Z -->
[한도 재평가 2026-12-19]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2910건 × 보수 단가) ≈ $2.62 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-18T19:45Z -->
[병목 2026-12-19]
- 앱스토어 N/T/여유: 활성 3 / 필요 212 / 30% 여유 63 · 24h 방문 22 요청 45 신규 1233 (exhausted 1042는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 168 (appstore 146 · danawa 7 · googleplay 15)
- 등록 속도(24h 새 타깃): 9
- 요청 예산 사용률(목표 90%↑): appstore 45/50 근접 · github_issues 30/30 도달 · googleplay 32/22 도달
- 구글 플레이: 활성 41 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 3 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-18T19:45Z -->
[재고 게이지 2026-12-19]
- 수집 연료계: 소비형 appstore 11.4일 · youtube 3.2일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 11.4일(활성 3 + 즉시 예약 477) · 대기 예약 565 · 다음 자격 2026-12-18T21:42Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 41) · 대기 예약 33 · 다음 자격 2026-12-19T09:15Z · 경고
- hackernews: 순환형(활성 13) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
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
- wordpress_org: 순환형(활성 1) · 대기 예약 4 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 3.2일(활성 21 + 즉시 예약 179) · 대기 예약 205 · 다음 자격 2026-12-19T02:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 보충 보류 — 24h 차단·쿼터 신호 2건(상향 금지)
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 보충 보류 — 24h 차단·쿼터 신호 1건(상향 금지)
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 205개가 간격 대기 중(다음 자격 2026-12-19T02:50:49.352Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-18T19:45Z -->
[한도 재평가 2026-12-19]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2910건 × 보수 단가) ≈ $2.62 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-19T00:25Z -->
[병목 2026-12-19]
- 앱스토어 N/T/여유: 활성 2 / 필요 220 / 30% 여유 65 · 24h 방문 23 요청 34 신규 304 (exhausted 1045는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 174 (appstore 153 · danawa 7 · googleplay 14)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): googleplay 22/22 도달
- 구글 플레이: 활성 40 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 4 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-19T00:25Z -->
[재고 게이지 2026-12-19]
- 수집 연료계: 소비형 appstore 13.8일 · youtube 3.2일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 13.8일(활성 2 + 즉시 예약 482) · 대기 예약 563 · 다음 자격 2026-12-19T00:26Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 40) · 대기 예약 34 · 다음 자격 2026-12-19T09:15Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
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
- wordpress_org: 순환형(활성 1) · 대기 예약 4 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 3.2일(활성 24 + 즉시 예약 179) · 대기 예약 206 · 다음 자격 2026-12-19T02:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 보충 보류 — 24h 차단·쿼터 신호 3건(상향 금지)
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 보충 보류 — 24h 차단·쿼터 신호 1건(상향 금지)
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 206개가 간격 대기 중(다음 자격 2026-12-19T02:50:49.352Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-19T00:25Z -->
[한도 재평가 2026-12-19]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2940건 × 보수 단가) ≈ $2.65 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-19T09:03Z -->
[병목 2026-12-19]
- 앱스토어 N/T/여유: 활성 7 / 필요 216 / 30% 여유 59 · 24h 방문 24 요청 36 신규 325 (exhausted 1040는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 171 (appstore 150 · danawa 7 · googleplay 14)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): disquiet 43/46 근접
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 3 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-19T09:03Z -->
[재고 게이지 2026-12-19]
- 수집 연료계: 소비형 appstore 15.3일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 15.3일(활성 7 + 즉시 예약 527) · 대기 예약 513 · 다음 자격 2026-12-19T18:21Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 39) · 대기 예약 35 · 다음 자격 2026-12-19T09:15Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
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
- wordpress_org: 순환형(활성 1) · 대기 예약 4 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 3.3일(활성 21 + 즉시 예약 188) · 대기 예약 200 · 다음 자격 2026-12-19T13:45Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 35개가 간격 대기 중(다음 자격 2026-12-19T09:15:14.707Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 200개가 간격 대기 중(다음 자격 2026-12-19T13:45:02.317Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-19T09:03Z -->
[한도 재평가 2026-12-19]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2940건 × 보수 단가) ≈ $2.65 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-19T14:58Z -->
[병목 2026-12-19]
- 앱스토어 N/T/여유: 활성 7 / 필요 216 / 30% 여유 58 · 24h 방문 23 요청 35 신규 325 (exhausted 1040는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 171 (appstore 151 · danawa 7 · googleplay 13)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): 없음
- 구글 플레이: 활성 39 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 2 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-19T14:58Z -->
[재고 게이지 2026-12-19]
- 수집 연료계: 소비형 appstore 15.3일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 15.3일(활성 7 + 즉시 예약 527) · 대기 예약 513 · 다음 자격 2026-12-19T18:21Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 39) · 대기 예약 30 · 다음 자격 2026-12-20T08:01Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 9 · 다음 자격 2026-12-21T07:43Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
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
- wordpress_org: 순환형(활성 1) · 대기 예약 4 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 3.3일(활성 20 + 즉시 예약 190) · 대기 예약 199 · 다음 자격 2026-12-19T18:35Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 30개가 간격 대기 중(다음 자격 2026-12-20T08:01:26.361Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-21T07:43:27.011Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 199개가 간격 대기 중(다음 자격 2026-12-19T18:35:05.182Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-19T14:58Z -->
[한도 재평가 2026-12-19]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2879건 × 보수 단가) ≈ $2.59 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음
