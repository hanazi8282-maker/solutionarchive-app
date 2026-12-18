# 조사 노트 — Ops Calendar (Audience Ops) · 실패/피벗 사례 (2026-12-18)

큐: failure_quota, 대상 "미정" → 직접 선정. SaaS · 1인/소규모 팀. outcome_direction=negative 유지.

## 선정 과정
- 웹서치는 익명 포스트모템(Cadence $12K MRR — 회사명 비공개, "all figures self-reported")·Reddit 요약만 많이 반환. 실명·1인칭 출처가 없어 제외.
- Voiczy(polder.substack.com)·Indie Hackers Krumzi 글은 WebFetch 403 — 본문 확인 불가라 제외(검색 요약만으로 적립하지 않음).
- Mantle(Shopify 앱 도구)·Relay.app: 철수는 사실이나 창업자 1인칭 이유 설명 없음(Mantle) / 인수채용 성격(Relay) — 실패 사례로 부적합.
- 선정: **Brian Casel 의 Ops Calendar** (Audience Ops 의 첫 SaaS, 2016~2018). 창업자 본인이 팟캐스트에서 직접 설명. 기존 적립 slug 와 겹치지 않음.

## 찾은 것 (1인칭 출처 직접 열람 — 전부 자기보고)
- Startups For The Rest Of Us ep.474 (2019-12-10): Vue 1→2 업그레이드 미룸 → "That upgrade broke everything", 2018 초 전면 중단·유지보수 모드, 프로세스 기능만 쓰고 소셜 캘린더 안 씀, 선결제 초기 고객 상당수 이탈, 개발비 "$30,000 or $40,000".
- Pushing Boulders (2022-04-11): 개발자가 Laravel+Vue SPA 선택, "spent a ton of money … two years. Got frustrated".
- Startups For The Rest Of Us ep.331 (2017-03-14): 아이디어 출처(서비스 운영 중 겪은 불편). 이 에피소드 요약은 개발비 약 $2만(6개월)·선결제 14명이라 했으나 **원문 인용 확인은 못 해서 초안에 수치로 넣지 않음.**
- 사고의 흐름: 서비스에서 불편 발견 → 외주로 SaaS 구축 → (프로세스 기능 사용 편중 관찰) → 업그레이드 파손으로 개발 중단 → 한 달 정지 → 직접 코딩을 배워 프로세스 중심 ProcessKit 으로 재출발.

## 못 찾은 것 (확인 불가)
- Ops Calendar 가격·유료 고객 수·MRR: 확인 불가 (price_band 비움, 수치 없음 → 등급 D).
- 개발자 정확 비용: ep.331 요약($2만/6개월) vs ep.474 본인 회상($3~4만/18개월) — 일관은 하나 원문 대조는 후자만 함. 후자만 사용.
- 시작 시점: 2016-09 는 ep.331 "6개월 개발(2017-03 기준)"에서 역산한 추정 — 확인 불가 항목.
- 현재 생존 여부: Ops Calendar 본체는 유지보수 모드 이후 상태 확인 불가. ProcessKit 은 2022-01 매각(범위 밖, 별개 결과). outcome_status=pivoted.
- briancasel.com 의 Ops Calendar 전용 글: 확인 불가(검색에 안 걸림).
- VOC: `ops/state/voc-inputs/` 없음 → VOC 해당 없음.
- reader_problem: 어휘 MAKE_BUT_NO_MONEY 로 둠. 단 이 독자("만들 줄 안다")와 달리 창업자는 당시 비개발자였다 — 무브 1(기능 사용 현황 확인)은 독자에게 옮겨지고, 무브 2(외주 스택 점검)는 외주를 쓰는 독자에게만 해당한다고 preconditions 에 명시.

## 자가검증 (§0)
- 효과적인가: 억지 교훈 없이 negative 로 유지. 무브 2개 모두 하루 안에 할 수 있는 행동.
- 개선 반영: 확인 못 한 수치(ep.331 요약)를 제거, 자기보고 표시, 범위를 Ops Calendar 로 한정(ProcessKit 매각은 성공/출구라 섞지 않음).
- 이식성은 판정하지 않음(사람 몫).
