#!/usr/bin/env node
// 솔루션 재료 폴더 우체통(v71eu §2). 결론서 세션(리눅스 작업공간)은 파이프라인을 직접 못 부르므로 폴더로 넘긴다.
//   요청: <root>/requests/<batch_id>.json   →   결과: <root>/solution_material_<batch_id>.md / .json
//   실행 중: <root>/<batch_id>.running   실패: <root>/<batch_id>.failed(사유)   처리 표시: <root>/_processed/<batch_id>.json
//   node scripts/solution-mailbox.mjs [--once] [--dry-run] [--dir <root>]
// 킬스위치: SOLUTION_MAILBOX=on 이 아니면 아무것도 실행하지 않는다(--dry-run 과 같다). 기본 OFF.
// 재료를 쓰는 로직은 여기 없다(지시 2-4) — 외부 명령(SOLUTION_PIPELINE_CMD)을 부르고 그 산출물을 이름만 바꿔 옮긴다.
// 비용 한도는 새로 두지 않는다 — 파이프라인 자체의 하드 스톱(B $60 · 합계 $90)을 그대로 쓴다.
import fs from 'node:fs'
import path from 'node:path'
import { spawnSync } from 'node:child_process'

const args = process.argv.slice(2)
const opt = (n) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined }
const ROOT = path.resolve(opt('dir') ?? process.env.SOLUTION_MAILBOX_DIR ?? 'C:/Users/DCU/Desktop/결론서자동화/cc-inbox')
const LIVE = process.env.SOLUTION_MAILBOX === 'on' && !args.includes('--dry-run')
const TIMEOUT_MS = Number(process.env.SOLUTION_MAILBOX_TIMEOUT_MIN ?? 45) * 60_000
const PIPE_CWD = process.env.SOLUTION_PIPELINE_CWD ?? 'C:/Users/DCU/Desktop/Cowork/sa-v71en'
// 명령은 JSON 배열(권장) 또는 공백 구분. 셸을 거치지 않는다. 뒤에 --company <x> --out <폴더> 를 붙인다.
const CMD = process.env.SOLUTION_PIPELINE_CMD
  ? (process.env.SOLUTION_PIPELINE_CMD.trim().startsWith('[') ? JSON.parse(process.env.SOLUTION_PIPELINE_CMD) : process.env.SOLUTION_PIPELINE_CMD.trim().split(/\s+/))
  : [process.execPath, '--env-file=C:/Users/DCU/Desktop/Cowork/SolutionArchive/.env.local', 'scripts/solution-pipeline.mjs'] // sa-v71en 워크트리엔 .env.local 이 없다(12-06 실측)
const ID_RE = /^[A-Za-z0-9_-]{1,64}$/
const MAX_BYTES = 1024 * 1024
// 자식에게 넘기는 환경: 실행에 필요한 경로류만. 비밀값은 파이프라인이 --env-file=.env.local 로 스스로 읽는다.
const ENV_KEYS = ['PATH', 'Path', 'SYSTEMROOT', 'SystemRoot', 'WINDIR', 'COMSPEC', 'PATHEXT', 'TEMP', 'TMP', 'HOME', 'USERPROFILE', 'APPDATA', 'LOCALAPPDATA', 'HOMEDRIVE', 'HOMEPATH', 'USERNAME', 'LANG']

const inRoot = (p) => { const r = path.resolve(p); if (r !== ROOT && !r.startsWith(ROOT + path.sep)) throw new Error('root 밖 경로: ' + r); return r }
const P = (...xs) => inRoot(path.join(ROOT, ...xs))
const log = (s) => { const l = `${new Date().toISOString()} ${LIVE ? '' : '[dry] '}${s}`; console.log(l); try { fs.mkdirSync(ROOT, { recursive: true }); fs.appendFileSync(P('_mailbox.log'), l + '\n') } catch { /* 로그 실패로 멈추지 않는다 */ } }

// 요청 → 파이프라인 --company 값. 지원하지 않는 모양은 추측하지 않고 실패로 돌린다.
export function toCompanyArg(req, runDir) {
  if (Array.isArray(req.urls)) {
    const urls = req.urls
    if (!urls.length || !urls.every((u) => typeof u === 'string' && /^https?:\/\/[^\s,]+$/.test(u))) throw new Error('unsupported request shape: urls 는 쉼표·공백 없는 http(s) 주소 배열이어야 한다')
    return urls.join(',') // 파이프라인은 주소 목록을 "한 회사의 공개 화면들"로 본다
  }
  if (req.ledger && typeof req.ledger === 'object') {
    const f = inRoot(path.join(runDir, 'request-ledger.json'))
    fs.writeFileSync(f, JSON.stringify(req.ledger, null, 1))
    return f
  }
  throw new Error('unsupported request shape: { batch_id, urls: [...] } 또는 { batch_id, ledger: {...}|[...] } 만 받는다')
}

function claimed(id) {
  return [`${id}.running`, `${id}.failed`, `solution_material_${id}.md`, `solution_material_${id}.json`, path.join('_processed', `${id}.json`)].find((f) => fs.existsSync(P(f)))
}

