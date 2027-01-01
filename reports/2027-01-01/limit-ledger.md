# 한도 대장 일일 갱신 2027-01-01

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-31T17:08Z -->
[병목 2027-01-01]
- 앱스토어 N/T/여유: 활성 8 / 필요 207 / 30% 여유 53 · 24h 방문 26 요청 29 신규 170 (exhausted 1059는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 153 (appstore 146 · danawa 7)
- 등록 속도(24h 새 타깃): 10
- 요청 예산 사용률(목표 90%↑): 없음
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 2 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-31T17:08Z -->
[재고 게이지 2027-01-01]
- 수집 연료계: 소비형 appstore 21.8일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 30곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 21.8일(활성 8 + 즉시 예약 691) · 대기 예약 368 · 다음 자격 2026-12-31T18:34Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 정상
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 20 · 다음 자격 2027-01-01T06:02Z · 정상
- hackernews: 순환형(활성 13) · 대기 예약 6 · 다음 자격 2027-01-04T19:18Z · 경고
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
- youtube: 재고 3.3일(활성 20 + 즉시 예약 209) · 대기 예약 314 · 다음 자격 2027-01-01T03:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 6개가 간격 대기 중(다음 자격 2027-01-04T19:18:59.780Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 314개가 간격 대기 중(다음 자격 2027-01-01T03:50:58.937Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-31T17:08Z -->
[한도 재평가 2027-01-01]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2844건 × 보수 단가) ≈ $2.56 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-31T21:22Z -->
[병목 2027-01-01]
- 앱스토어 N/T/여유: 활성 0 / 필요 214 / 30% 여유 62 · 24h 방문 31 요청 36 신규 361 (exhausted 1067는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 159 (appstore 152 · danawa 7)
- 등록 속도(24h 새 타깃): 10
- 요청 예산 사용률(목표 90%↑): googleplay 11/11 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 2 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-31T21:22Z -->
[재고 게이지 2027-01-01]
- 수집 연료계: 소비형 appstore 21.5일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 30곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 21.5일(활성 0 + 즉시 예약 688) · 대기 예약 379 · 다음 자격 2026-12-31T21:32Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 정상
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 20 · 다음 자격 2027-01-01T06:02Z · 정상
- hackernews: 순환형(활성 12) · 대기 예약 7 · 다음 자격 2027-01-04T19:18Z · 경고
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
- youtube: 재고 3.3일(활성 23 + 즉시 예약 203) · 대기 예약 317 · 다음 자격 2027-01-01T03:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2027-01-04T19:18:59.780Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 317개가 간격 대기 중(다음 자격 2027-01-01T03:50:58.937Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-31T21:22Z -->
[한도 재평가 2027-01-01]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2844건 × 보수 단가) ≈ $2.56 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2027-01-01T01:54Z -->
[병목 2027-01-01]
- 앱스토어 N/T/여유: 활성 0 / 필요 294 / 30% 여유 63 · 24h 방문 32 요청 37 신규 295 (exhausted 1067는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 238 (appstore 231 · danawa 7)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): devto 56/54 도달 · github_issues 30/30 도달 · googleplay 11/11 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 2 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2027-01-01T01:54Z -->
[재고 게이지 2027-01-01]
- 수집 연료계: 소비형 appstore 16.3일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 16.3일(활성 0 + 즉시 예약 683) · 대기 예약 384 · 다음 자격 2027-01-01T05:42Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 20 · 다음 자격 2027-01-01T06:02Z · 정상
- hackernews: 순환형(활성 12) · 대기 예약 7 · 다음 자격 2027-01-04T19:18Z · 경고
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
- youtube: 재고 3.3일(활성 27 + 즉시 예약 203) · 대기 예약 320 · 다음 자격 2027-01-01T03:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2027-01-04T19:18:59.780Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 320개가 간격 대기 중(다음 자격 2027-01-01T03:50:58.937Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2027-01-01T01:54Z -->
[한도 재평가 2027-01-01]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2890건 × 보수 단가) ≈ $2.60 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - devto: 사용 56/60, 차단 0, 한 단계 60 → 120

<!-- 2027-01-01T10:55Z -->
[병목 2027-01-01]
- 앱스토어 N/T/여유: 활성 3 / 필요 294 / 30% 여유 57 · 24h 방문 34 요청 39 신규 267 (exhausted 1064는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 241 (appstore 234 · danawa 7)
- 등록 속도(24h 새 타깃): 7
- 요청 예산 사용률(목표 90%↑): devto 51/54 근접 · github_issues 30/30 도달 · googleplay 14/11 도달 · make_community 27/24 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2027-01-01T10:55Z -->
[재고 게이지 2027-01-01]
- 수집 연료계: 소비형 appstore 16.2일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 31곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 16.2일(활성 3 + 즉시 예약 676) · 대기 예약 388 · 다음 자격 2027-01-01T18:16Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2027-01-06T20:04Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 19 · 다음 자격 2027-01-01T21:33Z · 정상
- hackernews: 순환형(활성 12) · 대기 예약 7 · 다음 자격 2027-01-04T19:18Z · 경고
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
- youtube: 재고 3.3일(활성 20 + 즉시 예약 209) · 대기 예약 321 · 다음 자격 2027-01-01T16:00Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T20:04:34.412Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2027-01-04T19:18:59.780Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 2개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2027-01-09T12:12:59.738Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 321개가 간격 대기 중(다음 자격 2027-01-01T16:00:29.150Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2027-01-01T10:55Z -->
[한도 재평가 2027-01-01]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2890건 × 보수 단가) ≈ $2.60 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음
