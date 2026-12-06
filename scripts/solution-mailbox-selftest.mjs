#!/usr/bin/env node
// solution-mailbox.mjs 셀프테스트 — 네트워크·DB·모델 없음. 임시 폴더 + 가짜 파이프라인 명령으로 우체통 동작만 고정한다.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'

const WATCHER = path.resolve('scripts/solution-mailbox.mjs')
const base = fs.mkdtempSync(path.join(os.tmpdir(), 'mailbox-'))
// 가짜 파이프라인: --company 에 "fail" 이 들어 있으면 종료 코드 3, "empty" 면 0 으로 끝나되 산출물 없음, 아니면 results.json·review-sheet.md 를 쓴다.
const fake = path.join(base, 'fake-pipeline.mjs')
fs.writeFileSync(fake, [
  "import fs from 'node:fs'; import path from 'node:path'",
  "const a = process.argv.slice(2), company = a[a.indexOf('--company') + 1], out = a[a.indexOf('--out') + 1]",
  "if (process.env.SECRET_SHOULD_NOT_PASS) { console.log('ENV LEAK'); process.exit(9) }",
  "if (company.includes('fail')) process.exit(3)",
  "if (company.includes('empty')) process.exit(0)",
  "fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify({ company }))",
  "fs.writeFileSync(path.join(out, 'review-sheet.md'), '# sheet ' + company)",
].join(String.fromCharCode(10)))

let n = 0
function setup() { const root = path.join(base, `r${++n}`); fs.mkdirSync(path.join(root, 'requests'), { recursive: true }); return root }
const put = (root, name, body) => fs.writeFileSync(path.join(root, 'requests', name), typeof body === 'string' ? body : JSON.stringify(body))
const has = (root, f) => fs.existsSync(path.join(root, f))
function run(root, { on = true, extra = [] } = {}) {
  const env = { PATH: process.env.PATH, SystemRoot: process.env.SystemRoot ?? '', SOLUTION_MAILBOX_DIR: root, SOLUTION_PIPELINE_CMD: JSON.stringify([process.execPath, fake]), SOLUTION_PIPELINE_CWD: base, SECRET_SHOULD_NOT_PASS: 'x' }
  if (on) env.SOLUTION_MAILBOX = 'on'
  const r = spawnSync(process.execPath, [WATCHER, '--once', ...extra], { env, encoding: 'utf8' })
  assert.equal(r.status, 0, r.stderr)
  return r.stdout
}

// 1) 정상 경로 — 결과 두 파일, .running 없음, 처리 표시, 비밀 env 미전달(가짜가 9 로 죽으면 .failed 가 생긴다)
{ const root = setup(); put(root, 'b1.json', { batch_id: 'b1', urls: ['https://example.com/a', 'https://example.com/b'] }); run(root)
  assert.ok(has(root, 'solution_material_b1.md') && has(root, 'solution_material_b1.json'), 'happy: outputs')
  assert.ok(!has(root, 'b1.running') && !has(root, 'b1.failed') && has(root, '_processed/b1.json'), 'happy: markers')
  assert.match(fs.readFileSync(path.join(root, 'solution_material_b1.json'), 'utf8'), /example\.com\/a,https/)
  assert.ok(!has(root, '_mailbox.lock'), 'lock released')
  // 2) 멱등 — 결과를 지우고 다시 돌려도 처리 표시 때문에 안 돈다
  fs.rmSync(path.join(root, 'solution_material_b1.md')); fs.rmSync(path.join(root, 'solution_material_b1.json')); run(root)
  assert.ok(!has(root, 'solution_material_b1.md'), 'idempotent: processed marker')
}
// 2b) .running 이 있으면 건너뛴다
{ const root = setup(); put(root, 'b2.json', { batch_id: 'b2', urls: ['https://example.com'] }); fs.writeFileSync(path.join(root, 'b2.running'), 'x'); run(root)
  assert.ok(!has(root, 'solution_material_b2.md'), 'idempotent: running') }
