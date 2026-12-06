// cost-daily 셀프테스트 — 임시 폴더 장부로 합산·KST 날짜·건너뜀을 본다. 네트워크 없음.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { summarize, renderLine, listLedgers } from './cost-daily.mjs'

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'costdaily-'))
const a = path.join(root, 'acme')
const b = path.join(root, 'beta')
fs.mkdirSync(a)
fs.mkdirSync(b)
const line = (o) => JSON.stringify(o)
fs.writeFileSync(path.join(a, 'ledger.jsonl'), [
  line({ at: '2026-12-06T01:00:00Z', stage: 'card-gen', usd: 0.5 }),
  line({ at: '2026-12-06T02:00:00Z', stage: 'verify', usd: 0.25 }),
  line({ at: '2026-12-05T10:00:00Z', stage: 'verify', usd: 9 }), // KST 12-05 19시 → 다른 날
  line({ at: '2026-12-06T15:30:00Z', stage: 'card-gen', usd: 1 }), // KST 12-07 00:30 → 12-06 아님
].join('\n'))
fs.writeFileSync(path.join(b, 'ledger.jsonl'), [
  line({ at: '2026-12-06T03:00:00Z', stage: 'card-gen', usd: 0.1, unit: 'figoca' }),
  line({ at: '2026-12-06T03:01:00Z', stage: 'card-gen', usd: null }), // 비용 불명 → 건너뜀, 0 으로 접지 않는다
  '깨진 줄',
].join('\n'))

const s = summarize(listLedgers(root), '2026-12-06')
assert.equal(+s.total.toFixed(2), 0.85)
assert.equal(+s.byUnit.acme.usd.toFixed(2), 0.75)
assert.equal(+s.byUnit.figoca.usd.toFixed(2), 0.1)
assert.ok(!('beta' in s.byUnit)) // unit 이 있으면 폴더 이름을 안 쓴다
assert.equal(s.skipped, 2)
const text = renderLine(s)
assert.ok(text.includes('합계 $0.85') && text.includes('2건') && text.includes('건너뜀 2줄'))
assert.equal(renderLine(summarize([], '2026-12-06')), '2026-12-06 합계 $0.00 · 0건 · 호출 없음')
console.log('cost-daily-selftest ok')
