# Graphite Docs — 조사 노트 (2026-12-01, 실패 사례 할당분)

- slug: `graphite-docs-blockchain-docs-b2b-pivot-away-from-loving-niche-grant-masked-no-payers-shutdown`
- validate: exit 0 (error 0건, 경고는 전부 "수치 없음 → 등급 D" 류)
- 방향: `outcome_direction=negative` 5건 전부. 교훈을 positive 로 돌리지 않았다.

## 선정 경위
- 큐 대상 "미정". 기존 적립 slug 와 겹치지 않는 1인·소규모 SaaS 실패를 찾았다.
- 걸러낸 후보: College Conductor(이미 적립됨), Cydoc·Teamometer·Juttu·Watu(이미 적립), Athens Research(창업자 Substack 원문이 403 으로 안 열려 1인칭 출처 확인 불가 — 포기), Pinkary(실패가 아니라 후속 제품으로 통합), IH·Medium 글(열람 403).
- 선택: Justin Hunter 1인 창업 Graphite Docs. 큰 사업이 아니라 1인이 그대로 겪을 수 있는 선택(기존 사용자 vs 익숙한 새 시장, 보조금이 가린 수요)이라 이식 가능.

## 찾은 것
- 1인칭 출처 1건 직접 열람: Failory 인터뷰(2020-10-01, 창업자 본인 Q&A). 사고의 흐름: 출시 후 사용자 70~80% 가 블록체인 애호가임을 알았음 → 익숙함 때문에 B2B 로 이동 → NGO 시연에서 계정 생성 45분 → "끝의 시작" → 2019년 여름 이미 접을 것으로 판단 → 2020년 가을 폐업.
- 2차(보조) 출처 1건: Bitcoin Magazine 2019-07-18 — Pro $19.99/월, Blockstack App Mining 보조금으로 개발비 충당. 창업자 설명을 전한 기사라 독립 검증이 아니다(is_self_reported=true).
- 무브 5개(전부 negative): POSITIONING(기존 사용자 무리 무시) · ONBOARDING(45분 계정 생성) · CHANNEL(행사 마케팅 ~$60k 측정 못 함) · OPERATIONS(보조금이 수요 신호를 가림) · PRODUCT_FEATURE(검증 없는 확장 앱).
- reader_problem: `MAKE_BUT_NO_MONEY` (기본 어휘). 어휘에 더 맞는 코드는 없었다. 굳이 말하면 "이미 있는 사용자에게 돈을 받아 보지 않는다"에 해당하는 코드가 없다 — 어휘 갱신 시 참고.

## 못 찾은 것 / 확인 불가
- 유료 고객 수, 실제 매출(MRR), 보조금 중단 시점, 행사별 유입 수: 글에 없음 → 무브 수치 전부 null(등급 D).
- 창업자 본인의 Indie Hackers 로그(2020-08-01 "유지보수 모드, 접을 때" 항목)와 개인 사이트: IH 는 열람 403 이라 열어 보지 못했다. 검색 요약으로만 존재를 확인했고 근거로 쓰지 않았다.
- 2018-03 출시 규모(Product Hunt·언론)는 인터뷰에서 읽었지만 원문 직접 인용을 확보하지 못해 근거 행·무브에 넣지 않았다. `period_start=2018-03-01` 은 이 기억에 기댄 값이라 낮은 확신.
- `period_end=2020-10-01` 은 인터뷰 게시일. 실제 폐업일은 "몇 주 전"이라고만 적혀 있다.
- 지금 서비스 상태: 창업자 진술(폐업)만 있다. 도메인 생존 여부는 직접 확인 안 함 — `outcome_status=shutdown` 은 창업자 자기보고 기준.
- 독립 2차 출처가 없다. 근거 13행은 사실상 원 관측 2묶음(Failory 인터뷰, Bitcoin Magazine)이라 등급 상승을 기대하지 말 것.
- VOC: `ops/state/voc-inputs/` 없음 → 해당 없음, `voc_inputs` 비움.
- 이식성(transferability)은 쓰지 않았다(사람이 승인 때 채점).

## 한계 (정직하게)
- 블록체인·보조금이라는 전제가 이 케이스에 얹혀 있다. 독자가 옮길 수 있는 건 블록체인 부분이 아니라 "이미 쓰는 사람에게 먼저 돈 받기 / 첫 사용 시간 재기 / 돈 출처 둘로 나누기"뿐이다. transfer_note 는 그쪽만 담았다.
- 이식성 반려 사유 참고 자료(`ops/state/transferability-feedback/latest.md`)는 0건이라 피한 제약 없음.

## 자가검증 (_principles §0)
- 개선 1: 처음 초안에 인터뷰 원문 직접 인용이 없는 문장(도시 목록·"절반 이상"·경쟁 앱 보조금 분배·Product Hunt 4위)이 있었다 → 근거 행이 없어 모두 삭제.
- 개선 2: Bitcoin Magazine 행의 snippet 이 요약인데 인용처럼 보였다 → `[요약·원문 인용 아님]` 표기.
- 개선 3: 45분 시연 전에 시간을 쟀는지는 글에 없는데 단정해서 썼다 → "확인 불가"로 바꿈.
