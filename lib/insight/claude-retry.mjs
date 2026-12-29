// claude -p 실패 사유 읽기 + 한 번 더 돌기 (v71fi 2·3번).
// 왜: 조사 실패 때 stderr 만 남겨서 `unrecognized_model` 경고가 원인처럼 보였다. 진짜 사유(한도·턴 상한 등)는
// `--output-format json` 봉투(stdout)에 있었고 버려졌다. 여기 사유 문구는 공개 리포의 DIGEST·Actions 로그에 남으므로
// 비밀값을 가리고, 모델 출력(성공 응답의 result)은 싣지 않는다.

const MASKS = [
  [/sk-ant-[A-Za-z0-9_-]+/g, '[key]'],
  [/eyJ[A-Za-z0-9_-]{10,}(\.[A-Za-z0-9_-]+){0,2}/g, '[token]'],
  [/\b(gh[pousr]_|github_pat_|sbp_|sb_secret_)[A-Za-z0-9_]+/g, '[token]'],
  [/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[email]'],
]
export const mask = (s) => MASKS.reduce((t, [re, to]) => t.replace(re, to), String(s ?? '')).replace(/\s+/g, ' ').trim()

export function envelopeOf(stdout) {
  try {
    const e = JSON.parse(stdout)
    return e && typeof e === 'object' && !Array.isArray(e) ? e : null
  } catch { return null }
}

export const claudeOk = (r) => r.exitCode === 0 && envelopeOf(r.stdout)?.is_error !== true

export function claudeReason(r) {
  const parts = [`exit ${r.exitCode}${r.timedOut ? '(timeout)' : ''}`]
  const e = envelopeOf(r.stdout)
  if (e) {
    parts.push(`subtype=${e.subtype ?? '?'} turns=${e.num_turns ?? '?'} stop=${e.stop_reason ?? '?'}${e.api_error_status ? ` api=${e.api_error_status}` : ''}`)
    if (e.is_error === true && e.result) parts.push(`result: ${mask(e.result).slice(0, 300)}`)
  } else {
    parts.push(`stdout ${String(r.stdout ?? '').length}B(JSON 아님)`)
  }
  const err = mask(r.stderr).slice(0, 200)
  if (err) parts.push(`stderr: ${err}`)
  return parts.join(' · ')
}

const LIMIT = /(session|usage|weekly|5-hour) limit|hit your limit/i

/** 한도 문구의 "resets 1:50am (UTC)" 까지 남은 ms(여유 2분). 한도가 아니거나 시각을 못 읽으면 null. */
export function limitResetMs(r, now = Date.now()) {
  const e = envelopeOf(r.stdout)
  const text = `${e?.is_error === true ? e.result ?? '' : ''} ${r.stderr ?? ''}`
  if (!LIMIT.test(text)) return null
  const m = text.match(/resets\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)\s*\(UTC\)/i)
  if (!m) return null
  const at = new Date(now)
  at.setUTCHours((Number(m[1]) % 12) + (m[3].toLowerCase() === 'pm' ? 12 : 0), Number(m[2] ?? 0), 0, 0)
  let ms = at.getTime() - now
  if (ms < 0) ms += 24 * 3600_000
  return ms + 120_000
}

export const isLimit = (r) => {
  const e = envelopeOf(r.stdout)
  return LIMIT.test(`${e?.is_error === true ? e.result ?? '' : ''} ${r.stderr ?? ''}`)
}

/**
 * 실패하면 한 번만 더 돈다. 한도면 풀릴 때까지 기다린 뒤, 풀리는 시각을 모르거나 maxWaitMs 를 넘으면 다시 두드리지 않는다.
 * shouldRetry() 가 false 면(이미 산출물이 있다 등) 재시도하지 않는다.
 */
export async function runWithRetry(run, {
  maxWaitMs = 0, shouldRetry = () => true, log = () => {}, now = Date.now,
  sleep = (ms) => new Promise((res) => setTimeout(res, ms)),
} = {}) {
  let r = await run()
  if (claudeOk(r)) return { r, attempts: 1, reasons: [], waitedMs: 0 }
  const reasons = [claudeReason(r)]
  log(`⚠️ claude 실패(1차): ${reasons[0]}`)
  if (!shouldRetry()) return { r, attempts: 1, reasons, waitedMs: 0 }
  let waitedMs = 0
  if (isLimit(r)) {
    const ms = limitResetMs(r, now())
    if (ms === null || ms > maxWaitMs) {
      log(`   한도 — ${ms === null ? '풀리는 시각을 못 읽었다' : `${Math.ceil(ms / 60_000)}분 뒤에 풀려 기다리는 상한을 넘는다`}. 다시 두드리지 않는다.`)
      return { r, attempts: 1, reasons, waitedMs: 0 }
    }
    log(`   한도 — ${Math.ceil(ms / 60_000)}분 기다린 뒤 한 번 더 돈다.`)
    await sleep(ms)
    waitedMs = ms
  } else {
    log('   한 번 더 돈다.')
  }
  r = await run()
  if (!claudeOk(r)) {
    reasons.push(claudeReason(r))
    log(`⚠️ claude 실패(2차): ${reasons[1]}`)
  }
  return { r, attempts: 2, reasons, waitedMs }
}
