// 리뷰 수집 실행의 종료 판정 (v71fi 4번, 남헌 2026-12-29 결정).
// 사이트 한 곳의 차단(403/429)은 경고로 남기고 실행은 성공시킨다. 실패 목록(요약·Notion)에는 그대로 남는다.
// 실행을 실패로 끝내는 것: 차단이 아닌 실패(수집기 오류·설정 누락·보고 실패)가 있거나, 돈 소스가 전부 막힌 경우.
export function exitDecision({ failures, blockedOnly, ran }) {
  const fail = failures.length > blockedOnly.length || (blockedOnly.length > 0 && blockedOnly.length >= ran)
  return { fail, warn: !fail && blockedOnly.length > 0 }
}
