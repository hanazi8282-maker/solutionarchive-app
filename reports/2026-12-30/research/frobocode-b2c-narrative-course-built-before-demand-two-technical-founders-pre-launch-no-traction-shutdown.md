# Frobocode — 조사 노트 (2026-12-30, 실패 사례 할당분)

## 결론
- validate: error 0 (exit 0). 무브 2건, 둘 다 `outcome_direction=negative`, 사실확인 등급 D(수치 없음), 근거 3건(관측 2종).
- **적합도 약점을 먼저 적는다:** 이 케이스는 구독형 SaaS 가 아니라 소비자 대상 웹개발 강의 상품이다. SaaS 사례를 더 찾으려 했으나 아래 이유로 1인칭 원문을 열 수 없었다. 오케스트레이터가 큐 의도(SaaS)에 맞지 않다고 보면 적립하지 말 것.

## 독자 축
- reader_problem: NO_FIRST_CUSTOMER (어휘 안에서 가장 가까움. 정확히는 "만들기 전에 수요를 못 본 사람").
- move0 transfer_note: 맨 앞 조각만 모르는 사람 5명에게 보여 주고 다음 조각 요청 수를 센다.
- move1 transfer_note: 누가·얼마를·몇 번 내는지 한 줄로 적고, 안 써지면 비슷한 상품 가격표 3곳을 옮겨 적는다.
- 병목: DISTRIBUTION.

## 사고의 흐름 (1인칭: 창업자 Fabian Dietrich 블로그, 2023-02-01)
- 첫 창업 실패 뒤 "이번엔 다르다"고 믿고 같은 소비자 대상(B2C)을 다시 택함.
- 기술 성향이 같은 공동창업자를 택해 개발은 빨랐지만 마케팅·사용자 조사를 맡을 사람이 없었음.
- 이야기형 고품질 강의를 목표로 해 만드는 시간이 길어졌고, 수요 확인은 그 뒤로 밀림 → 닭과 달걀.
- 첫 번째 사후 글에 쓴 교훈을 이번에 적용하지 않았다고 스스로 인정.

## 못 찾은 것 / 한계 (확인 불가)
- 매출·방문자·가입자 수: 글에 없음 → 수치 무브 없음.
- 사건별 날짜(YC 지원·퇴사·사전 출시·폐업): 글에 게시일(2023-02-01)만 있음.
- 원문 직접 열람: WebFetch 가 반환한 **요약**을 읽었다. `coming up with a viable business model should never be an afterthought` 는 그 요약이 인용한 문장이며 원문 대조는 하지 못했다. 그래서 move0 스니펫은 인용이 아니라 요약 서술로 표시했다.
- 현재 상태: 폐업이라고 글이 말함. 지금 사이트 상태는 확인하지 않음(outcome_status=shutdown 은 글 기준).
- VOC: `ops/state/voc-inputs/index.md` 는 프롬프트가 가리키지 않아 열지 않음. VOC 해당 없음.
- price_band: 가격이 글에 없어 비움.
- 어휘: business_model 에 "온라인 강의/정보상품" 코드가 없어 OTHER 로 둠.
- 이식성(transferability)은 쓰지 않음(사람 판정).

## 이번 탐색에서 막힌 길 (참고)
- IndieHackers·Substack(polder, chalsarboleya, failingforward)·Reddit 은 WebFetch 가 403/차단 → 1인칭 원문 확인 불가. 우회(UA 위장 등)는 하지 않았다.
- 이미 적립된 slug 와 겹치는 것: Content Goblin, SimpleDirect, Cadence, Juttu, Lutains, Kuron, Lidiu, Cydoc, Quesma, Tract, Basis, Reflr, College Conductor, GrowRecruit.
- 후보로 남은 것(원문 확인 못 함): "$837 MRR → $0"(Teamcamp, 프로젝트 관리 SaaS, 친구가 낸 구독이 지인 호의였다는 요지, IH 요약만 봄), Voiczy(polder, 검색에서 확인 불가). 다음 라운드에 다른 경로로 원문을 열 수 있으면 더 적합하다.
