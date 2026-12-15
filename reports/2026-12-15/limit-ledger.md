# 한도 대장 일일 갱신 2026-12-15

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-14T18:59Z -->
[병목 2026-12-15]
- 앱스토어 N/T/여유: 활성 7 / 필요 397 / 30% 여유 63 · 24h 방문 36 요청 52 신규 999 (exhausted 1038는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 429 (appstore 327 · danawa 7 · googleplay 95)
- 등록 속도(24h 새 타깃): 14
- 요청 예산 사용률(목표 90%↑): dcinside 30/18 도달 · github_issues 30/30 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 45 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-14T18:59Z -->
[재고 게이지 2026-12-15]
- 수집 연료계: 소비형 appstore 7.1일 · youtube 2.8일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 7.1일(활성 7 + 즉시 예약 418) · 대기 예약 620 · 다음 자격 2026-12-14T22:05Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 45) · 대기 예약 42 · 다음 자격 2026-12-15T04:18Z · 경고
- hackernews: 순환형(활성 11) · 대기 예약 10 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- wordpress_org: 순환형(활성 1) · 대기 예약 3 · 다음 자격 2026-12-20T02:05Z · 경고
- youtube: 재고 2.8일(활성 27 + 즉시 예약 147) · 대기 예약 194 · 다음 자격 2026-12-15T09:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 620개가 간격 대기 중(다음 자격 2026-12-14T22:05:05.097Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 42개가 간격 대기 중(다음 자격 2026-12-15T04:18:59.562Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 10개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 3개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 194개가 간격 대기 중(다음 자격 2026-12-15T09:50:02.044Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 26곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-14T18:59Z -->
[한도 재평가 2026-12-15]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): pending — 변경 10h 경과 — 24h 뒤 재평가
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): pending — 변경 10h 경과 — 24h 뒤 재평가
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): pending — 변경 10h 경과 — 24h 뒤 재평가
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2870건 × 보수 단가) ≈ $2.58 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-15T06:33Z -->
[병목 2026-12-15]
- 앱스토어 N/T/여유: 활성 1 / 필요 420 / 30% 여유 66 · 24h 방문 38 요청 39 신규 118 (exhausted 1044는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 475 (appstore 353 · danawa 7 · googleplay 98 · wordpress_org 17)
- 등록 속도(24h 새 타깃): 14
- 요청 예산 사용률(목표 90%↑): github_issues 30/30 도달 · googleplay 43/45 근접
- 구글 플레이: 활성 43 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-15T06:33Z -->
[재고 게이지 2026-12-15]
- 수집 연료계: 소비형 appstore 6.8일 · youtube 2.8일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 6.8일(활성 1 + 즉시 예약 406) · 대기 예약 638 · 다음 자격 2026-12-15T07:59Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 43) · 대기 예약 40 · 다음 자격 2026-12-15T08:23Z · 경고
- hackernews: 순환형(활성 11) · 대기 예약 10 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 2.8일(활성 23 + 즉시 예약 147) · 대기 예약 198 · 다음 자격 2026-12-15T09:50Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 638개가 간격 대기 중(다음 자격 2026-12-15T07:59:03.574Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 40개가 간격 대기 중(다음 자격 2026-12-15T08:23:38.588Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 10개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 198개가 간격 대기 중(다음 자격 2026-12-15T09:50:02.044Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-15T06:33Z -->
[한도 재평가 2026-12-15]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): pending — 변경 22h 경과 — 24h 뒤 재평가
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): pending — 변경 22h 경과 — 24h 뒤 재평가
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): pending — 변경 22h 경과 — 24h 뒤 재평가
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2845건 × 보수 단가) ≈ $2.56 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-15T12:00Z -->
[병목 2026-12-15]
- 앱스토어 N/T/여유: 활성 1 / 필요 420 / 30% 여유 66 · 24h 방문 38 요청 38 신규 66 (exhausted 1044는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 471 (appstore 353 · danawa 7 · googleplay 94 · wordpress_org 17)
- 등록 속도(24h 새 타깃): 0
- 요청 예산 사용률(목표 90%↑): 없음
- 구글 플레이: 활성 43 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-15T12:00Z -->
[재고 게이지 2026-12-15]
- 수집 연료계: 소비형 appstore 6.9일 · youtube 3.1일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 6.9일(활성 1 + 즉시 예약 412) · 대기 예약 632 · 다음 자격 2026-12-15T12:48Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 7) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 43) · 대기 예약 37 · 다음 자격 2026-12-16T00:35Z · 경고
- hackernews: 순환형(활성 11) · 대기 예약 10 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 3.1일(활성 23 + 즉시 예약 160) · 대기 예약 185 · 다음 자격 2026-12-15T16:23Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 632개가 간격 대기 중(다음 자격 2026-12-15T12:48:20.633Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 37개가 간격 대기 중(다음 자격 2026-12-16T00:35:36.318Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 10개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 185개가 간격 대기 중(다음 자격 2026-12-15T16:23:11.369Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-15T12:00Z -->
[한도 재평가 2026-12-15]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 0.9
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 1.6
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): unknown — 변경 뒤 요청 1건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 1434건 × 보수 단가) ≈ $1.29 / 한도 $15 (9%) [추정]
- 상향 가능 소스(제안만):
  - 없음
