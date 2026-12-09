# Friday.app — 조사 노트 (실패 사례 할당, failure_quota)

- 대상 선정: 큐가 "미정"이라 WebSearch 로 직접 골랐다. 적립 목록에 없고, 창업자 1인칭 원문이 열리는 SaaS 폐업 사례.
- 결론: 무브 3건, 전부 negative/mixed. 성공 교훈으로 돌리지 않았다. validate exit 0 (error 0, 경고 3 — 부정 사례 등급 C/D).

## 후보에서 뺀 것 (사유)
- Voiczy(polder.substack.com)·Justin Butlion "autopsy"·IH "$837 MRR→0"·Medium "$50K MRR died"·andresmax(wikit)·kp.substack — 전부 HTTP 403, 원문 못 열었다(확인 불가). 검색 스니펫만으로 1인칭 출처를 열었다고 하지 않는다. (Voiczy·Butlion 은 11-17 노트에서도 같은 사유로 뺐다.)
- Elliot Bonneville(2020, 3주 만에 접음) — 원문 URL 404, HN 스레드만 열림. 출시도 안 한 3주 실험이라 "실패 사업"으로 보기 약함.
- Ship2Post(dev.to) — 열렸으나 수치가 0이고 사용자 수도 없음. 독자가 가져갈 행동이 약함.
- Meysam Azad(FindForce) — 열렸으나 수치·결정 근거가 얇음.
- Lemon Squeezy·Relay·Zeabur 등 2026 철수 — Stripe/Google 산하 또는 펀딩 팀이라 독자가 옮길 부분이 약함.

## 독자 축
- reader_problem: MAKE_BUT_NO_MONEY (어휘에 딱 맞는 게 없어 기본값. 실제 결은 "무료 사용자는 느는데 돈 낼 사람이 누군지 모르는" 상태 — 어휘 밖일 수 있음, 맞는 코드 없음).
- 무브별 transfer_note: (1) 기능 목록을 쓰고 "이것 하나면 돈 낼 기능"을 한 줄로 채움 / (2) 무료 사용자를 회사 도메인별로 묶고 결제 승인자에게 메일 1통 / (3) "N월 N일까지 이 숫자 안 나오면 접는다"를 달력에 적기.
- bottleneck: CONVERSION 으로 적었지만 근거가 약하다 — 유료 전환율 자체가 비공개. 창업자가 지목한 것은 "구매자·지불 의사·예산 불명"이라 실제로는 CONVERSION/DISTRIBUTION 경계.

## 사고의 흐름 (당사자 1인칭, 확인함)
- 폐업 글 https://friday.app/p/shutting-down (Luke Thomas, HN 등록 2022-04-06). 관찰: 최근 12개월 사용자 10만 명 증가. 그런데 "Who is the buyer? What is the willingness to pay? Where do we find budget? Is Friday a replacement to an existing tool like a wiki, or a brand-new one?" 에 답이 없음. 추론: 이 답 없이는 추가 투자를 이어갈 명확성이 없다 → 닫는다.
- HN 답글(Algolia items API 로 원문 확인): "In retrospect, we built too much product." / "Heck no"(수익 없음) / "We still had ~6 months of runway so I could have spent more time 'pivoting' around."
- 독립 출처 수: 폐업 글과 HN 답글은 같은 창업자라 원 관측 2개(관측 키 분리)지만 둘 다 자기보고. 그래서 사실확인 등급이 C 로 나온다.

## 못 찾은 것 (확인 불가)
- 유료 사용자 수·MRR·유료 전환율 — 창업자 비공개. 무브 2(가격 구조)가 등급 D 인 이유.
- 폐업 글의 정확한 본문 문장 일부(60일 데이터 이용·연간 구독 비례 환불)는 페치 요약 기준이다. 원문 그대로 대조는 못 해서 claim 에 "요약 기준"이라 표시했고 snippet 으로는 쓰지 않았다.
- 폐업 글 페이지의 "Last updated June 8, 2022" 는 게시일이 아니라 수정일이다. published_at 은 HN 등록일 2022-04-06 을 썼다.
- 시드 기사(TechCrunch 2020-11-23, Yahoo 재게재 URL 로 열람)의 기능 4개·$6/좌석 가격은 페치 요약 기준. 원문 문장 인용 아님 → snippet 에 "(기사 요약)" 이라 적었다.
- 한 검색 요약에서 나온 "집중할 큰 고통 하나" 류 발언, "투자자를 속이는 것이 되기 때문" 류 발언은 원문 대조를 못 해 claim 에서 뺐다.
- 전업 전환 시점(2019-09)은 폐업 글의 "fall 2019" 와 검색 요약(2019년 9월 전업)에 근거. period_start 는 그 근사치.
- 지금 코드베이스·서비스 상태: friday.app 은 닫혔고 PitchBook 은 "Out of Business". outcome_status=shutdown.
- VOC 해당 없음 (ops/state/voc-inputs 를 쓰지 않음, voc_inputs 비움).
- 이식성은 판정하지 않았다(transferability 필드 없음).

## 진행 판단 절차 (원칙 §0) 기록
- 기획: 폐업 글 + 창업자 답글 + 시드 기사로 "suite 먼저, 구매자 질문은 나중" 구조를 3무브로 분해.
- 자가검증: 1인칭 원문이 열리는 실패 사례로 이 후보가 가장 근거가 두껍다. 대안(IH·Medium 류)은 전부 403.
- 개선: 검증 안 된 인용 2건을 claim 에서 삭제, "요약 기준" 표기 추가, validate 가 막은 pain-term 누락을 연동·무료·전환 어휘로 해결(근거 없는 단어 끼워넣기가 아니라 사실 그대로: Slack/GitHub 연동, 무료 개인 티어).
