# 조사 노트 — Local Listing Rescue (실패 사례 할당, 2026-12-20)

## 대상 선정
- 큐: SaaS·1인/소규모 팀 실패/피벗/철수, `failure_quota`. 대상 "미정" → WebSearch 로 직접 선정.
- 검토하고 버린 후보(사유):
  - Cadence(operatorbook.dev) — 필명·익명 복합 서사, 검증 불가.
  - ClientCadence(operatorbook.dev) — 글 자체가 "복합 인물"이라고 밝힘.
  - Teamcamp($837 MRR→$0, Indie Hackers) — 403 으로 원문 못 열음, 검색 요약만 → 1인칭 출처 확인 불가.
  - Kuron(SalesRobot, X 게시물) — X 402 로 원문 못 열음 + kuron.ai 는 아직 영업 중이라 "철수" 상태 확인 불가.
  - Workstream.io(Failing Forward 서브스택) — 403 으로 원문 못 열음.
  - Landscaper's Logbook — 열었으나 수치 없음, 기존 `profitabilly-solo-saas-passion-shutdown` 와 결이 겹침.
  - Content Goblin·Cydoc·Spivey·SimpleDirect — 이미 적립됨.
- 선택: Local Listing Rescue(AIQuarterdeck 블로그). 1인칭·수치 있음·원문 열람 성공.

## 찾은 것
- 1인칭 출처 1건(운영자 블로그 사후 글, WebFetch 로 3회 열람). 발굴 22,212 · 발송 1,358 · 열람 30.7% · 답장 3(본인 테스트 1 포함) · 수신거부 178 · 매출 $49(외부 결제 1건).
- 사고의 흐름: 기술 수리를 진전으로 느낌 → 사후 표를 쓰며 수요 부재 확인 → "오늘 처음이면 시작하겠나" 규칙.
- 무브 3건 모두 `negative`. 교훈을 positive 로 돌리지 않았다.

## 못 찾은 것 / 확인 불가
- 게시일·사업 연도: 글에 "7월 10일 Thursday" 만 있고 연도 없음. 7월 10일이 목요일인 해는 2025 이지만 글에 명시가 없어 `published_at`·기간은 비웠다(추정 안 함).
- 제안 문구(메일 본문)·$199 상품의 구체 내용·비용표: 글에서 확인 못 함.
- 22,212곳 중 1,358통만 발송된 이유: 글에 설명 없음.
- 전환율 0.09% 와 1/1,358(0.07%) 불일치 — 계산 방식 확인 불가. 초안엔 불일치 사실만 적음.
- 결제 2건 중 $49 구매자 이름은 필명처럼 보임 — 실존 여부 확인 불가. 이 글은 외부 교차 출처가 없어(검색 결과 이 글 1건뿐) 사실확인 등급 C 이고 발행 불가, 사내 참고용이다.
- 사전 구매자 대화: 글이 언급하지 않음 ≠ 없었음. 초안에도 "언급 없음"으로만 적었다.
- 지금 살아 있는지: 글 자체가 크론 중단을 밝혀 `shutdown`(운영자 자기보고). 사이트 별도 확인은 안 함.

## 어휘 메모
- `business_model`: SaaS 가 아니라 AI 에이전트가 파는 일회성 점검 서비스라 `SERVICE` 로 적었다. 큐의 "SaaS·소프트웨어" 와 정확히는 어긋날 수 있다 — 오케스트레이터가 판단.
- `reader_problem`: NO_FIRST_CUSTOMER (맞는 코드 있음).
- 사실 첫 결제 $199 와 환불 서술이 본문 일부와 앞뒤가 엇갈릴 수 있어 "본인 테스트 결제, 환불"로만 적음.
- `config/pain-terms.json` 규칙 때문에 CHANNEL 무브 claim 에 "전환" 낱말을 넣었다.

## VOC
- `ops/state/voc-inputs/index.md` 는 프롬프트가 가리키지 않았고 해당 브랜드 프로젝트도 보지 않았다. VOC 해당 없음, `voc_inputs` 비움.

## 이식성 참고
- `ops/state/transferability-feedback/latest.md`: 최근 14일 0건(조회 정상). 이식 제약 참고 없음. 이 사례의 옮길 행동은 전제가 "공책·스프레드시트·메일 20통" 수준이라 자본·채널 전제를 만들지 않았다.

## 진행 판단 절차 (원칙 §0)
- 자가검증: 공개 단일 출처 사례라 근거 등급이 낮다 → 숫자는 전부 자기보고로 표시, 원인 단정 없음.
- 개선점 반영: (1) 전환율 불일치를 숨기지 않고 적음 (2) 원인 미확정 문장 추가 (3) 연도 추정 금지.
- validate: error 0.
