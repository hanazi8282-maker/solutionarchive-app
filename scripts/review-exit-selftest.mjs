#!/usr/bin/env node
// lib/review/exit-policy.mjs 검사.
import { countRan, exitDecision, recordOutcome } from '../lib/review/exit-policy.mjs'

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

// 분류 → 판정을 이어서: 소스 결과 배열을 그대로 넣는다.
const run = (results) => {
  const failures = [], blockedOnly = []
  for (const r of results) recordOutcome({ ...r, failures, blockedOnly })
  return { failures, blockedOnly, ran: countRan(results) }
}
const ok = { key: 'ok', fatal: null, blocked: 0, requests: 5 }
const blk = { key: 'blk', fatal: null, blocked: 1, requests: 1 }
const idle = { key: 'idle', fatal: null, blocked: 0, requests: 0 }
t('연결: 1곳 차단 → 경고', run([ok, blk]), [false, true])
t('연결: 차단 + 요청 0 소스뿐 → 실패', run([blk, idle]), [true, false])
t('연결: 차단과 수집기 오류가 같은 소스 → 실패', run([ok, { ...blk, fatal: 'x' }]), [true, false])
if (run([ok, blk]).failures.join() === 'blk') pass++
else { fail++; console.error('FAIL 차단 소스가 실패 목록에 없다') }

console.log(`review-exit-selftest: ${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
