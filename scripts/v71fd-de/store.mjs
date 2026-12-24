// v71fe — 단계 D·E 를 Actions 에서 돌리기 위한 비공개 버킷 입출력 + 상태·합치기·보고.
// 키는 환경변수로만 읽는다(SUPABASE_SERVICE_ROLE_KEY, NEXT_PUBLIC_SUPABASE_URL 또는 SUPABASE_URL). 값·원문은 출력하지 않는다 — 파일 이름·바이트·건수만.
//   node store.mjs manifest                 묶음 파일 sha256 목록(키 불필요) → OUT/bundle-manifest.json
//   node store.mjs init-bucket              비공개 버킷 만들기(public=false). 이미 있으면 public 이 아닌지만 확인
//   node store.mjs push-bundle              PC → 버킷: in/ 원문 묶음 + MANIFEST, out/ 지금까지의 d-full.jsonl·ledger.jsonl
//   node store.mjs pull <in|out|plan|all>   버킷 → V71FD_HOME 아래 PC 와 같은 자리(in 은 sha256 대조, 다르면 실패)
//   node store.mjs push-out [tag]           OUT 의 결과 파일(d-full*·ledger*·errors*·review-full*·e-full*·halt*) → out/
//                                          tag(예: .shard-0)를 주면 이름에 그 꼬리표가 든 파일만(조각이 남의 조각 파일을 옛 내용으로 덮지 않게)
//   node store.mjs status                   남은 건수 JSON(원문 없음)
//   node store.mjs merge                    out 조각 d-full.shard-*.jsonl + d-full.jsonl → d-full.jsonl(id 중복 제거, 앞선 것 유지)
//   node store.mjs plan | after           워크플로 판단(환경변수 입력 → GITHUB_OUTPUT 줄). 아래 decide/after 참고
//   node store.mjs report                   끝 보고용 집계 JSON(칸별 채움·scene·stage·검수·쌍·비용)
//   node store.mjs rm-originals             버킷 in/ 삭제(결과 out/ 는 남긴다). 남헌에게 알린 뒤에만
//   node store.mjs selftest
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import { HOME, OUT, readJsonl, spent } from './lib.mjs'

const BUCKET = process.env.V71FD_BUCKET ?? 'v71fd-de-private'
// 버킷 키 → HOME 기준 자리. lib.mjs 가 읽는 자리와 같다.
export const IN = {
  'in/card_pool_v2.c6e9f9b891c9afa6.jsonl': 'sa-private/v71fd/freeze/card_pool_v2.c6e9f9b891c9afa6.jsonl',
  'in/order-1.json': 'sa-private/v71fd/de/order-1.json',
  'in/order-2.json': 'sa-private/v71fd/de/order-2.json',
  'in/order-3.json': 'sa-private/v71fd/de/order-3.json',
  'in/starterstory_stories_3314.jsonl.gz': 'sa-private/ground/starterstory/starterstory_stories_3314.jsonl.gz',
  'in/docs-nl.jsonl': 'sa-private/v71fd-c/out/docs-nl.jsonl',
  'in/docs-feed.jsonl': 'sa-private/v71fd-c/out/docs-feed.jsonl',
  'in/docs-failory.jsonl': 'sa-private/v71fd-c/out/docs-failory.jsonl',
  'in/docs-cb.jsonl': 'sa-private/v71fd-c/out/docs-cb.jsonl',
  'in/story-label-v1_sonnet.jsonl': 'Desktop/Cowork/SolutionArchive/reports/2026-11-18/story-label-v1_sonnet.jsonl',
  'in/story-label-p4a_sonnet.jsonl': 'Desktop/Cowork/SolutionArchive/reports/2026-11-18/story-label-p4a_sonnet.jsonl',
  'in/pairs-v2pool.jsonl': 'sa-private/v71fd/de/pairs-v2pool.jsonl',
}
export const ORDERS = [1, 2, 3].map((k) => `in/order-${k}.json`)
// out/ 에 올리는 결과 파일 = OUT 바로 아래 이 이름들(원문 묶음은 여기 안 걸린다)
export const isResult = (f) => /^(d-full(\.shard-\d+)?\.jsonl|ledger.*\.jsonl|errors.*\.jsonl|review-full-opus(\.acc\.json|\.jsonl)|e-full-.*\.jsonl|halt.*\.json|cli-decision\.json)$/.test(f)
const local = (rel) => HOME + rel
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex')

