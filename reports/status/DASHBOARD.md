# 에이전트 실행 상태

_갱신 2026-12-25 00:14 UTC · 기호 ● 완료 ◐ 진행 ○ 대기·건너뜀 ✕ 실패 ▲ 막힘 ◍ 부분 실패(스텝은 ok)_

## 부서

- ❌ **cmo** `●●✕○●○○○●●●` 6/11 · 00:12~00:14 · `cmo-2026-12-24-cron`
- ⛔ **cto** `▲` 0/1 · 00:08~00:08 · `relevance-auto-approve-2026-12-25`
- ✅ **cto** `●` 1/1 · 00:00~00:00 · `cto-threads-match-2026-12-25`
- ✅ **cto** `●●` 2/2 · 23:47~00:08 · `relevance-second-2026-12-25`
- ⛔ **cto** `●▲` 1/2 · 23:43~23:43 · `relevance-judge-2026-12-25`

## 막힘·실패·부분 실패

- ✕ `cmo/research` 실패 — 미정 (SaaS · 실패/피벗/철수 사례): exit 1 [claude-code:unrecognized_model] {"model":"claude-sonnet-5-5","query_source":"sdk"}
- ▲ `cto/gate` 막힘 — 킬스위치: 최근 14일 감사 0건(필요 20) — 감사가 돌지 않아 정확도 확인 불가
- ▲ `cto/relevance-426ce6c3-853f-4d5e-b6dd-c6498c05e1d6` 막힘 — claude -p 실패 (exit 1): subtype=success stop_reason=stop_sequence num_turns=1 api_error_status=429 result=You've hit your session limit · resets 1:50am (UTC) [claude-code:unrecognized_model] {"model":"claude-sonnet-5-5","query_source":"sdk"}

_▲ 막힘은 안전장치가 작동한 것이다. 실패도 성공도 아니다 — 사유를 보고 사람이 판단한다._
_◍ 부분 실패는 스텝 판정이 ok 인데 일부 대상이 죽은 것이다. 초록불이라고 넘기지 마라 (§7.2)._

