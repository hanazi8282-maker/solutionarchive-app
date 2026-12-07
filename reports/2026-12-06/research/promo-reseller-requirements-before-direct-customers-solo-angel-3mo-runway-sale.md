# 조사 노트 — Promo (Kenny Grant, 2018 폐업) — 실패 사례 할당분

- 대상 선택: 큐가 "미정"이라 직접 골랐다. 적립된 slug 와 겹치지 않고, 1인 창업가가 직접 쓴 1인칭 폐업 글이 열리는 건을 골랐다.
- 결과 방향: `outcome_direction=negative` 3무브, `outcome_status=shutdown`. 교훈을 positive 로 돌리지 않았다.

## 독자 축
- reader_problem: `NO_FIRST_CUSTOMER` (만들어 놨는데 직접 돈 내는 고객이 없었다). 어휘에 맞는 코드가 있어 끼워 맞추지 않았다.
- 병목: DISTRIBUTION (재판매업체에 판매를 맡기고 직접 고객 흐름을 소홀히 함).
- 무브별 transfer_note 는 전부 "내일 하루 안에 끝나는 메모·연락 1건"이다. 자본·인력 필요 없음을 preconditions 에 적었다.

## 사고의 흐름 (3.5) — 당사자 1인칭 출처
- 출처: 창업자 본인 블로그 kenny.is 의 폐업 글(2018-04-10 표기). 1인칭 직접 열람 성공.
- 흐름: 엔젤 $100k → 직접 고객 없이 반쯤 만든 MVP → IYP 업체(영업 20명, 연 구독, 공동 브랜드) 재판매 시범 계약 → 개발 6주째 재판매업체 요구 변경(안드로이드, 계정 관리 화면) → 가족 자금·프리랜서로 맞추느라 직접 가입 흐름 소홀 → 재판매업체 포기·안드로이드 중단·아이폰 직접 고객으로 회귀 → 매출·트랙션·PMF 없음, 런웨이 소진 → 30일 매각 절차.

## 찾은 것 (글자 단위로 확인한 문장)
- "I raised 100k from angels, built an MVP product that was reseller focused, unstable, feature bloated, no direct customers, and with a limited runway."
- "For years, I ran Promo with no more than 3 months of runway."
- 재판매 시범 문장(영업 20명·연 구독·공동 브랜드), "Six weeks into the build process, reseller requirements changed and our iOS app was behind schedule."

## 못 찾은 것 / 확인 불가
- 숫자 근거: 매출·가입자·재판매 계약 금액·판매 건수·외주 매출·월 소진액 — 글에 없다고 읽혔다. 그래서 수치 필드는 전부 null, 등급 D 가 정상이다.
- 독립 2차 출처: 없음. Medium 같은 글(@allbombs)은 403 으로 열지 못했고 같은 관측이라 observation_key 도 하나다. 세 근거 모두 한 글이다.
- 게시일 불일치: kenny.is 는 2018-04-10, 검색 요약은 Medium 쪽 2018-03-09. 어느 쪽이 맞는지 확인 불가 — kenny.is 값을 썼다.
- 재판매 파트너의 회사 이름 — 글에 없다. 검색으로도 이름을 찾지 못해 적지 않았다.
- 매각 결과, 앱·도메인이 지금 살아 있는지 — 확인하지 못했다(outcome_status 는 글 시점 기준 shutdown).
- 교훈 항목 중 "안드로이드·계정 관리 화면 요구", 재판매 포기 과정, 교훈 13번(SMB 가 막연함), 외주 병행은 페치 도구 요약 경유라 원문 글자 대조를 못 했다 — supports_claim 에 적었다.
- price_band: 가격이 글에 없어 비워 둔다(validate 경고).
- VOC: `ops/state/voc-inputs/` 가 없다 — VOC 해당 없음.
- 같은 창업자의 후속 글 "Shutting Down Unfurls"(2020-04-25, Slack 링크 미리보기 앱, 278팀 설치·사용 낮음)는 다른 제품이라 이 케이스에 섞지 않았다.

## 주의
- 이 글은 한 사람의 자기 진단이다. "재판매업체 때문에 실패했다"가 입증된 인과가 아니다 — 본인도 자금·집중·마케팅 부족 등 15개 교훈을 병렬로 적었다. 무브 1은 그중 가장 구체적인 서술을 옮긴 것뿐이다.
- 이식성(HIGH/MEDIUM/LOW)은 쓰지 않았다(사람이 고른다).

## 자가검증 (원칙 0)
- 개선 반영: 제목에 들어갈 뻔한 인과 단정을 claim 에서 "본인 서술"로 낮췄고, 글자 대조 못 한 항목마다 supports_claim 에 표시했다. 어중간한 상태 문장은 요약 도구 경유임을 claim 에 적었다.
