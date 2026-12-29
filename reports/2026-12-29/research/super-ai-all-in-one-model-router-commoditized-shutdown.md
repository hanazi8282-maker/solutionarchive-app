# 조사 노트 — Super AI (올인원 AI 라우터 앱, 2024-03 ~ 2025-03 철수)

큐: failure_quota · SaaS 1인/소규모 · outcome_direction=negative 유지.

## 찾은 것
- 대상: 창업자 Aryan Agarwal 의 Super AI. 질문 하나를 GPT/Claude/Gemini/오픈소스 모델로 자동 배분. 2024-03 출시, 2025-03 철수(약 12개월).
- 1인칭 출처 1건: https://gravity.fast/blog/super-ai-postmortem/ (당사자 글, 자기보고). 흐름: 2024-10 외부 과정에서 라우팅 가설에 균열 → 2025-02 기능 회의에서 "사용자가 라우터보다 더 잘 안다" → 2025-03 철수. 회고: 2024-11 에 멈췄어야 했다.
- 추론: 모델 품질 수렴(글 인용 Arena 격차 11.9%→5.4%) → 배분 가치 소멸. "돌아간다"와 "구조적으로 사업이 된다"는 별개.

## 못 찾은 것 (확인 불가)
- 사용자 수·매출·가격·팀 규모·현금 사용액 — 글에 없음.
- 글 게시일 — 도구 요약에서 얻지 못함(published_at null).
- Arena 격차 수치의 원 출처 — 글 인용만 확인, 직접 대조 못 함.
- 스니펫은 WebFetch 요약기를 거친 문장이라 원문 일치를 보장하지 못한다. 적립 전에 원문 대조 필요.

## 시도했으나 막힌 것
- polder.substack(Voiczy), indiehackers, medium, batko.substack 은 403 — 우회하지 않았다.
- Pinkary(Nuno Maduro)는 두 제품 통합이 이유라 실패 사례로 약하고 수치 없음 → 제외.
- SimpleDirect·UIPrompt·SaaS Pegasus·Juttu·Vibe AI·Cydoc·Content Goblin·GrowRecruit·Kozmos 는 이미 적립돼 있어 제외.

## 메모
- reader_problem: MAKE_BUT_NO_MONEY (맞는 코드 중 가장 가까움; "외부 부품이 좋아지면 내 가치가 줄어드는 구조"는 어휘에 없음).
- 같은 글쓴이의 Vibe AI 케이스와 출처 도메인이 같다. 독립 출처 아님. 이식성은 사람이 판정.
- VOC 해당 없음. 억지 교훈 없음 — 무브 2개 모두 negative.
- 등급: 무브0 A(사실확인 C), 무브1 C(사실확인 D). 근거 약함이 정상.
- validate 결과: error 0 (price_band·published_at 경고 남음).
