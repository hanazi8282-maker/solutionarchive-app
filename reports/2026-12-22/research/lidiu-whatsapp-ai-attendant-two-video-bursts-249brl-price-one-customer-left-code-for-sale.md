# 조사 노트 — Lidiu (브라질 1인 WhatsApp AI 응대 봇 SaaS) — 2026-12-22

큐: failure_quota (실패 사례). 대상 "미정" → WebSearch 로 선정. outcome_direction=negative 유지.

## 결론
- 독자 문제: NO_CHANNEL. 무브 2개(CHANNEL, PRICING), 둘 다 negative. 이식성 판정은 하지 않음.
- validate: 아래 마지막 줄 참조(error 0건).

## 찾은 것
- 제품: 소상공인용 WhatsApp AI 응대 봇(문의 응대·일정 예약·사람 상담원 인계), Meta 공식 WhatsApp Business API 사용. 월 R$249.
- 퍼널(누적): 방문 6,851 → 가입 333 → 카드 등록 체험 38 → 유료 5.
- 유입: YouTube 영상 2개 + LinkedIn 글 1개. 3월 영상 약 2.4만 조회·가입 183·신규 고객 2. 4월 두 번째 영상 뒤 MRR 최고 R$2,241.
- 창업자 진단(전사본): 영상·글이 성장을 못 이었고, 무명 브랜드에 R$249 는 장벽, 초점이 다른 프로젝트로 이동, 기술 실패 아님. 코드·운영 판매 중.
- 출처: CrazyStack(https://www.crazystack.com.br/2025/meu-micro-saas-deu-ruim, 2025-08-06 전사, WebFetch 열람), Skala Blog(검색 요약만).

## 못 찾은 것 / 확인 불가
- **1인칭 원본 확인 불가.** 창업자 YouTube 영상(전사본 속 링크)은 WebFetch 로 열리지 않았다(푸터만 반환). 1인칭은 제3자 전사본 경유뿐이다. "사고의 흐름" 은 전사본 요약 수준이고 원문 전체를 보지 못했다.
- **Skala Blog 본문 열람 불가**(WebFetch 403 — 우회하지 않음). 퍼널 수치·"방문→가입이 약한 고리" 해석·제품명 "Lidiu" 는 검색 결과 요약에서만 확인. published_at 도 확인 불가.
- **제품명 불확실.** "Lidiu" 는 Skala 요약에만 나오고 CrazyStack 전사본에는 이름이 없다. 같은 작가의 이전 제품 LeadYuu(WhatsApp 챗봇 생성기, TabNews)와 같은 제품인지 확인하지 못했다.
- **수치 불일치.** 최고 MRR R$2,241 = R$249 × 9 인데 생애 유료 5명이라는 퍼널과 맞지 않는다. 첫 고객이 맞춤 제작 건(프리랜서 시작)이라 가격이 달랐을 가능성은 추정일 뿐 출처 없음. 초안 summary 에 불일치로 명시. 또 전사본의 "89% 가 체험에서 이탈" 은 38→5(약 87%)와 안 맞아 쓰지 않았다.
- **연도 불확실.** 전사본 날짜 표기("2026년 11월 출시" 등)는 전사 날짜(2025-08-06)와 충돌하는 오류다. 2025년으로 읽고 observed_period 를 2025-02-01~2025-08-06 으로 적었다(시작일은 '2월' 만 알고 일자는 임의).
- 가입 감소(11건→1건, 마케팅 0 때문) 서술은 검색 요약에만 있고 본문에서 확인 못 해 초안에 넣지 않음.
- 현재 서비스 가동 여부 확인 안 함 → outcome_status=unknown. 정리 시점 유료 고객 1명(R$249)은 검색 요약 기준.
- 체험 후 이탈 33명에게 이유를 물었는지: 출처에 없음.
- VOC: ops/state/voc-inputs 가 없어 "VOC 해당 없음".

## 독립 원 관측
전부 같은 창업자 영상에서 나온 것이라 observation_key 를 하나로 묶음(lidiu-founder-video-transcript-2025-08). 그래서 사실확인 C(교차 확인 없음)로 나오고 부정 사례라 발행 불가·사내 참고용이다. 정상.

## 어휘
reader_problem NO_CHANNEL 로 충분히 맞음. price_band LOW 는 R$249/월을 소상공인 B2B 소액 구독으로 본 우리 판단(환율 근거 없음).

## 절차 점검(원칙 §0)
- 검토: 첫 후보 Voiczy(Substack 403, 검색 요약뿐)는 열람 불가라 버리고 Lidiu 선택. Frobocode(코스 플랫폼, SaaS 아님)·Operator Book(익명 3인칭) 제외.
- 개선: 가격 진단을 사실처럼 쓰지 않고 '창업자 자기진단 vs 대안 해석'으로 병기, transfer_note 를 정답 제시가 아닌 확인 행동으로 바꿈.
