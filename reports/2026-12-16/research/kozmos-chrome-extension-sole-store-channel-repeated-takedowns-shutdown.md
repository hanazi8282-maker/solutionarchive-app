# 조사 노트 — Kozmos (크롬 확장 구독 서비스, 1인, 폐업 2020-05-22)

큐: failure_quota (실패·피벗·철수 할당분). 대상 "미정" → WebSearch 로 직접 선정. 결과 outcome_direction = negative 유지.

## 선정 과정
- 기존 적립 slug 와 겹치지 않게 후보를 걸렀다. 이미 적립된 것: spivey, juttu, content-goblin, monitorintent, cydoc, baremetrics-intros, val-town 등.
- 열려 하다 못 읽은 것(확인 불가): Voiczy(polder.substack.com, 403), Indie Hackers 글(403), Elliot Bonneville 원문(404, HN 논의만 확인).
- 스토어 단일 채널 의존 사례는 크롬 웹스토어가 처음이다(기존 플랫폼 의존 케이스는 Reddit·Twitter API·Shopify).

## 찾은 것
- 1인칭: 창업자 폐업 글 azerkoculu.com/posts/why-am-i-shutting-down-kozmos (2020-05-22). 도구(WebFetch) 요약으로 읽었다 — 원문 직접 대조 아님.
- 사고의 흐름(창업자): 삭제 경고가 2018년부터 반복 → 이의 제기하면 오판 인정 → 되풀이 → 2020년 초 통보 없이 삭제 → 재등록해도 같은 일이 반복될 것이고 맞설 자원이 없다 → 폐업.
- 2차: QbitAI(2020-05) — 구독가 월 $4.99, 2018년부터 경고 시작, 몇 달째 환불 요구. 창업자 글을 받아쓴 보도라 같은 관측으로 묶었다.
- 가입자·유료 고객·매출 수치는 어디에도 없다 → 무브 둘 다 등급 D(수치 없음). 사내 참고용.

## 못 찾은 것 (확인 불가)
- 가입자 수·유료 전환·MRR·환불 건수.
- 구글 쪽 설명. 실제 정책 위반 여부는 판단 불가(창업자 주장만 있음).
- 스토어 밖에서 고객 연락처로 직접 안내했는지, 웹 버전으로 옮길 수 있었는지.
- 환불 시작 시점: 도구 요약은 "2020년 2월", QbitAI 는 "몇 달째 요구". 원문 대조 필요.
- QbitAI 게시일(URL 상 2020년 5월만). 위 두 가지는 validate 경고로 남아 있다.
- HN 스레드(item 23285466)는 429 로 못 열었다. 다른 서브 도메인 kodfabrik.com 은 무관해 보이는 사이트로 리다이렉트돼 따라가지 않았다.
- 현재 상태: 서비스 종료·사이트 소멸은 AlternativeTo "discontinued" 등 2차 정보로만 확인. outcome_status=shutdown 은 창업자의 종료 선언 근거.

## 어휘 메모
- reader_problem: MAKE_BUT_NO_MONEY 로 뒀다. 이 이야기의 독자는 "이미 소액이라도 돈 버는데 유일한 판매 통로가 남의 장터인 사람"이다 — 현 어휘에 "채널이 하나뿐이라 끊기면 끝" 코드가 없다(NO_CHANNEL 은 '어디에 내놓을지 모른다'라 어긋남). 억지로 끼우지 않았다.
- 이식성 필드는 쓰지 않았다(사람 몫).
- VOC: ops/state/voc-inputs 없음 → VOC 해당 없음.

## 자가검증 (원칙 §0)
- 가장 효과적인가: 성공 쪽으로 쏠린 검색을 피해 1인칭 실패 글을 직접 열었다. 개선: 무브를 "교훈"으로 부풀리지 않고 "이 사례는 증명하지 못한다"를 claim 에 적었다.
- 개선점: 두 번째 무브(환불·백업)는 근거가 약해 mixed, 환불 시점 불일치를 claim·evidence 에 그대로 남겼다.

## validate
`node scripts/case-research.mjs validate --slug kozmos-chrome-extension-sole-store-channel-repeated-takedowns-shutdown` → error 0건, 전부 통과(경고 5: published_at 2건 · 수치 없음).
