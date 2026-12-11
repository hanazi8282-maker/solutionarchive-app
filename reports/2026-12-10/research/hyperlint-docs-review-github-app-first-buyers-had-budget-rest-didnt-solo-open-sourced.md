# Hyperlint 조사 노트 (2026-12-10, 실패 사례 할당분)

- 대상: Hyperlint — 1인 개발자(Bill Chambers)의 GitHub 앱형 문서 검수 SaaS, 2025-09-20 폐업 글.
- 대상 선정: 큐가 "미정"이라 WebSearch 로 직접 골랐다. 기존 slug 목록과 겹치지 않음을 확인(juttu·spivey·nexook·cydoc·gummysearch·monitorintent 등은 이미 있어 제외).
- 결과: outcome_direction=negative 4건, mixed 1건. 교훈을 억지로 positive 로 돌리지 않았다.

## 찾은 것
- 1인칭 출처(양성): 창업자 폐업 글 billchambers.me (2025-09-20), V2 소개 글 hyperlint.com/blog (2024-09-17), 창업자 프로젝트 페이지.
- 수치: ARR "1만 달러를 꽤 빨리 넘겼다"(하한, 자기보고), 설치 약 200건·감시 저장소 1만 개 이상(자기보고). 초안에서는 ARR 하나만 metric 으로 썼다.
- 사고의 흐름: 첫 고객이 힘 있는 사람이었다 → 그걸 얼리어답터로 오해 → 다음 후보는 예산 없음 / 설치에 IT·보안 승인 / 도구 문화 없음 / 범용 AI·MCP 대체 → 대상 변경·오픈소스 전환 검토 후 접음.
- 독자 어휘: reader_problem=NO_CHANNEL (config/reader-problems.json). MAKE_BUT_NO_MONEY 도 가능했으나 "첫 고객은 얻었는데 다음 구매자를 못 찾음"이 통로 문제에 더 가깝다고 판단.

## 못 찾은 것 (확인 불가)
- 가격: 폐업 글에 없음. LOW 는 날짜 불명 옛 요금표(월 $19·$59, 프리뷰 배포 URL)에서 읽음. 현재 hyperlint.com/pricing 은 금액 없이 무료·체험·커스텀만 표시. 낮은 확신.
- ARR 현재값, 유료 고객 수, 설치→유료 전환율: 없음.
- 오픈소스 CLI 실제 공개 여부: 글은 계획 문장("할 것이다"). 프로젝트 페이지는 "정리·오픈소스화 진행 중". GitHub 마켓플레이스 URL 은 404(상장 내림은 추정이지 확인 아님).
- 공동창업자 실험(2024)·"전문 문서 작성자가 처음 받은 DM"·"볼륨을 낮추니 덜 말한다고 불평" 같은 세부는 검색 요약에만 보여 원문에서 직접 확인하지 못해 초안에 쓰지 않았다.
- WebFetch 가 반환한 것은 모델 요약이다. 원문 문장 인용은 두 번 교차 호출해 일치한 것만 썼지만 원문 대조는 아니다.
- VOC: ops/state/voc-inputs 해당 프로젝트 없음 확인하지 않음(프롬프트에 VOC 안내 없음) → voc_inputs 비움. VOC 해당 없음.
- 어휘 밖: 6축·lever 는 모두 어휘 안에서 골랐다. 맞는 값이 애매했던 곳: 무브 3(범용 AI 대체)의 bottleneck 은 "대체재 압력"이라 어휘에 정확한 값이 없어 case 전체 bottleneck=DISTRIBUTION 으로 두었다.

## 이식성 참고
- 사람 반려 사유 최신본(2026-12-09 기준 14일)은 0건. 참고할 반려 이력 없음.
- 대형 사례가 아니라 1인 사례이므로 transfer_note 는 전부 "내 고객·내 제품 기준 하루 안 행동"으로 썼다. 무브 4(내보내기)는 전제(기존 고객 1명 이상)가 있어 preconditions 에 명시.

## 자가검증 (principles §0)
- 더 효과적인 방법? 이미 있는 slug 와의 중복을 피해 "다음 구매자가 첫 구매자와 달랐다"는 값이 남는 사례로 골랐다.
- 개선: 처음 쓴 무브 3·4 가 페인 낱말 규칙(config/pain-terms.json)에 걸려 error → "가격을 받는 제품 입장에서"(무브 3)와 "사실상 내보내기"(무브 4)를 claim 에 넣어 해결. 출처에 없는 주장("무료에 가까운 MCP")은 넣었다가 다시 뺐다.
- validate: error 0건, exit 0 (VALIDATE_OK 확인). 경고는 등급 D·C 와 published_at 없음 2건(요금표·프로젝트 페이지).
