#!/usr/bin/env node
// lib/review/exit-policy.mjs 검사.
import { exitDecision } from '../lib/review/exit-policy.mjs'

let pass = 0, fail = 0
const t = (name, args, want) => {
  const got = exitDecision(args)
  if (got.fail === want[0] && got.warn === want[1]) pass++
  else { fail++; console.error(`FAIL ${name}: ${JSON.stringify(got)}`) }
}
t('실패 없음', { failures: [], blockedOnly: [], ran: 3 }, [false, false])
t('3곳 중 1곳 차단 → 경고, 성공', { failures: ['a'], blockedOnly: ['a'], ran: 3 }, [false, true])
t('3곳 중 2곳 차단 → 경고, 성공', { failures: ['a', 'b'], blockedOnly: ['a', 'b'], ran: 3 }, [false, true])
t('돈 소스 전부 차단 → 실패', { failures: ['a', 'b'], blockedOnly: ['a', 'b'], ran: 2 }, [true, false])
t('한 곳만 돌았고 차단 → 실패', { failures: ['a'], blockedOnly: ['a'], ran: 1 }, [true, false])
t('수집기 오류 → 실패', { failures: ['a'], blockedOnly: [], ran: 3 }, [true, false])
t('차단 + 보고 실패 → 실패', { failures: ['a', 'source-health-report'], blockedOnly: ['a'], ran: 3 }, [true, false])

console.log(`review-exit-selftest: ${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
