// 리뷰 수집 실행의 종료 판정 (v71fi 4번, 남헌 2026-12-29 결정).
// 사이트 한 곳의 차단(403/429)은 경고로 남기고 실행은 성공시킨다. 실패 목록(요약·Notion)에는 그대로 남는다.
// 실행을 실패로 끝내는 것: 차단이 아닌 실패(수집기 오류·설정 누락·보고 실패)가 있거나, 돈 소스가 전부 막힌 경우.
export function exitDecision({ failures, blockedOnly, ran }) {
  const fail = failures.length > blockedOnly.length || (blockedOnly.length > 0 && blockedOnly.length >= ran)
  return { fail, warn: !fail && blockedOnly.length > 0 }
}

// 소스 1곳의 결과를 두 목록에 넣는다. 차단은 failures(요약·Notion)와 blockedOnly 둘 다, 수집기 오류는 failures 만.
export function recordOutcome({ key, fatal, blocked, failures, blockedOnly }) {
  if (fatal || blocked > 0) failures.push(key)
  if (!fatal && blocked > 0) blockedOnly.push(key)
}

// 실제로 돈 소스 수. 요청을 한 번도 안 보낸 소스(예산 소진·대상 없음·robots 건너뜀)는 세지 않는다 —
// 세면 요청을 보낸 곳이 전부 막혀도 성공으로 끝난다.
export function countRan(results) {
  return results.filter((s) => !s.skipped && (s.fatal || s.requests > 0)).length
}
