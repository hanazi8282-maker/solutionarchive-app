# MonitorIntent 조사 노트 — 2026-12-03 (실패 사례 할당분)

- slug: monitorintent-intent-lead-gen-vitamin-commoditized-scraper-7-customers-shutdown
- 큐: failure_quota, 대상 "미정" → WebSearch 로 직접 선정. 결과: outcome_direction=negative 3건 전부, 억지 교훈 없음.
- validate: error 0건, 통과(경고 7건은 아래).

## 선정 과정
- 1차 후보 Voiczy(polder.substack.com), LeaderBird(kp.substack.com), Lachlan Green(substack): **WebFetch 403 — 1인칭 원문 확인 불가.** 검색 요약만으로는 사고의 흐름 조건을 못 채워서 버렸다. (Voiczy 는 후속 라운드에서 원문을 열 수 있으면 다시 후보.)
- Cydoc·Spivey·Juttu 는 이미 적립/목록에 있어 제외. Medium "$50K MRR Then Died" 는 11명 팀이고 검증 불가 서술이라 제외.
- 선정: Prabal Gupta 의 MonitorIntent 4부작(prabal.ca) — 개인 도메인이라 4편 중 3편 + 회고를 직접 열 수 있었다.

## 1인칭 출처(사고의 흐름) — 확인됨
- Part 1 (2025-09-13): 100+ 대화 → 고객이 "의도 신호"를 물음 → 메시지 품질이 아니라 겨냥 대상이 문제라는 추론 → 피벗.
- Part 3 (2025-09-27): 유료 7명, 구독 켜 두고 거의 안 씀, Clay 이탈.
- Part 4 (2025-10-04): 폐업 이유 5개, "재시작이지 피벗이 아니다".
- 주의: 본문은 WebFetch 요약 모델을 거쳤다. 스니펫의 영문 구절은 요약기가 낸 인용이라 원문과 글자 단위로 같다고 보장 못 한다(근거 행에 "요약 도구를 거친 인용"으로 표기). 적립 전 사람이 원문 한 번 대조하면 좋다.

## 못 찾은 것 (확인 불가)
- 가격표·월 매출(MRR)·구독료: 글에 없음. price_band 를 비워 둠(짐작 안 함).
- 정확한 시작일·폐업일: "첫 코드부터 10개월", 글 게시일 2025-10-04 에서 거꾸로 센 2024-12-01 은 **추정**. 근거 행에 그렇게 적음.
- 월 지출은 "수천 달러"뿐. 단위 수익성("unit profitable")의 숫자 근거 없음.
- Part 4 가 말하는 "Never build without a co-founder" 는 본인에게 공동창업자가 있었다는 점과 어긋나 읽혀 무브로 쓰지 않음(맥락 확인 불가).
- Part 3 의 콜드메일 회신률 약 5% / 긍정 30% 는 요약기 출력이라 숫자로 쓰지 않았다.
- 독립된 2차 출처 0건: 모든 근거가 창업자 본인 블로그(자기보고). 그래서 등급이 C 이하다. 정상 결과다.
- 현재 상태: 회고에서 "done"이라 했고 컨설팅으로 이동 → outcome_status=shutdown. 사이트 생존은 직접 확인하지 않음.
- 플랫폼의 스크래핑 단속 주장: LinkedIn 이 Proxycurl 을 2025-01 에 고소한 건은 검색으로 확인되나 출처가 경쟁사 블로그 위주라 근거로 넣지 않음.
- VOC: `ops/state/voc-inputs/index.md` 없음 → VOC 해당 없음.

## 독자 축
- reader_problem: MAKE_BUT_NO_MONEY (어휘 안에서 가장 가까움). 유료 7명을 얻었지만 쓰지 않고 떠난 경우라 NO_FIRST_CUSTOMER 와도 겹치나 어휘에 "고객이 쓰지 않는다" 항목이 없다 — 어휘 갭으로 기록.
- 병목: RETENTION.
- 무브별 transfer_note(내일 할 일):
  1. OFFER — 호의적이던 3명에게 "일주일 써 보기 또는 선결제"를 오늘 묻고 무응답 수를 센다.
  2. POSITIONING — 돈 내는 고객 3명의 최근 14일 사용 기록 확인, 안 쓴 사람에게 15분 통화 요청.
  3. PRODUCT_FEATURE — 핵심 기능을 "buy ○○ API"로 검색해 카드로 살 수 있는 대안 3개의 가격을 적는다.
- 이식성은 판정하지 않음(사람 몫).

## validate 경고 (정상)
- price_band 빔(가격 미공개), 부정 사례 등급 C/D(자기보고 1차뿐, 수치 약함) → 발행 불가·사내 참고용. 올리려면 독립 출처가 필요한데 찾지 못했다.
- 최초 validate 에서 moves[2] claim 에 페인 낱말이 없어 error 가 났고, "더 낮은 가격" 표현을 넣어 해결(config/pain-terms.json "가격").

## 진행 판단 절차(_principles §0) 기록
- 검토: 대상 선정(원문 접근 가능성), 수치 신뢰도(요약기 경유), 무브 수(4번째 CHANNEL 무브는 콜드메일 수치가 요약기 출력뿐이라 삭제).
- 개선: 추정 날짜를 근거 행에 명시, 요약기 경유 인용을 모든 행에 표기, 모호한 co-founder 교훈 제외.