function api(p, init = {}) {
  const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, ''), key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) { console.error('키 없음: SUPABASE_SERVICE_ROLE_KEY·NEXT_PUBLIC_SUPABASE_URL'); process.exit(2) }
  return fetch(url + '/storage/v1' + p, { ...init, headers: { Authorization: 'Bearer ' + key, apikey: key, ...(init.headers ?? {}) } })
}
async function ok(r, what) { if (!r.ok) { const t = (await r.text()).slice(0, 120); throw new Error(`${what} HTTP ${r.status} ${t}`) } return r }
const enc = (k) => k.split('/').map(encodeURIComponent).join('/')
export async function put(key, file) {
  const body = fs.readFileSync(file)
  await ok(await api(`/object/${BUCKET}/${enc(key)}`, { method: 'POST', headers: { 'x-upsert': 'true', 'content-type': 'application/octet-stream' }, body }), 'put ' + key)
  return body.length
}
export async function get(key, file) {
  const r = await api(`/object/${BUCKET}/${enc(key)}`)
  if (r.status === 400 || r.status === 404) return null // 없음(첫 실행의 조각 파일 등)
  const buf = Buffer.from(await (await ok(r, 'get ' + key)).arrayBuffer())
  fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, buf)
  return buf
}
async function list(prefix) {
  const r = await ok(await api(`/object/list/${BUCKET}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prefix, limit: 1000 }) }), 'list ' + prefix)
  return (await r.json()).filter((x) => x.id).map((x) => prefix + x.name)
}

// 상태: 순서 파일의 카드 id 중 결과 파일 어디에도 없는 것 = 남은 D. 쌍 중 두 모델 판정이 다 있는 것 = 끝난 E.
export function status() {
  const orders = [1, 2, 3].map((k) => JSON.parse(fs.readFileSync(OUT + `order-${k}.json`, 'utf8')).ids)
  const dfiles = fs.readdirSync(OUT).filter((f) => /^d-full(\.shard-\d+)?\.jsonl$/.test(f))
  const done = new Set(dfiles.flatMap((f) => readJsonl(OUT + f).map((x) => x.id)))
  const total = orders.reduce((s, o) => s + o.length, 0), left = orders.map((o) => o.filter((id) => !done.has(id)).length)
  const shards = Object.fromEntries(dfiles.map((f) => [f, readJsonl(OUT + f).length]))
  const pairs = fs.existsSync(OUT + 'pairs-v2pool.jsonl') ? readJsonl(OUT + 'pairs-v2pool.jsonl').map((p) => p.pair_id) : []
  const S = new Set(readJsonl(OUT + 'e-full-sonnet.jsonl').map((x) => x.pair_id)), O = new Set(readJsonl(OUT + 'e-full-opus.jsonl').map((x) => x.pair_id))
  const errs = fs.readdirSync(OUT).filter((f) => /^errors.*\.jsonl$/.test(f)).reduce((s, f) => s + readJsonl(OUT + f).length, 0)
  return { total, done: total - left.reduce((a, b) => a + b, 0), d_left: left.reduce((a, b) => a + b, 0), d_left_by_order: left, shards, reviewed: fs.existsSync(OUT + 'review-full-opus.acc.json'), e_total: pairs.length, e_left: pairs.length ? pairs.filter((id) => !(S.has(id) && O.has(id))).length : null, errors: errs, usd: Math.round(spent() * 100) / 100 }
}

export function mergeRows(files) {
  const seen = new Set(), rows = []
  for (const f of files) for (const x of readJsonl(f)) if (!seen.has(x.id)) { seen.add(x.id); rows.push(x) }
  return rows
}

export function report() {
  const d = readJsonl(OUT + 'd-full.jsonl'), F = ['goal', 'method', 'result', 'industry', 'size', 'context', 'why', 'works_if', 'fails_if', 'stage', 'scene']
  const fill = Object.fromEntries(F.map((f) => { const c = { 인용: 0, '원문 없음': 0, 추론: 0, 기타: 0 }; for (const x of d) { const s = x.status?.[f] ?? '원문 없음'; c[s === '인용' ? '인용' : s === '원문 없음' ? '원문 없음' : /추론/.test(s) ? '추론' : '기타']++ } return [f, Object.fromEntries(Object.entries(c).map(([k, v]) => [k, d.length ? Math.round((1000 * v) / d.length) / 10 : 0]))] }))
  const stage = {}; for (const x of d) { const v = x.stage?.v ?? 'null'; stage[v] = (stage[v] ?? 0) + 1 }
  const acc = fs.existsSync(OUT + 'review-full-opus.acc.json') ? JSON.parse(fs.readFileSync(OUT + 'review-full-opus.acc.json', 'utf8')) : null
  const below80 = acc ? Object.entries(acc.acc).filter(([, v]) => v.pct != null && v.pct < 80).map(([k, v]) => `${k} ${v.pct}`) : null
  return { cards: d.length, fill_pct: fill, scene_cards: d.filter((x) => x.scene).length, stage, review: acc && { n: acc.n, pct: Object.fromEntries(Object.entries(acc.acc).map(([k, v]) => [k, v.pct])), below80 }, verified: readJsonl(OUT + 'e-full-verified.jsonl').length, hold: readJsonl(OUT + 'e-full-hold.jsonl').length, usd: Math.round(spent() * 100) / 100 }
}

// 이번 실행에서 할 일. 진척 없음(직전 실행 시작 때와 남은 수가 같음)이면 그 단계는 더 돌려도 안 줄어드는 것(원문 없음·모델이 id 를 빠뜨림)으로 보고 넘어간다.
export function decide(st, { stop = false, chain = 0, maxChain = Number(process.env.V71FD_MAX_CHAIN || 8), prevD = '', prevE = '', shards = 3 } = {}) {
  const n = Math.max(1, Math.min(3, Number(shards) || 3)), base = { n, matrix: JSON.stringify([...Array(n).keys()]), d_left: st.d_left, e_left: st.e_left ?? 0 }
  if (stop) return { ...base, phase: 'done', why: 'stopped' }
  if (chain >= maxChain) return { ...base, phase: 'done', why: 'chain-max' }
  if (st.d_left > 0 && String(st.d_left) !== String(prevD)) return { ...base, phase: 'D', why: 'd-left' }
  if (st.e_left > 0 && String(st.e_left) !== String(prevE)) return { ...base, phase: 'E', why: st.d_left > 0 ? 'd-stalled' : 'd-done' }
  return { ...base, phase: 'done', why: st.d_left > 0 || st.e_left > 0 ? 'stalled' : 'complete' }
}
// 실행이 끝난 뒤: 다음 실행을 걸지. rcs = 이번 실행 조각·E 의 종료 코드(3 = 사용 한도 30분 연속, 4 = 비용 상한).
// 한도로 멈췄으면 1시간 쉬고 다시 걸되 "진척 없음" 판정은 하지 않는다(prev 비움).
export function after({ phase, d_left, e_left, now_left = null, usd = 0, cap = 300 }, rcs) {
  if (phase === 'done') return { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: 'done' }
  if (phase !== 'done' && now_left != null && Number(now_left) >= Number(phase === 'D' ? d_left : e_left)) return { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: 'no-new' } // 남헌 12/17: 새 결과 0장이면 연쇄 중단
  if (rcs.includes(4) || Number(usd) >= Number(cap)) return { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: 'cap' }
  if (rcs.includes(3)) return { dispatch: true, sleep: 3600, prev_d_left: '', prev_e_left: '', why: 'limit' }
  return { dispatch: true, sleep: 0, prev_d_left: phase === 'D' ? String(d_left) : '', prev_e_left: phase === 'E' ? String(e_left) : '', why: 'more' }
}
// v71fg(12/24): 비용은 멈춤 사유가 아니다 — 기록만. 장당 단가 = D 추출 장부 비용 ÷ 그 시간 창에 나온 카드 수(호출은 이야기 단위라 시간 창으로 맞춘다).
// 이번 실행 = d_at ≥ t0 인 카드, 직전 1,000장 = t0 이전 마지막 1,000장. 이번 장당 > 직전 평균 × 2 면 flag(멈추지 않음, 보고용).
export function unitCost(ledger, dRows, t0) {
  const L = ledger.filter((x) => /^D-extract/.test(x.stage ?? '')), sum = (a) => a.reduce((s, x) => s + (Number(x.usd) || 0), 0)
  const usd = sum(L), n = dRows.length, r = (v) => (v == null ? null : Math.round(v * 10000) / 10000)
  const before = dRows.filter((x) => !t0 || (x.d_at ?? '') < t0).sort((a, b) => ((a.d_at ?? '') < (b.d_at ?? '') ? -1 : 1)), now = t0 ? dRows.filter((x) => (x.d_at ?? '') >= t0) : []
  const prev = before.slice(-1000), p0 = prev[0]?.d_at ?? ''
  const prevAvg = prev.length ? sum(L.filter((x) => x.at >= p0 && (!t0 || x.at < t0))) / prev.length : null
  const runAvg = now.length ? sum(L.filter((x) => x.at >= t0)) / now.length : null
  return { usd: r(usd), n, avg: n ? r(usd / n) : null, run_n: now.length, run_avg: r(runAvg), prev_avg: r(prevAvg), flag: runAvg != null && prevAvg ? runAvg > 2 * prevAvg : false }
}
// v71fg-2(12/24, B안): D 끝, E 직전에 같은 8장을 두 CLI 버전으로 뽑아 비교. 숫자만(원문·인용 없음).
// 칸 채움 = 11칸 × 카드 전체에서 인용 / 원문 없음 / 추론 비율(%).
export function cliSummary(ledger, rows) {
  const F = ['goal', 'method', 'result', 'industry', 'size', 'context', 'why', 'works_if', 'fails_if', 'stage', 'scene'], c = { 인용: 0, '원문 없음': 0, 추론: 0, 기타: 0 }
  for (const x of rows) for (const f of F) { const s = x.status?.[f] ?? '원문 없음'; c[s === '인용' ? '인용' : s === '원문 없음' ? '원문 없음' : /추론/.test(s) ? '추론' : '기타']++ }
  const cells = rows.length * F.length, r4 = (v) => Math.round(v * 10000) / 10000
  const usd = ledger.reduce((s, x) => s + (Number(x.usd) || 0), 0), out = ledger.reduce((s, x) => s + Object.values(x.tok ?? {}).reduce((a, t) => a + (Number(t[1]) || 0), 0), 0)
  return { calls: ledger.length, usd: r4(usd), usd_per_call: ledger.length ? r4(usd / ledger.length) : null, out_tok_per_call: ledger.length ? Math.round(out / ledger.length) : null, models: [...new Set(ledger.flatMap((x) => Object.keys(x.tok ?? {})))], rows: rows.length, fill: Object.fromEntries(Object.entries(c).map(([k, v]) => [k, cells ? Math.round((1000 * v) / cells) / 10 : 0])) }
}
// 판정: 새 버전이 칸 채움 같거나 나음(인용 % 가 tol 포인트 넘게 안 떨어지고 원문 없음 % 가 tol 넘게 안 늘고 카드 수가 안 줄음) + 호출당 비용이 줄면 새 버전. 아니면(실패 포함) 옛 버전.
// ponytail: 8장 표본이라 tol 2포인트(≈ 88칸 중 2칸)는 잡음 허용치. 표본을 늘리면 줄인다(V71FD_CLI_TOL).
export function cliVerdict(a, b, { oldV, newV, tol = 2 }) {
  const fillOk = b.rows >= a.rows && b.rows > 0 && b.fill['인용'] >= a.fill['인용'] - tol && b.fill['원문 없음'] <= a.fill['원문 없음'] + tol
  const costOk = b.usd_per_call != null && a.usd_per_call != null && b.usd_per_call < a.usd_per_call
  const r = a.out_tok_per_call && b.out_tok_per_call != null ? b.out_tok_per_call / a.out_tok_per_call : null
  return { version: fillOk && costOk ? newV : oldV, prev: oldV, fillOk, costOk, out_tok_ratio: r == null ? null : Math.round(r * 100) / 100,
    hypothesis: r == null ? '판정 불가' : r <= 0.7 ? '맞음(출력 토큰 30% 이상 감소)' : r >= 0.9 ? '틀림(출력 토큰 차이 10% 미만)' : '부분(출력 토큰 10~30% 감소)' }
}
const kv = (o) => Object.entries(o).map(([k, v]) => `${k}=${v}`).join('\n')

const [cmd, arg] = process.argv.slice(2)
const E = process.env
if (cmd === 'plan') console.log(kv(decide(status(), { stop: E.V71FD_DE_STOP === '1', chain: Number(E.CHAIN || 0), prevD: E.PREV_D_LEFT ?? '', prevE: E.PREV_E_LEFT ?? '', shards: E.SHARDS })))
if (cmd === 'after') {
  // 이번 실행(GITHUB_RUN_ID)이 남긴 halt*.json 의 종료 코드만 본다
  const rcs = fs.readdirSync(OUT).filter((f) => /^halt.*\.json$/.test(f)).map((f) => JSON.parse(fs.readFileSync(OUT + f, 'utf8'))).filter((h) => String(h.run_id) === String(E.GITHUB_RUN_ID)).map((h) => Number(h.rc))
  const st = status(), a = after({ phase: E.PHASE, d_left: E.D_LEFT, e_left: E.E_LEFT, now_left: E.PHASE === 'D' ? st.d_left : st.e_left, usd: st.usd, cap: E.V71FD_DE_CAP || 300 }, rcs)
  const ledger = fs.readdirSync(OUT).filter((f) => /^ledger.*\.jsonl$/.test(f)).flatMap((f) => readJsonl(OUT + f))
  const dRows = mergeRows(fs.readdirSync(OUT).filter((f) => /^d-full(\.shard-\d+)?\.jsonl$/.test(f)).map((f) => OUT + f)), u = unitCost(ledger, dRows, E.RUN_T0 || '')
  const cost = ` · D 장당 평균 $${u.avg} · 이번 실행 ${u.run_n}장 장당 $${u.run_avg ?? '-'}(직전 1,000장 $${u.prev_avg ?? '-'})${u.flag ? ' · ⚠ 이번 장당 단가가 직전 1,000장 평균의 2배 초과(멈추지 않음, 보고용)' : ''}`
  const line = `누적 ${st.done}/${st.total} · 조각별 ${Object.entries(st.shards).map(([f, n]) => (f.match(/shard-(\d+)/)?.[0] ?? 'pc') + ' ' + n).join(' / ')} · E ${st.e_total - (st.e_left ?? st.e_total)}/${st.e_total} · 실패(누적 오류 줄) ${st.errors} · 누적 $${st.usd} · 이번 단계 ${E.PHASE} 종료코드 [${rcs.join(',')}] · 다음 실행 ${a.dispatch ? (a.sleep ? '예(1시간 뒤, 한도)' : '예') : '아니오(' + a.why + ')'}` + cost
  // v71fg-2: D 끝 시점 한 줄에 칸별 검수(첫 E 실행이 검수한다)와 E 에 쓴 CLI 버전
  const acc = fs.existsSync(OUT + 'review-full-opus.acc.json') ? JSON.parse(fs.readFileSync(OUT + 'review-full-opus.acc.json', 'utf8')) : null
  const cd = fs.existsSync(OUT + 'cli-decision.json') ? JSON.parse(fs.readFileSync(OUT + 'cli-decision.json', 'utf8')) : null
  const rev = acc ? ` · Opus 검수 ${acc.n}장 칸별 정확도 ${Object.entries(acc.acc).map(([k, v]) => `${k} ${v.pct ?? '-'}`).join(' ')}` : ''
  const cli = cd ? ` · E CLI ${cd.verdict.version}(전 ${cd.verdict.prev}, 호출당 $${cd.a.usd_per_call}→$${cd.b.usd_per_call}, 출력 토큰 ×${cd.verdict.out_tok_ratio}, 인용 ${cd.a.fill['인용']}→${cd.b.fill['인용']}%, 원문 없음 ${cd.a.fill['원문 없음']}→${cd.b.fill['원문 없음']}%, 추론 ${cd.a.fill['추론']}→${cd.b.fill['추론']}%, 원인 추정 ${cd.verdict.hypothesis})` : ''
  console.log(kv({ ...a, line: line + rev + cli }))
}
if (cmd === 'manifest') {
  const m = Object.fromEntries(Object.entries(IN).map(([k, rel]) => { const b = fs.readFileSync(local(rel)); return [k, { sha256: sha256(b), bytes: b.length }] }))
  fs.writeFileSync(OUT + 'bundle-manifest.json', JSON.stringify(m, null, 1))
  for (const [k, v] of Object.entries(m)) console.log(v.sha256, v.bytes, k)
}
if (cmd === 'init-bucket') {
  const r = await api('/bucket/' + BUCKET)
  if (r.ok) { const b = await r.json(); if (b.public) { console.error('버킷이 공개다 — 멈춤'); process.exit(1) } console.log('버킷 있음(비공개)', BUCKET) }
  else { await ok(await api('/bucket', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: BUCKET, name: BUCKET, public: false }) }), 'create bucket'); console.log('버킷 만듦(비공개)', BUCKET) }
  // 익명으로 못 읽는지 확인(공개 URL 이 404/400 이어야 한다)
  const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL).replace(/\/$/, '')
  const anon = await fetch(`${url}/storage/v1/object/public/${BUCKET}/in/MANIFEST.json`); console.log('익명 공개 URL', anon.status, anon.ok ? '읽힘 — 문제' : '막힘')
}
if (cmd === 'push-bundle') {
  const m = {}
  for (const [k, rel] of Object.entries(IN)) { const b = fs.readFileSync(local(rel)); m[k] = { sha256: sha256(b), bytes: b.length }; await put(k, local(rel)); console.log('올림', k, b.length) }
  fs.writeFileSync(OUT + 'bundle-manifest.json', JSON.stringify(m, null, 1)); await put('in/MANIFEST.json', OUT + 'bundle-manifest.json')
  for (const f of ['d-full.jsonl', 'ledger.jsonl']) console.log('올림', 'out/' + f, await put('out/' + f, OUT + f))
}
if (cmd === 'pull') {
  const want = arg ?? 'all'
  if (want === 'in' || want === 'all' || want === 'plan') {
    const m = JSON.parse((await get('in/MANIFEST.json', OUT + 'bundle-manifest.json')).toString())
    for (const [k, rel] of Object.entries(IN)) {
      if (want === 'plan' && !ORDERS.includes(k) && k !== 'in/pairs-v2pool.jsonl') continue
      const b = await get(k, local(rel)); if (!b) throw new Error('없음 ' + k)
      if (sha256(b) !== m[k].sha256) throw new Error('sha256 불일치 ' + k)
    }
    console.log('in 받음·대조 통과', want)
  }
  if (want === 'out' || want === 'all' || want === 'plan') {
    let n = 0; for (const k of await list('out/')) if (isResult(k.slice(4))) { await get(k, OUT + k.slice(4)); n++ }
    console.log('out 받음', n)
  }
}
if (cmd === 'push-out') {
  let n = 0; for (const f of fs.readdirSync(OUT)) if (isResult(f) && (!arg || arg.split(',').some((t) => f.includes(t)))) { await put('out/' + f, OUT + f); n++ }
  console.log('out 올림', n, new Date().toISOString())
}
if (cmd === 'status') console.log(JSON.stringify(status()))
if (cmd === 'merge') {
  const files = ['d-full.jsonl', ...fs.readdirSync(OUT).filter((f) => /^d-full\.shard-\d+\.jsonl$/.test(f)).sort()].map((f) => OUT + f)
  const rows = mergeRows(files); fs.writeFileSync(OUT + 'd-full.jsonl', rows.map((x) => JSON.stringify(x)).join('\n') + '\n')
  console.log('합침', rows.length, '파일', files.length)
}
if (cmd === 'report') console.log(JSON.stringify({ ...report(), cli: fs.existsSync(OUT + 'cli-decision.json') ? JSON.parse(fs.readFileSync(OUT + 'cli-decision.json', 'utf8')).verdict : null }))
// node store.mjs cli-verdict <진단 폴더>  — 그 폴더의 ledger.cliA/B.jsonl·cliA/B.jsonl(A=OLD_V, B=NEW_V) → OUT/cli-decision.json + 같은 JSON 한 줄 출력(숫자만)
if (cmd === 'cli-verdict') {
  const d = arg.replace(/\/?$/, '/'), s = (t) => cliSummary(readJsonl(d + `ledger.cli${t}.jsonl`), readJsonl(d + `cli${t}.jsonl`))
  const a = s('A'), b = s('B'), dec = { at: new Date().toISOString(), old: E.OLD_V, new: E.NEW_V, a, b, verdict: cliVerdict(a, b, { oldV: E.OLD_V, newV: E.NEW_V, tol: Number(E.V71FD_CLI_TOL || 2) }) }
  fs.writeFileSync(OUT + 'cli-decision.json', JSON.stringify(dec, null, 1)); console.log(JSON.stringify(dec))
}
if (cmd === 'rm-originals') {
  const keys = [...Object.keys(IN), 'in/MANIFEST.json']
  await ok(await api(`/object/${BUCKET}`, { method: 'DELETE', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prefixes: keys }) }), 'delete')
  console.log('지움 in/', keys.length, '— out/ 는 남김')
}
if (cmd === 'selftest') {
  for (const f of ['d-full.jsonl', 'd-full.shard-2.jsonl', 'ledger.shard-0.jsonl', 'errors.e.jsonl', 'e-full-opus.jsonl', 'review-full-opus.acc.json', 'halt.shard-1.json']) assert.ok(isResult(f), f)
  for (const f of ['order-1.json', 'pairs-v2pool.jsonl', 'card_pool_v2.c6e9f9b891c9afa6.jsonl', 'docs-nl.jsonl', 'bundle-manifest.json', 'pilot5-haiku.jsonl']) assert.ok(!isResult(f), f)
  const dir = fs.mkdtempSync(path.join(process.env.TMPDIR ?? process.env.TEMP ?? '/tmp', 'v71fe-'))
  fs.writeFileSync(dir + '/a', '{"id":"x","v":1}\n{"id":"y"}\n'); fs.writeFileSync(dir + '/b', '{"id":"x","v":2}\n{"id":"z"}\n')
  const r = mergeRows([dir + '/a', dir + '/b']); assert.deepEqual(r.map((x) => x.id), ['x', 'y', 'z']); assert.equal(r[0].v, 1)
  fs.rmSync(dir, { recursive: true })
  const st = (d, e) => ({ d_left: d, e_left: e })
  assert.equal(decide(st(100, 1864)).phase, 'D'); assert.equal(decide(st(100, 1864), { prevD: '100' }).phase, 'E') // D 진척 없음 → E
  assert.equal(decide(st(0, 1864)).phase, 'E'); assert.equal(decide(st(0, 5), { prevE: '5' }).phase, 'done'); assert.equal(decide(st(0, 0)).why, 'complete')
  assert.equal(decide(st(100, 1864), { stop: true }).phase, 'done'); assert.equal(decide(st(100, 1864), { chain: 8, maxChain: 8 }).phase, 'done'); assert.equal(decide(st(100, 1864), { chain: 7, maxChain: 8 }).phase, 'D'); assert.equal(decide(st(1, 1), { shards: '1' }).matrix, '[0]')
  assert.deepEqual(after({ phase: 'D', d_left: 100 }, [5, 0, 5]), { dispatch: true, sleep: 0, prev_d_left: '100', prev_e_left: '', why: 'more' })
  assert.equal(after({ phase: 'D', d_left: 100 }, [3, 5]).sleep, 3600); assert.equal(after({ phase: 'D', d_left: 100 }, [3]).prev_d_left, '')
  assert.equal(after({ phase: 'E', e_left: 9 }, [4]).dispatch, false); assert.equal(after({ phase: 'D', d_left: 100, now_left: 100 }, []).why, 'no-new'); assert.equal(after({ phase: 'D', d_left: 100, now_left: 90, usd: 300 }, []).why, 'cap'); assert.equal(after({ phase: 'D', d_left: 100, now_left: 90 }, [3]).sleep, 3600); assert.equal(after({ phase: 'done' }, []).dispatch, false)
  // v71fg 장당 단가: 직전 1,000장 $0.1, 이번 2장 $1 → flag. 상한 Infinity 면 cap 으로 안 멈춘다
  const dr = Array.from({ length: 1002 }, (_, i) => ({ id: 'c' + i, d_at: i < 1000 ? '2026-12-19T00:' + String(i % 60).padStart(2, '0') : '2026-12-24T01:00' }))
  const lg = [{ stage: 'D-extract-d-v5', at: '2026-12-19T00:00', usd: 100 }, { stage: 'D-extract-d-v5', at: '2026-12-24T01:00', usd: 1 }, { stage: 'D-review', at: '2026-12-24T01:00', usd: 50 }]
  const uc = unitCost(lg, dr, '2026-12-24T00:00'); assert.equal(uc.prev_avg, 0.1); assert.equal(uc.run_avg, 0.5); assert.equal(uc.flag, true); assert.equal(uc.n, 1002)
  assert.equal(unitCost(lg, dr, '').flag, false)
  assert.equal(after({ phase: 'D', d_left: 100, now_left: 90, usd: 99999, cap: 'Infinity' }, []).why, 'more')
  // v71fg-2 CLI 판정: 채움 같고 비용 줄면 새 버전, 인용 3포인트 하락·카드 수 감소·B 실패면 옛 버전
  const L = (usd, out, n) => Array.from({ length: n }, () => ({ usd, tok: { m: [10, out, 0, 0, usd] } })), R = (q, n) => Array.from({ length: n }, (_, i) => ({ status: Object.fromEntries(['goal', 'method', 'result', 'industry', 'size', 'context', 'why', 'works_if', 'fails_if', 'stage', 'scene'].map((f, j) => [f, j < q ? '인용' : j === q ? '인용 불일치→추론' : '원문 없음'])) }))
  const ca = cliSummary(L(0.2, 1000, 4), R(6, 8)); assert.equal(ca.usd_per_call, 0.2); assert.equal(ca.out_tok_per_call, 1000); assert.equal(ca.fill['인용'], 54.5); assert.equal(ca.fill['추론'], 9.1)
  const o = { oldV: '2.1.251', newV: '2.1.358' }
  assert.equal(cliVerdict(ca, cliSummary(L(0.05, 200, 4), R(6, 8)), o).version, '2.1.358'); assert.match(cliVerdict(ca, cliSummary(L(0.05, 200, 4), R(6, 8)), o).hypothesis, /^맞음/)
  assert.equal(cliVerdict(ca, cliSummary(L(0.05, 200, 4), R(5, 8)), o).version, '2.1.251') // 인용 9포인트 하락
  assert.equal(cliVerdict(ca, cliSummary(L(0.05, 200, 4), R(6, 7)), o).version, '2.1.251') // 카드 수 감소
  assert.equal(cliVerdict(ca, cliSummary([], []), o).version, '2.1.251') // B 실패
  assert.equal(cliVerdict(ca, cliSummary(L(0.2, 1000, 4), R(6, 8)), o).version, '2.1.251'); assert.match(cliVerdict(ca, cliSummary(L(0.2, 1000, 4), R(6, 8)), o).hypothesis, /^틀림/) // 비용 그대로
  assert.ok(isResult('cli-decision.json'))
  console.log('selftest ok')
}
