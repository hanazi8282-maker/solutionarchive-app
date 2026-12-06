# 한도 대장 일일 갱신 2026-12-05

하루 4회 bottleneck-watch 가 덧붙인다. 읽기 전용 — 제안·판정만, 적용은 사람·역할 세션.


<!-- 2026-12-04T17:54Z -->
(node:2473) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-05]
- 앱스토어 N/T/여유: 활성 36 / 필요 864 / 30% 여유 36 · 24h 방문 73 요청 194 신규 4979 (exhausted 906는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 931 (appstore 792 · danawa 7 · googleplay 132)
- 등록 속도(24h 새 타깃): 84
- 요청 예산 사용률(목표 90%↑): appstore 194/200 근접 · github_issues 30/30 도달 · googleplay 40/44 근접
- 구글 플레이: 활성 54 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-04T17:54Z -->
(node:2488) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-05]
- 수집 연료계: 소비형 appstore 3.3일 · youtube 1.9일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-08T01:10Z · 경고
- appstore: 재고 3.3일(활성 36 + 즉시 예약 405) · 대기 예약 501 · 다음 자격 2026-12-04T19:10Z · 경고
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
- github_issues: 순환형(활성 43) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 1) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 54) · 대기 예약 47 · 다음 자격 2026-12-05T08:18Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 9 · 다음 자격 2026-12-06T08:57Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T09:04Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T13:42Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 1.9일(활성 20 + 즉시 예약 107) · 대기 예약 96 · 다음 자격 2026-12-04T18:07Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2026-12-08T01:10:05.083Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 501개가 간격 대기 중(다음 자격 2026-12-04T19:10:09.026Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 47개가 간격 대기 중(다음 자격 2026-12-05T08:18:57.307Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-06T08:57:54.993Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T09:04:13.406Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T13:42:34.663Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 96개가 간격 대기 중(다음 자격 2026-12-04T18:07:39.322Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 1), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-04T17:54Z -->
(node:2501) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-05]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2884건 × 보수 단가) ≈ $2.60 / 한도 $15 (17%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-04T22:30Z -->
(node:2479) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-05]
- 앱스토어 N/T/여유: 활성 42 / 필요 843 / 30% 여유 30 · 24h 방문 66 요청 200 신규 5799 (exhausted 900는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 908 (appstore 771 · danawa 7 · googleplay 130)
- 등록 속도(24h 새 타깃): 0
- 요청 예산 사용률(목표 90%↑): appstore 200/200 도달
- 구글 플레이: 활성 54 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-04T22:30Z -->
(node:2492) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-05]
- 수집 연료계: 소비형 appstore 3.3일 · youtube 2일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-08T01:10Z · 경고
- appstore: 재고 3.3일(활성 42 + 즉시 예약 394) · 대기 예약 506 · 다음 자격 2026-12-05T07:41Z · 경고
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
- github_issues: 순환형(활성 43) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 1) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 54) · 대기 예약 47 · 다음 자격 2026-12-05T08:18Z · 경고
- hackernews: 순환형(활성 14) · 대기 예약 9 · 다음 자격 2026-12-06T08:57Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T09:04Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T13:42Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2일(활성 20 + 즉시 예약 116) · 대기 예약 87 · 다음 자격 2026-12-04T23:28Z · 경고
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2026-12-08T01:10:05.083Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 506개가 간격 대기 중(다음 자격 2026-12-05T07:41:42.728Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 47개가 간격 대기 중(다음 자격 2026-12-05T08:18:57.307Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-06T08:57:54.993Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T09:04:13.406Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T13:42:34.663Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 87개가 간격 대기 중(다음 자격 2026-12-04T23:28:43.519Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 1), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-04T22:30Z -->
(node:2506) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-05]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 1478건 × 보수 단가) ≈ $1.33 / 한도 $15 (9%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-05T02:53Z -->
(node:2501) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-05]
- 앱스토어 N/T/여유: 활성 31 / 필요 823 / 30% 여유 51 · 24h 방문 65 요청 179 신규 5465 (exhausted 919는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 899 (appstore 741 · danawa 7 · googleplay 151)
- 등록 속도(24h 새 타깃): 35
- 요청 예산 사용률(목표 90%↑): github_issues 30/30 도달 · googleplay 55/52 도달
- 구글 플레이: 활성 54 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-05T02:53Z -->
(node:2514) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-05]
- 수집 연료계: 소비형 appstore 3.4일 · youtube 2일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-08T01:10Z · 경고
- appstore: 재고 3.4일(활성 31 + 즉시 예약 388) · 대기 예약 531 · 다음 자격 2026-12-05T07:41Z · 경고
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
- github_issues: 순환형(활성 43) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 1) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 54) · 대기 예약 47 · 다음 자격 2026-12-05T08:18Z · 경고
- hackernews: 순환형(활성 15) · 대기 예약 9 · 다음 자격 2026-12-06T08:57Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T09:04Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T13:42Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2일(활성 42 + 즉시 예약 120) · 대기 예약 87 · 다음 자격 2026-12-05T07:57Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2026-12-08T01:10:05.083Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 531개가 간격 대기 중(다음 자격 2026-12-05T07:41:42.728Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 47개가 간격 대기 중(다음 자격 2026-12-05T08:18:57.307Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-06T08:57:54.993Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T09:04:13.406Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T13:42:34.663Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 87개가 간격 대기 중(다음 자격 2026-12-05T07:57:25.225Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 1), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-05T02:53Z -->
(node:2529) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-05]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2974건 × 보수 단가) ≈ $2.68 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음

