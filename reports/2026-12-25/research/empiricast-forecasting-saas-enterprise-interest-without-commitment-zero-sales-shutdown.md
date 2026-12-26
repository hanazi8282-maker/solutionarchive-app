# Empiricast — 조사 노트 (2026-12-25, 실패 사례 할당분)

## 결론 (3줄)
- 대상: Empiricast (노르웨이 공동창업자 2명, 자체 조달 B2B 예측 SaaS, 2018-가을~2020-04 폐업, 계약 0건).
- 무브 3건, 전부 `outcome_direction=negative`. validate exit 0 (error 0 · 경고 6).
- 1인칭 출처 확인됨: 창업자 Yngve Hoiseth 의 포스트모템 원문. 단 사실확인 등급은 자기보고 1차뿐이라 무브 1 이 C, 무브 0·2 는 D — 발행 불가, 사내 참고용.

## 대상을 고른 과정
- 큐가 "미정"이라 WebSearch 로 직접 정했다. 적립 목록(juttu·nexook·tract·cydoc·content-goblin·gummysearch·simpledirect 등)과 겹치지 않는 1인칭 포스트모템을 찾았다.
- 탈락: Voiczy(Substack 403 으로 원문 못 읽음, 검색 요약끼리 서로 모순 — 확인 불가), IH "$837 MRR→$0"(403), Cadence(operatorbook, 익명 처리라 검증 불가), Shield Analytics(창업자가 원인을 한 문장만 공개), Garnix(Shopify 합류 — 실패 아님), Mem(VC 대형, 사유 미공개), Meta Blocks(원문에 제품·수치 없음).
- 경고: Empiricast 는 Tract(긍정 피드백·결제 약속 없음)와 비슷한 줄기라서, 무브를 Tract 와 겹치지 않는 지점(결정 모델링 누락 · 개인 동기 · 대기업 영업 6개월 · v2 핵심 행동 실패)으로 잡았다.

## 사고의 흐름 (1인칭, 원문 yngve.hoiseth.net/empiricast-post-mortem/, 2020-04-16)
- 관찰: 초기 대화에서 "about a handful were very positive" 이나 결제 약속 없음 → 추론: 신기한 개념이라 프로토타입을 보여 주면 달라질 것 → 결정: v1(Python/React)을 먼저 만듦. 회고: 더 밀어붙여 분명한 예스/노를 받았어야 했다.
- 관찰: 2019-02부터 약 6개월, 여러 업종에 영업해도 계약 0 → 결정: 사용성을 고친 공개형 v2 + 컨설팅으로 수입 분산.
- 관찰: v2 는 방문자가 머물렀지만 이용자가 예측·댓글을 직접 올리지 않음 → 결정: 시계열 예측 도구로 재포지셔닝, 노르웨이 금융권과 대화 → "results weren't encouraging" → 2020-04 중단.
- 창업자의 진단: painkiller vs vitamin / 개인 동기 부족 / 결정을 모델링하지 않음 / 영업을 맡을 보완 팀 부재.

## 독자 축
- reader_problem: `NO_FIRST_CUSTOMER` (맞는 어휘 있음). 병목: `CONVERSION`.
- 각 무브의 transfer_note 는 하루 안에 끝나는 크기(전화 1통 / 가격 한 줄 메일 / 핵심 행동 한 번 세기)로 줄였다.

## 못 찾은 것 (확인 불가)
- 매출·가격·요금제: 원문에 없음 → `price_band` 를 비웠다(추측으로 ENTERPRISE 를 적지 않음). 경고 1건이 남는다.
- 초기 대화 건수, v2 방문자·가입자 수: 원문에 숫자 없음 → 수치 없는 무브(등급 D) 2건.
- 현재 서비스 상태: 원문상 2020-04 이후 비활성이라 `outcome_status=shutdown` 으로 적었다. 도메인·서비스가 지금 살아 있는지는 직접 확인하지 못했다(원문 서술만 근거).
- 창업 시점: 원문은 "fall 2018", 외부 목록(postmortem.io)은 September 2018. 초안의 `period_start=2018-09-01` 은 후자를 따른 근사값이다.
- 독립 2차 출처: postmortem.io 항목이 있으나 원문 요약본이라 같은 `observation_key` 로 취급해 따로 넣지 않았다. 외부 보도·제3자 확인은 못 찾음.
- 인용 문장은 WebFetch(요약 모델 경유) 2회 결과가 일치한 부분만 snippet 으로 썼다. 원문 직접 대조는 사람 검수에서 한 번 더 권한다.

## VOC
- `ops/state/voc-inputs/index.md` 를 프롬프트가 지시하지 않았고 이 브랜드와 맞는 프로젝트도 확인하지 않았다. VOC 해당 없음 → `voc_inputs` 는 전부 비움.

## 검증
- `node scripts/case-research.mjs validate --slug empiricast-forecasting-saas-enterprise-interest-without-commitment-zero-sales-shutdown` → exit 0 (첫 실행은 무브 0 의 페인 낱말 부재로 error 1 → '도입·계약' 문구 추가 후 통과).

## 운영상 메모
- 웹서치 요약이 서로 모순되는 경우가 있었다(예: Voiczy 가 "SaaS 폐업"인데 검색에선 현역 아동 언어앱). 요약만으로 사례를 확정하지 않았다.
