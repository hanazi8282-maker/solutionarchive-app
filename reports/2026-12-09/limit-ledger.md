# 한도 대장 일일 갱신 2026-12-09

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-08T21:19Z -->
(node:2664) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-09]
- 앱스토어 N/T/여유: 활성 70 / 필요 294 / 30% 여유 7 · 24h 방문 33 요청 73 신규 2027 (exhausted 960는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 341 (appstore 217 · danawa 7 · googleplay 117)
- 등록 속도(24h 새 타깃): 106
- 요청 예산 사용률(목표 90%↑): 없음
- 구글 플레이: 활성 52 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 0 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-08T21:19Z -->
(node:2678) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-09]
- 수집 연료계: 소비형 appstore 13.7일 · youtube 2.3일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 13.7일(활성 70 + 즉시 예약 507) · 대기 예약 453 · 다음 자격 2026-12-09T13:25Z · 경고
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
- googleplay: 순환형(활성 52) · 대기 예약 41 · 다음 자격 2026-12-14T11:24Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-14T11:08Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:21Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:21Z · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 2 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2.3일(활성 32 + 즉시 예약 132) · 대기 예약 133 · 다음 자격 2026-12-08T23:37Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 453개가 간격 대기 중(다음 자격 2026-12-09T13:25:13.014Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 41개가 간격 대기 중(다음 자격 2026-12-14T11:24:04.860Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-14T11:08:49.413Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 133개가 간격 대기 중(다음 자격 2026-12-08T23:37:18.685Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-08T21:19Z -->
(node:2691) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-09]
- hackernews 405→300 (2026-12-07T01:00Z, yield-realloc): keep — 요청당 신규 3.4 → 4.4
- okky 112→75 (2026-12-07T01:00Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2923건 × 보수 단가) ≈ $2.63 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-09T01:18Z -->
(node:2296) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-09]
- 앱스토어 N/T/여유: 활성 9 / 필요 798 / 30% 여유 66 · 24h 방문 88 요청 190 신규 4719 (exhausted 971는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 877 (appstore 723 · danawa 7 · googleplay 141 · wordpress_org 6)
- 등록 속도(24h 새 타깃): 106
- 요청 예산 사용률(목표 90%↑): appstore 190/200 근접 · devto 47/48 근접 · disquiet 54/46 도달
- 구글 플레이: 활성 52 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-09T01:18Z -->
(node:2311) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-09]
- 수집 연료계: 소비형 appstore 4.5일 · youtube 2.3일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 4.5일(활성 9 + 즉시 예약 507) · 대기 예약 464 · 다음 자격 2026-12-09T13:25Z · 경고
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
- googleplay: 순환형(활성 52) · 대기 예약 41 · 다음 자격 2026-12-14T11:24Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-14T11:08Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 1) · 대기 예약 2 · 다음 자격 2026-12-14T11:21Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:21Z · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 2 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2.3일(활성 28 + 즉시 예약 133) · 대기 예약 136 · 다음 자격 2026-12-10T07:20Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 464개가 간격 대기 중(다음 자격 2026-12-09T13:25:13.014Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 41개가 간격 대기 중(다음 자격 2026-12-14T11:24:04.860Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-14T11:08:49.413Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 2개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 136개가 간격 대기 중(다음 자격 2026-12-10T07:20:47.198Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-09T01:18Z -->
(node:2324) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-09]
- hackernews 405→300 (2026-12-07T01:00Z, yield-realloc): keep — 요청당 신규 3.4 → 4.4
- okky 112→75 (2026-12-07T01:00Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2923건 × 보수 단가) ≈ $2.63 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - disquiet: 사용 54/52, 차단 0, 한 단계 52 → 104

<!-- 2026-12-09T05:40Z -->
(node:2594) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-09]
- 앱스토어 N/T/여유: 활성 9 / 필요 798 / 30% 여유 73 · 24h 방문 96 요청 204 신규 4749 (exhausted 973는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 854 (appstore 716 · danawa 7 · googleplay 131)
- 등록 속도(24h 새 타깃): 128
- 요청 예산 사용률(목표 90%↑): appstore 204/200 도달 · dcinside 40/28 도달 · disquiet 60/46 도달 · github_issues 27/30 근접 · googleplay 56/54 도달
- 구글 플레이: 활성 52 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-09T05:40Z -->
(node:2608) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-09]
- 수집 연료계: 소비형 appstore 4.4일 · youtube 2.6일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 0 · 경고
- appstore: 재고 4.4일(활성 9 + 즉시 예약 495) · 대기 예약 478 · 다음 자격 2026-12-09T13:25Z · 경고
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
- googleplay: 순환형(활성 52) · 대기 예약 41 · 다음 자격 2026-12-14T11:24Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 7 · 다음 자격 2026-12-14T11:08Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-20T09:44Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 0 · 긴급
- make_community: 순환형(활성 2) · 대기 예약 0 · 경고
- mautic_forum: 순환형(활성 2) · 대기 예약 0 · 경고
- n8n_community: 순환형(활성 2) · 대기 예약 0 · 경고
- obsidian_forum: 순환형(활성 0) · 대기 예약 0 · 긴급
- okky: 순환형(활성 1) · 대기 예약 0 · 경고
- retool_community: 순환형(활성 2) · 대기 예약 2 · 다음 자격 2026-12-14T11:21Z · 경고
- ruliweb: 순환형(활성 0) · 대기 예약 0 · 긴급
- shopify_community: 순환형(활성 2) · 대기 예약 0 · 정상
- softr_community: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:21Z · 경고
- suitecrm_community: 순환형(활성 2) · 대기 예약 0 · 경고
- theqoo: 순환형(활성 0) · 대기 예약 0 · 긴급
- tumblbug: 순환형(활성 0) · 대기 예약 0 · 긴급
- velog: 순환형(활성 3) · 대기 예약 0 · 경고
- wordpress_org: 순환형(활성 2) · 대기 예약 2 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2.6일(활성 44 + 즉시 예약 133) · 대기 예약 140 · 다음 자격 2026-12-10T07:20Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - appstore: 예약 478개가 간격 대기 중(다음 자격 2026-12-09T13:25:13.014Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 41개가 간격 대기 중(다음 자격 2026-12-14T11:24:04.860Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 7개가 간격 대기 중(다음 자격 2026-12-14T11:08:49.413Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-20T09:44:52.695Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 2개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 2개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 140개가 간격 대기 중(다음 자격 2026-12-10T07:20:47.198Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 25곳 — 82cook(활성 1), bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 2), kakao_cafe(활성 0), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-09T05:40Z -->
(node:2621) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-09]
- hackernews 405→300 (2026-12-07T01:00Z, yield-realloc): keep — 요청당 신규 3.4 → 4.4
- okky 112→75 (2026-12-07T01:00Z, yield-realloc): unknown — 변경 뒤 요청 0건 < 10 — 확인 불가(공급이 병목이면 효과 0)
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 4385건 × 보수 단가) ≈ $3.95 / 한도 $15 (26%) [추정]
- 상향 가능 소스(제안만):
  - disquiet: 사용 60/52, 차단 0, 한 단계 52 → 104
  - dcinside: 사용 40/40, 차단 0, 한 단계 40 → 80
