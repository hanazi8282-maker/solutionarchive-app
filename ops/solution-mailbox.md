# 솔루션 재료 폴더 우체통 (v71eu §2)

결론서 세션은 리눅스 작업공간에서 돈다. `scripts/solution-pipeline.mjs` 는 이 Windows 머신의
구독 CLI 와 `.env.local` 에 묶여 있어서 그쪽에서 부를 수 없다. 그래서 폴더로 주고받는다.

- 스크립트: `scripts/solution-mailbox.mjs` (셀프테스트 `scripts/solution-mailbox-selftest.mjs`, CI build-check 에서 돈다)
- 우체통 루트: `C:\Users\DCU\Desktop\결론서자동화\cc-inbox`. 바꾸려면 `SOLUTION_MAILBOX_DIR` 또는 `--dir`.
- **킬스위치: `SOLUTION_MAILBOX=on` 일 때만 실행한다. 기본은 OFF 이고, OFF 면 `--dry-run` 과 같다**(실행 예정만 `_mailbox.log` 에 적고 다른 파일은 하나도 쓰지 않는다).

## 흐름 (한 번 호출 = 한 바퀴)

1. `<root>\requests\*.json` 을 이름순으로 본다. 파일 이름(확장자 뺀 것)이 batch_id 다.
2. 건너뛰는 경우:
   - 이름이 `^[A-Za-z0-9_-]{1,64}$` 가 아니다. 로그만 남기고 아무 파일도 쓰지 않는다(경로 안전).
   - 링크 파일이다.
   - 같은 batch_id 의 흔적이 하나라도 있다: `<id>.running` · `<id>.failed` · `solution_material_<id>.md|.json` · `_processed\<id>.json`.
     **같은 요청은 두 번 돌지 않는다.** 다시 돌리려면 사람이 흔적 파일을 지운다.
3. 거절하는 경우(`<id>.failed` 에 사유를 쓴다): 1MB 넘는 파일, JSON 파싱 실패, 안의 `batch_id` 가 파일 이름과 다름,
   지원하지 않는 모양(`unsupported request shape`).
4. 실행: `<id>.running` 을 만들고 파이프라인을 `--company <값> --out <root>\_runs\<id>` 로 부른다.
   - 셸을 거치지 않는다. 자식 환경은 PATH·SystemRoot·TEMP·USERPROFILE·APPDATA 같은 실행 경로만 넘긴다.
     비밀값은 파이프라인이 `--env-file` 로 `.env.local` 에서 스스로 읽는다. 로그에 env 를 찍지 않는다.
   - 시간 상한은 `SOLUTION_MAILBOX_TIMEOUT_MIN`(기본 45분)이다.
   - 비용 상한은 새로 두지 않았다. 파이프라인 자체의 하드 스톱(B $60, A+B 합계 $90)을 그대로 쓴다.
5. 성공은 **종료 코드 0, 그리고 `review-sheet.md`·`results.json` 이 실제로 있는 것**으로 판정한다(§7.1).
   그 두 파일을 `solution_material_<id>.md` / `.json` 으로 복사하고 `_processed\<id>.json` 을 쓴다.
6. 실패하면 `<id>.failed` 에 사유를 쓰고 `.running` 을 지운다. 파이프라인 출력은 `_runs\<id>\stdout.log` 에 있다.
7. 겹침 방지: `_mailbox.lock` 을 쓴다. 잠금이 있으면 그 회차는 건너뛴다. 잠금이 "시간 상한 + 10분"보다 오래됐으면
   죽은 실행으로 보고 치운다.

로그: `<root>\_mailbox.log` 에 batch_id·상태·사유만 남긴다.

## request.json 모양 (지원하는 것만)

```json
{ "batch_id": "2026-12-10a", "urls": ["https://play.google.com/store/apps/details?id=...", "https://example.com/pricing"] }
```
`urls` 는 **한 회사의 공개 화면 목록**이다. 파이프라인은 쉼표로 이은 주소를 회사 하나로 본다(`resolveLedgers`).
회사가 여럿이면 batch 를 나누거나 아래 ledger 를 쓴다. 주소 안에 쉼표나 공백이 있으면 거절한다.

```json
{ "batch_id": "2026-12-10b", "ledger": [ { "slug": "acme", "name": "Acme", "complaint": "...", "signals": [...], "premises": {...} } ] }
```
`ledger` 는 `lib/solution-card/ledger.ts` 형식의 원장(객체, 배열, `{companies:{...}}` 모두 가능)이다.
`_runs\<id>\request-ledger.json` 으로 저장해서 그 경로를 `--company` 로 넘긴다.

이 밖의 모양(`company: "real12"`, 회사 이름 목록 등)은 추측하지 않고 `unsupported request shape` 로 실패 처리한다.

## 실행 명령

