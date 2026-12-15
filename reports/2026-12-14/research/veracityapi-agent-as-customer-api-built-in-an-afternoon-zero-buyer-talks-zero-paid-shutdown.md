# VeracityAPI 조사 노트 (2026-12-14, 실패 사례 할당분)

슬러그: `veracityapi-agent-as-customer-api-built-in-an-afternoon-zero-buyer-talks-zero-paid-shutdown`
방향: `negative` (shutdown). 성공 쪽으로 돌리지 않았다.

## 왜 이 건을 골랐나
- 큐 대상이 "미정"이라 웹서치로 직접 골랐다. 후보로 본 것과 버린 이유:
  - Cadence($12.4K MRR, operatorbook.dev): 익명·단일 인터뷰·합성 가능성 — 근거 부적합.
  - polder 'profitable saas'(유료 11명 전원 이탈)·Indie Hackers 글들: 본문이 403 으로 안 열려 확인 불가.
  - Voiczy: 검색으로 원문 확인 불가.
  - Spivey 의 Carta 대안(howtonotmakemoney.com): 같은 저자 사례가 이미 적립돼 있고 회사명·가격·매출이 글에 없음.
  - getsandbox 종료: 수치 없음, 사이드 프로젝트 방치형이라 독자가 옮길 행동이 약함.
- VeracityAPI 는 실명 블로그, 날짜, 구체 수치, 1인칭 사후 글이 모두 열렸다. 기존 slug 와 겹치지 않는다
  (비슷한 '만들고 나중에 물음' 계열이 있으나 이 건의 새 점은 "에이전트를 구매자로 가정", "기계용 입구에만 유통").

## 1인칭 출처 (직접 열어 읽음, 도구 요약으로)
- 사후 글 https://zonted.com/posts/veracity-postmortem/ (Bernard Huang, 2026-09-24)
- 출시 글 https://zonted.com/posts/build-for-agents-price-per-call/ (2026-05-10)
- 사고의 흐름: 코딩 도구가 좋아져 만드는 속도는 방어막이 아니다 → 에이전트가 사는 구조(건당 과금·사람 화면 없음)에 맞으면 오래간다 → 만들었다 → 4개월 뒤 '에이전트가 못 사면 사람이 사야 하는데 그 사람과 얘기한 적이 없다'.

## 독자 축
- reader_problem: `NO_FIRST_CUSTOMER` (어휘 안에서 맞는 코드가 있었다).
- 병목: DISTRIBUTION. 구매자에게 닿는 길이 없었다.
- 무브 3개: 구매자 미특정(POSITIONING) / 기계용 입구 중심 유통(CHANNEL) / 건당 과금 계산(PRICING). 각 transfer_note 는 하루 안에 끝나는 크기.

## 못 찾은 것 / 확인 불가
- 수치(계정 7개·외부 4명·유료 0·구글 노출 4,025/클릭 18·방문 24·비용)는 전부 창업자 자기보고. 접속 로그·결제 대시보드 원본은 확인 불가.
- 'Hermes + Codex 5.5' 등 도구 이름은 글 요약에서 읽은 것. 제품 영향 판단에는 쓰지 않았다.
- 독립 2차 출처(타 매체·고객 후기)는 없다. 그래서 사실확인은 C(자기보고 1차뿐)다. 부정 사례라 사내 참고용이다.
- 가격이 폐쇄의 원인이었는지는 창업자도 단정하지 않는다. 초안에서도 원인으로 쓰지 않았다.
- 'VeracityAPI' 가 지금 내려갔는지: `veracityapi.com` 은 이 환경에서 DNS 조회 실패(ENOTFOUND). 창업자 글의 "2026년 9월 폐쇄"와 일치하지만 이 환경의 네트워크 문제일 수도 있어 단독 근거로 쓰지 않았다. `outcome_status=shutdown` 은 창업자 글 기준.
- 마지막 API 호출일 2026-06-10, 'Vibe trading' 사이드 프로젝트가 주의를 가져갔다는 서술은 사후 글 요약에서만 확인(초안에는 넣지 않음).
- moves[1] 의 '90일' 구간 시작 시점이 글에 정확히 없어 `observed_period_start` 를 비웠다(validate 경고 1건, 일부러 남김).

## VOC
- `ops/state/voc-inputs/index.md` 가 없다 → VOC 해당 없음. 모든 무브 `voc_inputs` 비움.

## 이식성 참고
- `ops/state/transferability-feedback/latest.md` 는 최근 14일 0건이라 피할 제약 정보 없음.
- 옮길 전제는 "구매자 직함 한 줄 + 접촉할 공개 계정 하나"로 낮게 잡았다. 자본·팀·기존 고객이 필요 없다.
- 약점: '에이전트 경제' 가정 자체가 독자 대부분에겐 낯설 수 있다. transfer_note 는 그 가정에서 독립된 행동(구매자 3명에게 두 줄 메시지)으로 썼다.

## 검증
- `node scripts/case-research.mjs validate --slug <slug>` 실행: error 0건, "전부 통과". 등급 A2(사실확인 C로 하향 참고) · C1.
- 경고는 부정 사례 발행 제한(사실확인 A 아님)·수치 관측 시점 1건·PRICING 무브 수치 없음(D). 모두 의도된 정직한 상태다.
- 이 세션의 셸에서 종료 코드 숫자를 따로 출력해 보는 명령은 승인 대기로 막혀 직접 캡처하지 못했다. 도구가 비정상 종료를 표시하지 않았고 출력이 "error 0건 · 전부 통과"다.
