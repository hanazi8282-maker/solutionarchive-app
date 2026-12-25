# 한도 대장 일일 갱신 2026-12-25

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-24T16:26Z -->
[병목 2026-12-25]
- 앱스토어 N/T/여유: 활성 8 / 필요 214 / 30% 여유 54 · 24h 방문 28 요청 38 신규 381 (exhausted 1055는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 257 (appstore 152 · danawa 7 · googleplay 78 · wordpress_org 20)
- 등록 속도(24h 새 타깃): 13
- 요청 예산 사용률(목표 90%↑): googleplay 47/45 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 2 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-24T16:26Z -->
[재고 게이지 2026-12-25]
- 수집 연료계: 소비형 appstore 20.3일 · youtube 3.5일 (14일 미만 1/2개) · 순환형 이상 32곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 20.3일(활성 8 + 즉시 예약 640) · 대기 예약 415 · 다음 자격 2026-12-25T00:19Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2026-12-29T05:36Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 24 · 다음 자격 2026-12-25T07:33Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-25T03:15Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.5일(활성 22 + 즉시 예약 202) · 대기 예약 251 · 다음 자격 2026-12-24T23:58Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 2개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 24개가 간격 대기 중(다음 자격 2026-12-25T07:33:49.189Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-25T03:15:30.415Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - velog: 보충 보류 — 24h 차단·쿼터 신호 2건(상향 금지)
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 251개가 간격 대기 중(다음 자격 2026-12-24T23:58:37.967Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 20곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-24T16:26Z -->
[한도 재평가 2026-12-25]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2923건 × 보수 단가) ≈ $2.63 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-24T20:38Z -->
[병목 2026-12-25]
- 앱스토어 N/T/여유: 활성 2 / 필요 214 / 30% 여유 59 · 24h 방문 29 요청 42 신규 414 (exhausted 1061는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 263 (appstore 153 · danawa 7 · googleplay 80 · wordpress_org 23)
- 등록 속도(24h 새 타깃): 13
- 요청 예산 사용률(목표 90%↑): googleplay 45/45 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 3 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-24T20:38Z -->
[재고 게이지 2026-12-25]
- 수집 연료계: 소비형 appstore 20일 · youtube 3.3일 (14일 미만 1/2개) · 순환형 이상 32곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 20일(활성 2 + 즉시 예약 639) · 대기 예약 422 · 다음 자격 2026-12-25T00:19Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2026-12-29T05:36Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 24 · 다음 자격 2026-12-25T07:33Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-25T03:15Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.3일(활성 21 + 즉시 예약 192) · 대기 예약 262 · 다음 자격 2026-12-24T23:58Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 2개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 24개가 간격 대기 중(다음 자격 2026-12-25T07:33:49.189Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-25T03:15:30.415Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - velog: 보충 보류 — 24h 차단·쿼터 신호 2건(상향 금지)
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 262개가 간격 대기 중(다음 자격 2026-12-24T23:58:37.967Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 20곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-24T20:38Z -->
[한도 재평가 2026-12-25]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2923건 × 보수 단가) ≈ $2.63 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-25T01:17Z -->
[병목 2026-12-25]
- 앱스토어 N/T/여유: 활성 2 / 필요 420 / 30% 여유 69 · 24h 방문 27 요청 41 신규 592 (exhausted 1063는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 440 (appstore 349 · danawa 7 · googleplay 71 · wordpress_org 13)
- 등록 속도(24h 새 타깃): 25
- 요청 예산 사용률(목표 90%↑): devto 60/54 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 3 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-25T01:17Z -->
[재고 게이지 2026-12-25]
- 수집 연료계: 소비형 appstore 10.6일 · youtube 3.4일 (14일 미만 2/2개) · 순환형 이상 32곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 10.6일(활성 2 + 즉시 예약 633) · 대기 예약 430 · 다음 자격 2026-12-25T02:58Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2026-12-29T05:36Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 24 · 다음 자격 2026-12-25T07:33Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-25T03:15Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.4일(활성 43 + 즉시 예약 189) · 대기 예약 266 · 다음 자격 2026-12-25T02:53Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 430개가 간격 대기 중(다음 자격 2026-12-25T02:58:56.140Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 2개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 24개가 간격 대기 중(다음 자격 2026-12-25T07:33:49.189Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-25T03:15:30.415Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - velog: 보충 보류 — 24h 차단·쿼터 신호 2건(상향 금지)
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 266개가 간격 대기 중(다음 자격 2026-12-25T02:53:40.052Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 20곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-25T01:17Z -->
[한도 재평가 2026-12-25]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2896건 × 보수 단가) ≈ $2.61 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - devto: 사용 60/60, 차단 0, 한 단계 60 → 120

<!-- 2026-12-25T10:18Z -->
[병목 2026-12-25]
- 앱스토어 N/T/여유: 활성 7 / 필요 420 / 30% 여유 59 · 24h 방문 27 요청 40 신규 576 (exhausted 1058는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 450 (appstore 354 · danawa 7 · googleplay 73 · wordpress_org 16)
- 등록 속도(24h 새 타깃): 25
- 요청 예산 사용률(목표 90%↑): devto 60/54 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 33 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-25T10:18Z -->
[재고 게이지 2026-12-25]
- 수집 연료계: 소비형 appstore 10.6일 · youtube 3.4일 (14일 미만 2/2개) · 순환형 이상 32곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-05T20:06Z · 긴급
- appstore: 재고 10.6일(활성 7 + 즉시 예약 627) · 대기 예약 431 · 다음 자격 2026-12-25T10:44Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 1 · 다음 자격 2026-12-31T01:49Z · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 정상
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 0) · 대기 예약 0 · 긴급
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2026-12-29T05:36Z · 긴급
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 41) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 33) · 대기 예약 21 · 다음 자격 2026-12-26T06:53Z · 경고
- hackernews: 순환형(활성 13) · 대기 예약 5 · 다음 자격 2026-12-30T04:36Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-06T22:47Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 2 · 다음 자격 2027-01-01T11:47Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2027-01-03T05:48Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 3 · 다음 자격 2026-12-27T05:43Z · 경고
- youtube: 재고 3.4일(활성 32 + 즉시 예약 198) · 대기 예약 268 · 다음 자격 2026-12-25T16:49Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2027-01-05T20:06:15.388Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 431개가 간격 대기 중(다음 자격 2026-12-25T10:44:48.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 2개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 21개가 간격 대기 중(다음 자격 2026-12-26T06:53:26.130Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 5개가 간격 대기 중(다음 자격 2026-12-30T04:36:04.507Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2027-01-06T22:47:44.054Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 2개가 간격 대기 중(다음 자격 2027-01-01T11:47:53.058Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2027-01-03T05:48:48.997Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - okky: 예약 1개가 간격 대기 중(다음 자격 2026-12-30T08:07:08.132Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-27T05:43:20.143Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 268개가 간격 대기 중(다음 자격 2026-12-25T16:49:52.292Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 21곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), devto(활성 1), disquiet(활성 0), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), retool_community(활성 2), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-25T10:18Z -->
[한도 재평가 2026-12-25]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4206건 × 보수 단가) ≈ $3.79 / 한도 $15 (25%) [추정]
- 상향 가능 소스(제안만):
  - devto: 사용 60/60, 차단 0, 한 단계 60 → 120