기본 명령은 아래와 같고, cwd 는 `C:\Users\DCU\Desktop\Cowork\sa-v71en`(`SOLUTION_PIPELINE_CWD`)이다.

```
node --env-file=C:/Users/DCU/Desktop/Cowork/SolutionArchive/.env.local scripts/solution-pipeline.mjs --company <값> --out <root>\_runs\<id>
```
바꾸려면 `SOLUTION_PIPELINE_CMD` 에 JSON 배열(권장)이나 공백으로 구분한 문자열을 넣는다. `--company`·`--out` 은 우체통이 붙인다.

**켜기 전에 필요한 것(12-06 실측):** `sa-v71en` 워크트리에는 `node_modules` 와 `.env.local` 이 둘 다 없다.
`.env.local` 은 위 명령처럼 절대경로로 해결했다. `node_modules` 는 아직 비어 있어서 지금 켜면 import 에서 실패하고
`.failed` 가 남는다. `sa-v71en\node_modules` 를 `SolutionArchive\node_modules` 로 잇는 junction 을 먼저 만들어야 한다.

## Windows 작업 스케줄러 (5분마다) — 등록은 사람이 한다

```
schtasks /Create /TN "SolutionMailbox" /SC MINUTE /MO 5 /F ^
  /TR "cmd /c set SOLUTION_MAILBOX=on&& node \"<REPO>\scripts\solution-mailbox.mjs\" --once"
```
`<REPO>` 에는 우체통 스크립트가 있는 체크아웃 경로를 넣는다. 끄는 방법은 둘이다.
`schtasks /Change /TN "SolutionMailbox" /DISABLE` 로 작업을 멈추거나, `SOLUTION_MAILBOX=on` 을 빼서 드라이런으로 돌린다.
삭제는 `schtasks /Delete /TN "SolutionMailbox" /F`.

## 두 방식이 같은가 — 파이프라인 vs 12/3~12/4 재료

결론: **같은 방법이 아니다.** 12/4 재료(`sa-private\v1204`, `vpill`)는 파이프라인으로 만들지 않았다.
이 우체통은 지시대로 파이프라인(PR #711, 미머지)을 부른다. 그래서 나오는 결과물은 12/4 재료와 모양도 내용도 다르다.

| | 파이프라인 `solution-pipeline.mjs`(11/26~27) | 12/4 재료(`v1204` brief.md + assemble2.mjs) |
|---|---|---|
| 입력 | 회사 원장(JSON) 또는 공개 주소 → HTML 에서 사실 문장 추출 | Google Play 리뷰 12개월분(2025-12-01 이후) · App Store RSS · 스토어 설명 페이지를 따로 수집(gp/ios/store.mjs) |
| 리뷰 원문 | 쓰지 않음 | 핵심 근거. `[slug-R1]` 원문을 글자 그대로 인용, 별점·날짜·reviewId 링크 |
| 사실 원장 | 모델이 신호 사전 v0.6·전제 P1~P10 으로 채움 | 사람이 정한 필수 9항목(운영사·요금·경쟁 2곳 요금·문의 메일 있음/없음 등)을 세션이 채움 |
| 사례 | DB 사례 풀(`ss_episode_tags_current` 등)과 매칭 v0.3 · 사례당 사용 상한 | brief 의 승인 사례 12건과 웹 검색. URL 을 열어 확인한 것만 씀 |
| 카드 | 카드 v2 7칸(상황·방향·사례·단계·이유·적합·이후) Sonnet 생성 → Haiku 이중 판정(자동통과후보/검수필요) | 강/중 등급(강 = 원 사례 URL + 12개월 리뷰가 같은 문제 + 회사가 아직 안 함), 첫 행동·드는 에너지 칸 |
| 검사 | 코드 검사(사실·숫자) + 다른 모델 판정 | `check.mjs` 가 인용이 수집 원문에 그대로 있는지, 12개월 밖 날짜, 메일·전화 노출, 원장 행 수를 봄 |
| DB | 읽음(사례 풀) | 안 씀 |
| 비용 장치 | B $60 · 합계 $90 하드 스톱 | 없음(대화형 세션 몫, 회사당 $1.5 상한은 별도 규칙) |
| 출력 | `results.json` · `review-sheet.md` · `conclusion-drafts.json` | `solution_material_<batch>.md/.json`(회사별 강·중 수, 대표 원문, 원장, 카드, 탈락 후보, Notion 링크) |

우체통이 만드는 `solution_material_<id>.md` 는 파이프라인의 검수 시트다. `.json` 은 파이프라인의 `results.json` 이다.
12/4 형식이 아니다. 결론서 세션이 12/4 형식을 기대한다면 이 둘을 바로 쓸 수 없다. 이 차이를 메우려면 재료를 쓰는
로직을 바꿔야 하고, 그건 이 PR 의 범위(지시 2-4) 밖이다.
