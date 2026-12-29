#!/usr/bin/env node
// lib/insight/claude-retry.mjs 검사. 네트워크·LLM 없음.
import { claudeOk, claudeReason, limitResetMs, runWithRetry } from '../lib/insight/claude-retry.mjs'

let pass = 0, fail = 0
const t = (name, got, want) => {
  if (JSON.stringify(got) === JSON.stringify(want)) pass++
  else { fail++; console.error(`FAIL ${name}: ${JSON.stringify(got)} != ${JSON.stringify(want)}`) }
}
const res = (o, extra = {}) => ({ exitCode: 1, stderr: '', stdout: JSON.stringify(o), timedOut: false, ...extra })
const ok = res({ is_error: false, result: 'x' }, { exitCode: 0 })
const limit = res({ is_error: true, subtype: 'success', result: "You've hit your session limit · resets 1:50am (UTC)" })
const turns = res({ is_error: true, subtype: 'error_max_turns', num_turns: 61 })
const at = Date.UTC(2026, 0, 1, 0, 11)

t('성공', claudeOk(ok), true)
t('exit 0 이어도 is_error 면 실패', claudeOk(res({ is_error: true }, { exitCode: 0 })), false)
t('사유에 subtype', /subtype=error_max_turns turns=61/.test(claudeReason(turns)), true)
t('사유에 한도 문구', /session limit/.test(claudeReason(limit)), true)
t('비밀값 가림', claudeReason(res({ is_error: true, result: 'bad sk-ant-abc123 a@b.co' })).includes('sk-ant'), false)
t('성공 응답의 result 는 안 싣는다', claudeReason(res({ is_error: false, result: '원문' })).includes('원문'), false)
t('JSON 아닌 stdout 은 안 싣는다', claudeReason({ exitCode: 1, stdout: '원문', stderr: '' }).includes('원문'), false)
t('풀림까지', limitResetMs(limit, at), (99 + 2) * 60_000)
t('지난 시각은 다음 날', limitResetMs(limit, Date.UTC(2026, 0, 1, 2, 0)) > 23 * 3600_000, true)
t('한도 아니면 null', limitResetMs(turns, at), null)

const seq = (...rs) => { let i = 0; const f = async () => rs[i++]; f.n = () => i; return f }
const slept = []
const sleep = async (ms) => { slept.push(ms) }
let f = seq(turns, ok); let out = await runWithRetry(f, { sleep }); t('한 번 더', [out.attempts, claudeOk(out.r), slept.length], [2, true, 0])
f = seq(turns, turns, ok); out = await runWithRetry(f, { sleep }); t('두 번까지만', [f.n(), out.reasons.length], [2, 2])
f = seq(limit, ok); out = await runWithRetry(f, { sleep, maxWaitMs: 3 * 3600_000, now: () => at }); t('한도 → 대기 뒤 재시도', [out.attempts, slept.at(-1)], [2, 101 * 60_000])
f = seq(limit, ok); out = await runWithRetry(f, { sleep, maxWaitMs: 60_000, now: () => at }); t('상한 넘으면 안 두드린다', [out.attempts, f.n()], [1, 1])
f = seq(turns, ok); out = await runWithRetry(f, { sleep, shouldRetry: () => false }); t('산출물 있으면 재시도 없음', f.n(), 1)

console.log(`claude-retry-selftest: ${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
