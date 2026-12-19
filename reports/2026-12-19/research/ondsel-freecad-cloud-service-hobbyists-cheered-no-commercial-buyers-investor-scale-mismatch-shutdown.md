# Ondsel — 조사 노트 (2026-12-19, 실패 사례 할당분)

## 결론
- 독자 문제: MAKE_BUT_NO_MONEY (만들었고 응원은 받는데 돈 내는 회사 고객이 안 붙는다)
- 무브 3건, 전부 사실확인 D(수치 없음), 방향은 negative 2 · mixed 1. validate exit 0.
- 억지로 positive 로 돌리지 않았다. 폐업 사례이고 회사가 낸 매출·고객 수·가격이 없다.

## 대상 선정 경과
- 큐가 "미정"이라 WebSearch 로 후보를 골랐다. 이미 적립된 slug 와 겹치는 것은 제외했다.
- 후보를 버린 이유:
  - Landscaper's Logbook(Cassidy Arden, 2026-12-13): 1인칭 원문은 열었지만 수치가 하나도 없고, 요지가 "마케팅이 싫었다"여서 `profitabilly-solo-saas-passion-shutdown` 과 같은 결이다. 중복이라 내려놨다(초안 파일은 만들었다가 지웠다).
  - Cadence($12K MRR): operatorbook.dev 의 익명 인터뷰(제3자 서술, 회사·인터뷰이 실명 없음). 실존 확인 불가라 근거로 쓰지 않았다.
  - Kuron(Saurav): 1인칭 원문이 X 인데 열리지 않았다(HTTP 402). 검색 요약으로만 아는 내용이라 "1인칭 직접 열람" 요건을 못 채운다. 확인 불가.
  - Teamcamp $837→$0: Indie Hackers 403. 같은 이름의 다른 글($4.2k MRR)과 모순이라 신뢰 불가.
  - Voiczy·RecoverFlow·$50K MRR Medium: 403 으로 못 열었다.

## 1인칭 출처 (사고의 흐름)
- Brad Collette, "We are shutting down Ondsel" (ondsel.com/blog/goodbye) — 열었다. 설문·약 100명 인터뷰 → 취미·개인 지지는 있고 상업적 채택은 없음 → 제품-시장 적합성을 못 찾고 자금 기간이 끝남.
- Pieter Hijma(전 팀원) 블로그 "Ondsel Shutting Down" (2024-11-11) — pieterhijma.net/blog.html 을 열었으나 글 개별 URL 은 확인 불가(목록 페이지 URL 로 기록). 투자자 기대(GitLab 식 고수익 클라우드 서비스) 대 제품 구조(FreeCAD 는 서비스용으로 설계되지 않음) 불일치, 컨설팅이면 버텼을 것이라는 의견.

## 못 찾은 것 / 확인 불가
- 매출·유료 고객 수·Lens 가격·투자 금액·팀 인원 총수: 공개 자료에서 못 찾았다. 그래서 price_band 가 비었고(validate 경고) 모든 무브가 수치 없음이다.
- 인터뷰한 약 100명 중 결제 권한이 있는 회사 사람 비율: 확인 불가.
- 원문 게시일: 사이트(fetch 결과)는 2025-10-30 로 읽히지만 X 공지·Hackaday(2024-11-12)·Hijma(2024-11-11)가 모두 2024 라 2024-10-30 으로 적었다. 확신 중간 — 사이트 원문 날짜 직접 확인 불가.
- 폐업 이후 고객 반응·평판: 확인 불가. 폐업 방식(무브 3)이 좋았다는 근거 없음.
- Hijma 의 컨설팅 대안은 시도된 적 없는 사후 의견이다 — 무브 2 에 그대로 적었다.
- 지금 살아 있나: Lens 는 2024-11-22 종료, 회사는 계약 전부 종료(FAQ 로 확인). outcome_status=shutdown.
- VOC: `ops/state/voc-inputs/` 에 맞는 프로젝트 없음 → VOC 해당 없음.

## 어휘 메모
- reader_problem: 이 어휘에 딱 맞는 코드가 없다(결제 고객은 있었으나 회사 단위 채택이 안 붙음). 기본 독자인 MAKE_BUT_NO_MONEY 를 썼다.
- price_band: 가격 미공개라 null.
- transferability 는 쓰지 않았다(사람이 정한다).

## 이식성 주의 (스스로 점검)
- 이 사례는 벤처 투자를 받은 약 8명 규모 팀이라 독자와 거리가 있다. 그래서 각 무브의 preconditions 에 "투자 기간 2년·인터뷰 100건은 따라 할 필요 없음", "컨설팅 대안은 투자 안 받은 1인만 해당"을 명시했다.
- 무브 1 의 transfer_note(응원한 사람 중 회사 돈으로 결제 가능한 사람 표)는 하루 안에 끝나는 크기다.

## 자가검증 (§0)
- 가장 효과적인가: 소재가 소규모 팀 SaaS 실패이고 1인칭 출처 2건을 직접 열었다. 다만 수치가 없어 등급은 D — 억지로 올리지 않았다.
- 개선한 점: 처음 고른 Landscaper's Logbook 이 Profitabilly 와 겹쳐 교체했고, 무브 2 의 사후 의견 성격을 claim 에 명시했으며 validate error(페인 낱말 없음)를 고쳤다.
