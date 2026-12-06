#!/usr/bin/env node
// 건별 비용 한 줄 — 결론서·솔루션 재료 호출의 비용 장부(ledger.jsonl)를 읽어 하루 한 줄로 합친다.
//
//   node scripts/cost-daily.mjs <ledger.jsonl|폴더> [...] [--day 2026-12-06] [--json]
//
// 장부 한 줄 = {at, stage, usd, unit?}. unit = 회사·세트 이름(없으면 그 파일이 있는 폴더 이름), stage = 단계.
// 솔루션 파이프라인(scripts/solution-pipeline.mjs, PR #711)의 장부에는 지금 unit 이 없다 → 폴더 이름으로 갈음하고,
// 그 파이프라인이 비교 시험을 마치고 풀리면 call() 이 쓰는 한 줄에 `unit: led.slug` 만 더하면 건별로 갈린다.
// 인스타 게시(lib/instagram)는 LLM 을 부르지 않는다 → 비용 0. 세트별 반응은 insights-log.jsonl 이 따로 쓴다.
//
// 읽기 전용. 아무것도 쓰지 않는다. 비용 칸이 숫자가 아닌 줄은 합에 넣지 않고 "건너뜀" 으로 센다(0 으로 접지 않는다 — §7.1).
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export function listLedgers(arg) {
  const st = fs.statSync(arg)
  if (st.isFile()) return [arg]
  const out = []
  for (const e of fs.readdirSync(arg, { withFileTypes: true })) {
    const p = path.join(arg, e.name)
    if (e.isDirectory()) out.push(...listLedgers(p))
    else if (e.name === 'ledger.jsonl') out.push(p)
  }
  return out
}

/** 줄들 → { day, total, skipped, lines, byUnit:{unit:{usd,calls,stages:{stage:usd}}} }. day 는 KST 날짜(UTC 시각에 +9h). */
export function summarize(files, day) {
  const byUnit = {}
  let total = 0
  let skipped = 0
  let lines = 0
  for (const f of files) {
    const dirName = path.basename(path.dirname(f))
    for (const raw of fs.readFileSync(f, 'utf8').split(/\r?\n/)) {
      if (!raw.trim()) continue
      let r
      try { r = JSON.parse(raw) } catch { skipped++; continue }
      const t = Date.parse(r.at)
      if (!Number.isFinite(t)) { skipped++; continue }
      if (new Date(t + 9 * 3600e3).toISOString().slice(0, 10) !== day) continue
      lines++
      if (typeof r.usd !== 'number' || !Number.isFinite(r.usd)) { skipped++; continue }
      const unit = String(r.unit ?? dirName)
      const u = (byUnit[unit] ??= { usd: 0, calls: 0, stages: {} })
      u.usd += r.usd
      u.calls++
      const stage = String(r.stage ?? '?')
      u.stages[stage] = (u.stages[stage] ?? 0) + r.usd
      total += r.usd
    }
  }
  return { day, total, skipped, lines, byUnit }
}

export function renderLine(s) {
  const units = Object.entries(s.byUnit).sort((a, b) => b[1].usd - a[1].usd)
  const parts = units.map(([k, v]) => `${k} $${v.usd.toFixed(2)}(${Object.entries(v.stages).sort((a, b) => b[1] - a[1]).map(([st, usd]) => `${st} ${usd.toFixed(2)}`).join('·')})`)
  const tail = s.skipped ? ` · 건너뜀 ${s.skipped}줄` : ''
  return `${s.day} 합계 $${s.total.toFixed(2)} · ${units.length}건 · ${parts.join(' / ') || '호출 없음'}${tail}`
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const di = args.indexOf('--day')
  const day = di >= 0 ? args[di + 1] : new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)
  const inputs = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--day')
  if (!inputs.length) { console.error('사용법: node scripts/cost-daily.mjs <ledger.jsonl|폴더>... [--day YYYY-MM-DD] [--json]'); process.exit(2) }
  const s = summarize(inputs.flatMap(listLedgers), day)
  console.log(args.includes('--json') ? JSON.stringify(s) : renderLine(s))
}
