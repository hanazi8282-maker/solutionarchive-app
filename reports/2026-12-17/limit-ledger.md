# 한도 대장 일일 갱신 2026-12-17

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-16T19:26Z -->
[병목 2026-12-17]
- 앱스토어 N/T/여유: 활성 1 / 필요 420 / 30% 여유 68 · 24h 방문 44 요청 47 신규 85 (exhausted 1044는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 447 (appstore 351 · danawa 7 · googleplay 89)
- 등록 속도(24h 새 타깃): 12
- 요청 예산 사용률(목표 90%↑): dcinside 36/36 도달 · github_issues 30/30 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 42 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-16T19:26Z -->
[재고 게이지 2026-12-17]
- 수집 연료계: 소비형 appstore 7.1일 · youtube 3.1일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 7.1일(활성 1 + 즉시 예약 423) · 대기 예약 621 · 다음 자격 2026-12-16T19:29Z · 경고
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
- googleplay: 순환형(활성 42) · 대기 예약 35 · 다음 자격 2026-12-17T11:25Z · 경고
- hackernews: 순환형(활성 12) · 대기 예약 11 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 3.1일(활성 25 + 즉시 예약 169) · 대기 예약 198 · 다음 자격 2026-12-16T22:21Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 621개가 간격 대기 중(다음 자격 2026-12-16T19:29:00.292Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 35개가 간격 대기 중(다음 자격 2026-12-17T11:25:35.634Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 11개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 198개가 간격 대기 중(다음 자격 2026-12-16T22:21:21.152Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-16T19:26Z -->
[한도 재평가 2026-12-17]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 0.9
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 1.6
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): unknown — 변경 뒤 요청 1건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4417건 × 보수 단가) ≈ $3.98 / 한도 $15 (27%) [추정]
- 상향 가능 소스(제안만):
  - dcinside: 사용 36/40, 차단 0, 한 단계 40 → 80

<!-- 2026-12-16T22:38Z -->
[병목 2026-12-17]
- 앱스토어 N/T/여유: 활성 1 / 필요 420 / 30% 여유 66 · 24h 방문 55 요청 61 신규 91 (exhausted 1044는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 450 (appstore 353 · danawa 7 · googleplay 90)
- 등록 속도(24h 새 타깃): 12
- 요청 예산 사용률(목표 90%↑): dcinside 36/36 도달 · github_issues 30/30 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 42 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-16T22:38Z -->
[재고 게이지 2026-12-17]
- 수집 연료계: 소비형 appstore 7일 · youtube 3일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 7일(활성 1 + 즉시 예약 418) · 대기 예약 626 · 다음 자격 2026-12-17T01:36Z · 경고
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
- googleplay: 순환형(활성 42) · 대기 예약 35 · 다음 자격 2026-12-17T11:25Z · 경고
- hackernews: 순환형(활성 12) · 대기 예약 11 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 3일(활성 22 + 즉시 예약 170) · 대기 예약 200 · 다음 자격 2026-12-17T07:59Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 626개가 간격 대기 중(다음 자격 2026-12-17T01:36:28.566Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 35개가 간격 대기 중(다음 자격 2026-12-17T11:25:35.634Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 11개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 200개가 간격 대기 중(다음 자격 2026-12-17T07:59:28.836Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-16T22:38Z -->
[한도 재평가 2026-12-17]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 0.9
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 1.6
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): unknown — 변경 뒤 요청 1건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4417건 × 보수 단가) ≈ $3.98 / 한도 $15 (27%) [추정]
- 상향 가능 소스(제안만):
  - dcinside: 사용 36/40, 차단 0, 한 단계 40 → 80

<!-- 2026-12-17T01:46Z -->
[병목 2026-12-17]
- 앱스토어 N/T/여유: 활성 6 / 필요 294 / 30% 여유 64 · 24h 방문 54 요청 74 신규 740 (exhausted 1039는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 316 (appstore 224 · danawa 7 · googleplay 85)
- 등록 속도(24h 새 타깃): 18
- 요청 예산 사용률(목표 90%↑): dcinside 36/36 도달 · github_issues 30/30 도달 · googleplay 45/45 도달
- 구글 플레이: 활성 42 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-17T01:46Z -->
[재고 게이지 2026-12-17]
- 수집 연료계: 소비형 appstore 9.8일 · youtube 3.1일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 9.8일(활성 6 + 즉시 예약 407) · 대기 예약 632 · 다음 자격 2026-12-17T05:14Z · 경고
- bobaedream: 순환형(활성 1) · 대기 예약 0 · 경고
- brunch: 순환형(활성 0) · 대기 예약 0 · 긴급
- bubble_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- clien: 순환형(활성 8) · 대기 예약 0 · 경고
- damoang: 순환형(활성 0) · 대기 예약 0 · 긴급
- dcinside: 순환형(활성 1) · 대기 예약 0 · 경고
- devto: 순환형(활성 1) · 대기 예약 0 · 경고
- disquiet: 순환형(활성 1) · 대기 예약 0 · 경고
- fmkorea: 순환형(활성 0) · 대기 예약 0 · 긴급
- frappe_forum: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-29T05:36Z · 경고
- ghost_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- github_issues: 순환형(활성 42) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 2) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 42) · 대기 예약 35 · 다음 자격 2026-12-17T11:25Z · 경고
- hackernews: 순환형(활성 12) · 대기 예약 11 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 3.1일(활성 28 + 즉시 예약 170) · 대기 예약 200 · 다음 자격 2026-12-17T07:59Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 보충 보류 — 24h 차단·쿼터 신호 1건(상향 금지)
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 35개가 간격 대기 중(다음 자격 2026-12-17T11:25:35.634Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 11개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 200개가 간격 대기 중(다음 자격 2026-12-17T07:59:28.836Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 8), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-17T01:46Z -->
[한도 재평가 2026-12-17]
- dcinside 36→18 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 0.9
- hackernews 472→300 (2026-12-14T08:31Z, yield-realloc): keep — 요청당 신규 0.8 → 1.6
- okky 131→75 (2026-12-14T08:31Z, yield-realloc): unknown — 변경 뒤 요청 1건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 5880건 × 보수 단가) ≈ $5.29 / 한도 $15 (35%) [추정]
- 상향 가능 소스(제안만):
  - dcinside: 사용 36/40, 차단 0, 한 단계 40 → 80

<!-- 2026-12-17T09:39Z -->
[병목 2026-12-17]
- 앱스토어 N/T/여유: 활성 1 / 필요 294 / 30% 여유 66 · 24h 방문 42 요청 62 신규 711 (exhausted 1044는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 322 (appstore 227 · danawa 7 · googleplay 88)
- 등록 속도(24h 새 타깃): 6
- 요청 예산 사용률(목표 90%↑): devto 60/54 도달
- 구글 플레이: 활성 42 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-17T09:39Z -->
[재고 게이지 2026-12-17]
- 수집 연료계: 소비형 appstore 9.9일 · youtube 3.1일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 9.9일(활성 1 + 즉시 예약 415) · 대기 예약 629 · 다음 자격 2026-12-17T11:13Z · 경고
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
- googleplay: 순환형(활성 42) · 대기 예약 35 · 다음 자격 2026-12-17T11:25Z · 경고
- hackernews: 순환형(활성 12) · 대기 예약 11 · 다음 자격 2026-12-18T16:32Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 경고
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
- youtube: 재고 3.1일(활성 22 + 즉시 예약 171) · 대기 예약 205 · 다음 자격 2026-12-17T16:56Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 보충 보류 — 24h 차단·쿼터 신호 1건(상향 금지)
  - clien: 예약 1개가 간격 대기 중(다음 자격 2026-12-31T01:49:23.090Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - frappe_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-29T05:36:27.887Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 35개가 간격 대기 중(다음 자격 2026-12-17T11:25:35.634Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 11개가 간격 대기 중(다음 자격 2026-12-18T16:32:31.359Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-23T00:36:55.243Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 4개가 간격 대기 중(다음 자격 2026-12-20T02:05:20.654Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 205개가 간격 대기 중(다음 자격 2026-12-17T16:56:51.632Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 24곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), softr_community(활성 2), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-17T09:39Z -->
[한도 재평가 2026-12-17]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4371건 × 보수 단가) ≈ $3.93 / 한도 $15 (26%) [추정]
- 상향 가능 소스(제안만):
  - devto: 사용 60/60, 차단 0, 한 단계 60 → 120