// 3) ledger 모양 → 요청 원장 파일 경로가 --company 로 간다
{ const root = setup(); put(root, 'b3.json', { batch_id: 'b3', ledger: [{ slug: 'x', name: 'X' }] }); run(root)
  assert.match(fs.readFileSync(path.join(root, 'solution_material_b3.json'), 'utf8'), /request-ledger\.json/) }
// 4) 나쁜 batch_id·경로 넘기기·이름 불일치
{ const root = setup(); put(root, 'bad id.json', { batch_id: 'bad id', urls: ['https://e.com'] }); put(root, 'b4.json', { batch_id: '../../evil', urls: ['https://e.com'] }); run(root)
  assert.ok(!has(root, 'bad id.failed') && !has(root, 'solution_material_bad id.md'), 'bad name skipped')
  assert.match(fs.readFileSync(path.join(root, 'b4.failed'), 'utf8'), /batch_id/)
  assert.ok(!fs.existsSync(path.join(root, '..', 'evil.failed')) && !fs.existsSync(path.join(root, '..', '..', 'evil.failed')), 'no traversal') }
// 5) 킬스위치 OFF — 아무것도 쓰지 않고 실행 예정만 로그. --dry-run 도 같다.
{ const root = setup(); put(root, 'b5.json', { batch_id: 'b5', urls: ['https://e.com'] }); put(root, 'big.json', 'x'.repeat(1024 * 1024 + 1))
  assert.match(run(root, { on: false }), /b5 실행 예정/); assert.match(run(root, { extra: ['--dry-run'] }), /b5 실행 예정/)
  assert.ok(!has(root, 'solution_material_b5.md') && !has(root, '_processed') && !has(root, 'b5.running') && !has(root, 'big.failed'), 'kill switch: no writes') }
// 6) 실패 — .failed 에 사유, .running 제거 / 0 종료인데 산출물 없음도 실패 / 모르는 모양은 unsupported
{ const root = setup(); put(root, 'f1.json', { batch_id: 'f1', urls: ['https://fail.example.com'] }); put(root, 'f2.json', { batch_id: 'f2', urls: ['https://empty.example.com'] }); put(root, 'f3.json', { batch_id: 'f3', company: 'real12' }); run(root)
  assert.match(fs.readFileSync(path.join(root, 'f1.failed'), 'utf8'), /종료 코드 3/); assert.ok(!has(root, 'f1.running'))
  assert.match(fs.readFileSync(path.join(root, 'f2.failed'), 'utf8'), /results\.json 이 없다/)
  assert.match(fs.readFileSync(path.join(root, 'f3.failed'), 'utf8'), /unsupported request shape/) }
// 7) 잠금 — 살아 있는 잠금이 있으면 이번 회차는 아무것도 안 한다
{ const root = setup(); put(root, 'l1.json', { batch_id: 'l1', urls: ['https://e.com'] }); fs.writeFileSync(path.join(root, '_mailbox.lock'), '1'); run(root)
  assert.ok(!has(root, 'solution_material_l1.md') && has(root, '_mailbox.lock'), 'lock respected') }
// 8) 1MB 초과 요청은 거절
{ const root = setup(); put(root, 'big.json', 'x'.repeat(1024 * 1024 + 1)); run(root)
  assert.match(fs.readFileSync(path.join(root, 'big.failed'), 'utf8'), /1MB/) }
// 로그에 비밀 env 값이 찍히지 않는다
for (let i = 1; i <= n; i++) { const f = path.join(base, `r${i}`, '_mailbox.log'); if (fs.existsSync(f)) assert.ok(!fs.readFileSync(f, 'utf8').includes('SECRET_SHOULD_NOT_PASS'), 'log has no env') }

fs.rmSync(base, { recursive: true, force: true })
console.log('solution-mailbox selftest: 전부 통과')