<!-- 2026-12-05T11:47Z -->
(node:2456) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[병목 2026-12-05]
- 앱스토어 N/T/여유: 활성 7 / 필요 818 / 30% 여유 72 · 24h 방문 85 요청 200 신규 5520 (exhausted 943는 재방문 시계 대기 — 활성 0은 정상 휴지 상태)
- 30% 게이트·동결선 밖 결손(설계 수요 N−gap 중 여유 초과분; 실제 거절 건수는 로그가 없다): 911 (appstore 739 · danawa 7 · googleplay 162 · wordpress_org 3)
- 등록 속도(24h 새 타깃): 35
- 요청 예산 사용률(목표 90%↑): appstore 200/200 도달 · googleplay 58/52 도달
- 구글 플레이: 활성 54 / 동결선 80 · 확대 보류
- 차단·쿼터 신호(24h): 차단 1 · 쿼터 0
- 판정 대기 며칠치(L-42): 확인 불가 — 이 스크립트 범위 밖(판정 표 별도)

<!-- 2026-12-05T11:47Z -->
(node:2471) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/review/target-supply.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[재고 게이지 2026-12-05]
- 수집 연료계: 소비형 appstore 3.5일 · youtube 2.1일 (14일 미만 2/2개) · 순환형 이상 33곳(82cook, bobaedream, brunch, bubble_forum, clien 외) · SLO 0개를 3일 연속
- 82cook: 순환형(활성 1) · 대기 예약 1 · 다음 자격 2026-12-08T01:10Z · 경고
- appstore: 재고 3.5일(활성 7 + 즉시 예약 424) · 대기 예약 519 · 다음 자격 2026-12-06T05:05Z · 경고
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
- github_issues: 순환형(활성 43) · 대기 예약 0 · 정상
- glide_community: 순환형(활성 1) · 대기 예약 0 · 경고
- googleplay: 순환형(활성 54) · 대기 예약 47 · 다음 자격 2026-12-06T06:58Z · 경고
- hackernews: 순환형(활성 15) · 대기 예약 9 · 다음 자격 2026-12-06T08:57Z · 경고
- invoiceninja_forum: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T09:04Z · 긴급
- itunes_search: 순환형(활성 0) · 대기 예약 0 · 긴급
- kakao_blog: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-17T19:14Z · 긴급
- kakao_cafe: 순환형(활성 0) · 대기 예약 1 · 다음 자격 2026-12-06T13:42Z · 긴급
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
- wordpress_org: 순환형(활성 2) · 대기 예약 1 · 다음 자격 2026-12-14T11:25Z · 경고
- youtube: 재고 2.1일(활성 35 + 즉시 예약 136) · 대기 예약 78 · 다음 자격 2026-12-05T13:50Z · 정상
- yozm: 순환형(활성 0) · 대기 예약 0 · 긴급
- 보충 제안(적용 안 함): 
  - 82cook: 예약 1개가 간격 대기 중(다음 자격 2026-12-08T01:10:05.083Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - appstore: 예약 519개가 간격 대기 중(다음 자격 2026-12-06T05:05:26.855Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - googleplay: 예약 47개가 간격 대기 중(다음 자격 2026-12-06T06:58:34.876Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - hackernews: 예약 9개가 간격 대기 중(다음 자격 2026-12-06T08:57:54.993Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - invoiceninja_forum: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T09:04:13.406Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_blog: 예약 1개가 간격 대기 중(다음 자격 2026-12-17T19:14:35.478Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - kakao_cafe: 예약 1개가 간격 대기 중(다음 자격 2026-12-06T13:42:34.663Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - retool_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:30.972Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - softr_community: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:21:36.818Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - wordpress_org: 예약 1개가 간격 대기 중(다음 자격 2026-12-14T11:25:47.319Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - youtube: 예약 78개가 간격 대기 중(다음 자격 2026-12-05T13:50:46.184Z) → 한 단계: TARGET_REVIVE_PER_SOURCE +2 또는 CE_EXP_MAX 지수 −1, 한도 대장 기록·24h 재평가
  - 새 타깃 필요 23곳 — bobaedream(활성 1), brunch(활성 0), bubble_forum(활성 2), clien(활성 7), damoang(활성 0), dcinside(활성 1), devto(활성 1), disquiet(활성 1), fmkorea(활성 0), frappe_forum(활성 2), ghost_forum(활성 2), glide_community(활성 1), make_community(활성 2), mautic_forum(활성 2), n8n_community(활성 2), obsidian_forum(활성 0), okky(활성 1), ruliweb(활성 0), suitecrm_community(활성 2), theqoo(활성 0), tumblbug(활성 0), velog(활성 3), yozm(활성 0): 창문 발굴 대상이 아니다. 새 게시판·타깃 등재(발굴 ⑤·마이그)가 필요, 사람·역할 세션 몫

<!-- 2026-12-05T11:47Z -->
(node:2485) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///home/runner/work/solutionarchive-app/solutionarchive-app/lib/analysis/budget.ts is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to /home/runner/work/solutionarchive-app/solutionarchive-app/package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
[한도 재평가 2026-12-05]
- 최근 72h 한도 변경 없음
- LLM 일일 사용(과금 경로 = 2차 판정 Gemini 2974건 × 보수 단가) ≈ $2.68 / 한도 $15 (18%) [추정]
- 상향 가능 소스(제안만):
  - 없음