function fail(id, reason) {
  if (!LIVE) return log(`${id} 실행하면 실패할 요청 — ${reason}`) // 드라이런은 아무것도 쓰지 않는다(로그만)
  fs.writeFileSync(P(`${id}.failed`), reason + '\n')
  fs.mkdirSync(P('_processed'), { recursive: true }); fs.writeFileSync(P('_processed', `${id}.json`), JSON.stringify({ status: 'failed', at: new Date().toISOString() }))
  log(`${id} 실패 — ${reason}`)
}

function runOne(id, file) {
  const st = fs.statSync(file)
  if (st.size > MAX_BYTES) return fail(id, `요청 파일이 1MB 를 넘는다(${st.size} 바이트)`)
  let req
  try { req = JSON.parse(fs.readFileSync(file, 'utf8')) } catch (e) { return fail(id, 'JSON 파싱 실패: ' + e.message) }
  if (req?.batch_id !== id) return fail(id, `batch_id(${JSON.stringify(req?.batch_id)}) 가 파일 이름(${id})과 다르다`)
  if (!LIVE) { const shape = Array.isArray(req.urls) ? `urls ${req.urls.length}개` : req.ledger ? 'ledger' : '지원 안 하는 모양'; log(`${id} 실행 예정(${shape}) — ${JSON.stringify(CMD)} cwd=${PIPE_CWD}`); return }
  const runDir = P('_runs', id)
  fs.writeFileSync(P(`${id}.running`), new Date().toISOString() + '\n')
  try {
    fs.mkdirSync(runDir, { recursive: true })
    const company = toCompanyArg(req, runDir)
    const out = fs.openSync(path.join(runDir, 'stdout.log'), 'a')
    const env = Object.fromEntries(ENV_KEYS.filter((k) => process.env[k] !== undefined).map((k) => [k, process.env[k]]))
    log(`${id} 시작`)
    const r = spawnSync(CMD[0], [...CMD.slice(1), '--company', company, '--out', runDir], { cwd: PIPE_CWD, env, stdio: ['ignore', out, out], timeout: TIMEOUT_MS, windowsHide: true })
    fs.closeSync(out)
    if (r.error?.code === 'ETIMEDOUT' || r.signal) throw new Error(`시간 초과(${TIMEOUT_MS / 60000}분) 또는 신호 ${r.signal ?? ''} — _runs/${id}/stdout.log 참고`)
    if (r.error) throw new Error('명령 실행 실패: ' + r.error.code)
    if (r.status !== 0) throw new Error(`파이프라인 종료 코드 ${r.status} — _runs/${id}/stdout.log 참고`)
    // 종료 코드 0 만으로 성공이라 하지 않는다(§7.1) — 산출물이 실제로 있어야 한다.
    const sheet = path.join(runDir, 'review-sheet.md'), results = path.join(runDir, 'results.json')
    if (!fs.existsSync(sheet) || !fs.existsSync(results)) throw new Error('파이프라인은 0 으로 끝났지만 review-sheet.md/results.json 이 없다')
    JSON.parse(fs.readFileSync(results, 'utf8'))
    fs.copyFileSync(results, P(`solution_material_${id}.json`))
    fs.copyFileSync(sheet, P(`solution_material_${id}.md`))
    fs.mkdirSync(P('_processed'), { recursive: true }); fs.writeFileSync(P('_processed', `${id}.json`), JSON.stringify({ status: 'ok', at: new Date().toISOString() }))
    log(`${id} 완료`)
  } catch (e) {
    fail(id, String(e.message).slice(0, 500))
  } finally {
    fs.rmSync(P(`${id}.running`), { force: true })
  }
}

function main() {
  const reqDir = P('requests')
  if (!fs.existsSync(reqDir)) { log('requests 폴더 없음 — 할 일 없음'); return }
  // 겹친 실행 방지. ponytail: 전역 잠금 하나 — 오래된 잠금(시간 초과 + 10분)은 죽은 실행으로 보고 치운다.
  const lock = P('_mailbox.lock')
  if (LIVE) {
    try { fs.writeFileSync(lock, String(process.pid), { flag: 'wx' }) } catch {
      if (Date.now() - fs.statSync(lock).mtimeMs < TIMEOUT_MS + 600_000) { log('다른 실행이 잠금을 쥐고 있다 — 이번 회차 건너뜀'); return }
      log('오래된 잠금을 치우고 진행'); fs.writeFileSync(lock, String(process.pid))
    }
  }
  try {
    for (const name of fs.readdirSync(reqDir).filter((n) => n.endsWith('.json')).sort()) {
      const id = name.slice(0, -5)
      if (!ID_RE.test(id)) { log(`건너뜀: 허용 안 되는 batch_id 파일 이름 ${JSON.stringify(name).slice(0, 80)}`); continue }
      const file = path.join(reqDir, name)
      if (fs.lstatSync(file).isSymbolicLink()) { log(`건너뜀: ${id} 는 링크 파일`); continue }
      const seen = claimed(id); if (seen) continue // 같은 요청은 두 번 돌지 않는다(.running·.failed·결과·처리 표시 중 하나라도 있으면)
      runOne(id, file)
    }
  } finally { if (LIVE) fs.rmSync(lock, { force: true }) }
}

if (!process.env.SOLUTION_MAILBOX_NO_MAIN) main()
