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
import { HOME, OUT, readJsonl, spent, failCounts, sha, LIMIT } from './lib.mjs'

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
export const isResult = (f) => /^(d-full(\.shard-\d+)?\.jsonl|d-pairs\.jsonl|d-done\.json|ledger.*\.jsonl|errors.*\.jsonl|review-full-opus(\.acc\.json|\.jsonl)|e-full-.*\.jsonl|halt.*\.json|cli-decision\.json|fails.*\.jsonl|speed\.jsonl)$/.test(f)
const local = (rel) => HOME + rel
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex')

function api(p, init = {}) {
  const url = (process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').replace(/\/$/, ''), key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) { console.error('키 없음: SUPABASE_SERVICE_ROLE_KEY·NEXT_PUBLIC_SUPABASE_URL'); process.exit(2) }
  return fetch(url + '/storage/v1' + p, { ...init, headers: { Authorization: 'Bearer ' + key, apikey: key, ...(init.headers ?? {}) } })
}
async function ok(r, what) { if (!r.ok) { const t = (await r.text()).slice(0, 120); throw new Error(`${what} HTTP ${r.status} ${t}`) } return r }
const enc = (k) => k.split('/').map(encodeURIComponent).join('/')
// v71fi: 무료 플랜 파일 한도 50MB — 45MB 넘으면 <이름>.partNNN 으로 나눠 올린다(받을 때 이어 붙인다). 결과 파일은 덧붙이기만 해서 조각 수는 늘기만 한다.
const PART = Number(process.env.V71FD_PART_BYTES ?? 45 * 2 ** 20)
export const splitParts = (key, buf, max = PART) => (buf.length <= max ? [[key, buf]] : Array.from({ length: Math.ceil(buf.length / max) }, (_, i) => [`${key}.part${String(i).padStart(3, '0')}`, buf.subarray(i * max, (i + 1) * max)]))
export async function put(key, file) {
  const buf = fs.readFileSync(file)
  for (const [k, body] of splitParts(key, buf)) await ok(await api(`/object/${BUCKET}/${enc(k)}`, { method: 'POST', headers: { 'x-upsert': 'true', 'content-type': 'application/octet-stream' }, body }), 'put ' + k)
  return buf.length
}
// 올리는 순서: 멈춘 이유 → 오류 → 나머지. 합친 d-full.jsonl 은 올리지 않는다(버킷의 그 키는 PC 원본 조각이라 덮지 않는다).
export const pushList = (names, arg) => names.filter((f) => isResult(f) && f !== 'd-full.jsonl' && (!arg || arg.split(',').some((t) => f.includes(t)))).sort((a, b) => rank(a) - rank(b) || (a < b ? -1 : 1))
const rank = (f) => (/^halt/.test(f) ? 0 : /^errors/.test(f) ? 1 : 2)
// 버킷 out/ 키 목록 → 이름별 키(나눠 올린 것이 있으면 조각이 통째 파일보다 우선)
export function groupParts(keys) {
  const whole = new Map(), parts = new Map()
  for (const k of keys) { const m = k.match(/^(.*)\.part(\d{3})$/); if (m) (parts.get(m[1]) ?? parts.set(m[1], []).get(m[1])).push(k); else whole.set(k, [k]) }
  for (const [n, p] of parts) whole.set(n, p.sort())
  return whole
}
// D 가 끝난 뒤(d-done.json 있음)에는 큰 D 조각·오류·실패 파일을 다시 받지 않는다(전송량).
export const slimSkip = (name) => /^(d-full.*\.jsonl|errors.*\.jsonl|fails.*\.jsonl)$/.test(name)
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
  // v71fg-3: 빈 카드 = 본 D 남음(실패 기록 없음) / 재처리 남음(실패 1~2번) / 건너뜀(3번 이상)
  const fc = failCounts(), empty = [...new Set(orders.flat())].filter((id) => !done.has(id)), fresh_left = empty.filter((id) => !fc.has(id)).length, skipped = empty.filter((id) => (fc.get(id) ?? 0) >= 3).length
  const dPart = !dfiles.length && fs.existsSync(OUT + 'd-done.json') ? JSON.parse(fs.readFileSync(OUT + 'd-done.json', 'utf8')) : { fresh_left, retry_left: empty.length - fresh_left - skipped, skipped, total, done: total - left.reduce((a, b) => a + b, 0), d_left: left.reduce((a, b) => a + b, 0), d_left_by_order: left, shards }
  return { ...dPart, reviewed: fs.existsSync(OUT + 'review-full-opus.acc.json'), e_total: pairs.length, e_left: pairs.length ? pairs.filter((id) => !(S.has(id) && O.has(id))).length : null, errors: errs, usd: Math.round(spent() * 100) / 100 }
}

export function mergeRows(files) {
  const seen = new Set(), rows = []
  for (const f of files) for (const x of readJsonl(f)) if (!seen.has(x.id)) { seen.add(x.id); rows.push(x) }
  return rows
}

export function report() {
  const d = dAll(), F = ['goal', 'method', 'result', 'industry', 'size', 'context', 'why', 'works_if', 'fails_if', 'stage', 'scene']
  const fill = Object.fromEntries(F.map((f) => { const c = { 인용: 0, '원문 없음': 0, 추론: 0, 기타: 0 }; for (const x of d) { const s = x.status?.[f] ?? '원문 없음'; c[s === '인용' ? '인용' : s === '원문 없음' ? '원문 없음' : /추론/.test(s) ? '추론' : '기타']++ } return [f, Object.fromEntries(Object.entries(c).map(([k, v]) => [k, d.length ? Math.round((1000 * v) / d.length) / 10 : 0]))] }))
  const stage = {}; for (const x of d) { const v = x.stage?.v ?? 'null'; stage[v] = (stage[v] ?? 0) + 1 }
  const acc = fs.existsSync(OUT + 'review-full-opus.acc.json') ? JSON.parse(fs.readFileSync(OUT + 'review-full-opus.acc.json', 'utf8')) : null
  const below80 = acc ? Object.entries(acc.acc).filter(([, v]) => v.pct != null && v.pct < 80).map(([k, v]) => `${k} ${v.pct}`) : null
  return { cards: d.length, fill_pct: fill, scene_cards: d.filter((x) => x.scene).length, stage, review: acc && { n: acc.n, pct: Object.fromEntries(Object.entries(acc.acc).map(([k, v]) => [k, v.pct])), below80 }, verified: readJsonl(OUT + 'e-full-verified.jsonl').length, hold: readJsonl(OUT + 'e-full-hold.jsonl').length, usd: Math.round(spent() * 100) / 100 }
}

// 이번 실행에서 할 일. 진척 없음(직전 실행 시작 때와 남은 수가 같음)이면 그 단계는 더 돌려도 안 줄어드는 것(원문 없음·모델이 id 를 빠뜨림)으로 보고 넘어간다.
// v71fg-3: 조각 1~9(id 해시 % n 은 이야기 단위, 건너뛰기·합치기는 id 단위라 n 이 바뀌어도 중복·누락 없음 — selftest). shards='auto' 면 auto(=pickShards 결과)를 쓴다.
export function decide(st, { stop = false, chain = 0, maxChain = Number(process.env.V71FD_MAX_CHAIN || 8), prevD = '', prevE = '', shards = 3, auto = null } = {}) {
  const n = Math.max(1, Math.min(9, (shards === 'auto' ? auto?.n : Number(shards)) || 3)), base = { n, matrix: JSON.stringify([...Array(n).keys()]), d_left: st.d_left, e_left: st.e_left ?? 0, retry: '', shards_why: shards === 'auto' ? auto?.why ?? '-' : 'fixed' }
  if (stop) return { ...base, phase: 'done', why: 'stopped' }
  if (chain >= maxChain) return { ...base, phase: 'done', why: 'chain-max' }
  if (st.d_left > 0 && String(st.d_left) !== String(prevD)) {
    if ((st.fresh_left ?? st.d_left) > 0) return { ...base, phase: 'D', why: 'd-left' }
    if (st.retry_left > 0) return { ...base, phase: 'D', retry: '1', why: 'd-retry' } // 본 D 가 다 끝난 뒤에만 재처리
  }
  if (st.e_left > 0 && String(st.e_left) !== String(prevE)) return { ...base, phase: 'E', why: st.d_left > 0 ? 'd-stalled' : 'd-done' }
  return { ...base, phase: 'done', why: st.d_left > 0 || st.e_left > 0 ? 'stalled' : 'complete' }
}
// 실행이 끝난 뒤: 다음 실행을 걸지. rcs = 이번 실행 조각·E 의 종료 코드(3 = 사용 한도 30분 연속, 4 = 비용 상한).
// 한도로 멈췄으면 1시간 쉬고 다시 걸되 "진척 없음" 판정은 하지 않는다(prev 비움).
// v71fg-5(12/25): 한도(rc 3)로 0장 = "할 일 없음"이 아니다 → no-new 로 끊지 않고 1시간 쉰 뒤 다시 건다. 같은 이유 0장이 3번 연속이면(limitZero = 직전까지 연속 횟수) 멈춘다(무한 반복 금지).
export function after({ phase, d_left, e_left, now_left = null, usd = 0, cap = 300, exhausted = false, limitZero = 0 }, rcs) {
  if (phase === 'done') return { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: 'done' }
  const zero = now_left != null && Number(now_left) >= Number(phase === 'D' ? d_left : e_left)
  // v71fi: E 는 '새 카드 수'가 아니라 남은 쌍 수로 정한다. 남은 쌍이 있는데 0쌍인 실행이 3번 이어지면 이유를 적고 멈춘다.
  // 마감(rc 5, 야간 쉼 포함)으로 0쌍인 것은 고장이 아니라 연속 횟수에 안 넣는다(그대로 유지).
  if (phase === 'E' && zero) {
    const night = rcs.includes(5), n = Number(limitZero) + (night ? 0 : 1), why = rcs.includes(3) ? 'e-zero-limit' : night ? 'e-zero-deadline' : rcs.length ? 'e-zero-rc' + rcs.join('-') : 'e-zero-job-failed'
    return n >= 3 ? { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: why + '-3', limit_zero: n } : { dispatch: true, sleep: rcs.includes(3) ? 3600 : 600, prev_d_left: '', prev_e_left: '', why, limit_zero: n }
  }
  if (zero && rcs.includes(3) && !exhausted) return Number(limitZero) + 1 >= 3 ? { dispatch: false, sleep: 0, prev_d_left: '', prev_e_left: '', why: 'limit-zero-3', limit_zero: Number(limitZero) + 1 } : { dispatch: true, sleep: 3600, prev_d_left: '', prev_e_left: '', why: 'limit-zero', limit_zero: Number(limitZero) + 1 }
  // v71fg-3: D 새 결과 0장이어도 본 D·재처리가 다 끝났으면(남은 건 원문 없음·3번 실패) 연쇄를 멈추지 않고 E 로 넘긴다(다음 plan 이 prev_d_left 같음 → E, cli 게이트 거침)
  if (phase === 'D' && exhausted && now_left != null && Number(now_left) >= Number(d_left)) return { dispatch: true, sleep: 0, prev_d_left: String(now_left), prev_e_left: '', why: 'd-exhausted' }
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
// v71fg-3 속도 측정: 실행 창 [t0,t1) 의 낮 시간(UTC 17~22시 야간 휴식 제외) 정시 버킷마다 카드·한도 오류·전체 오류 줄 → 중앙값(일시 장애 한 시간에 안 흔들림).
const NIGHT = (h) => h >= 17 && h < 22, HR = 3600000
export function speedRow({ n, t0, t1, run_id = '' }, dRows, errs, ledger, { activeOnly = false } = {}) {
  const a = Math.ceil(Date.parse(t0) / HR) * HR, b = Math.floor(Date.parse(t1) / HR) * HR, B = []
  for (let h = a; h + HR <= b; h += HR) if (!NIGHT(new Date(h).getUTCHours())) B.push({ h, cards: 0, limit: 0, errs: 0 })
  const at = (t) => { const x = Date.parse(t); return B.find((k) => x >= k.h && x < k.h + HR) }
  for (const x of dRows) { const k = x.d_at && at(x.d_at); if (k) k.cards++ }
  for (const x of errs) { const k = x.at && at(x.at); if (k) { k.errs++; if (x.kind === 'limit') k.limit++ } }
  const use = activeOnly ? B.filter((k) => k.cards > 0) : B, med = (f) => { const v = use.map(f).sort((p, q) => p - q); return v.length ? v[v.length >> 1] : null }
  const lo = Date.parse(t0), hi = Date.parse(t1), inWin = (t) => { const x = Date.parse(t); return x >= lo && x < hi }
  const cn = dRows.filter((x) => x.d_at && inWin(x.d_at)).length, usd = ledger.filter((x) => /^D-extract/.test(x.stage ?? '') && x.at && inWin(x.at)).reduce((s, x) => s + (Number(x.usd) || 0), 0)
  return { run_id, n: Number(n), t0, t1, hours: use.length, cards_h: med((k) => k.cards), limit_h: med((k) => k.limit), err_h: med((k) => k.errs), cards: cn, usd_card: cn ? Math.round((usd / cn) * 10000) / 10000 : null }
}
// 조각 수 사다리 3 → 6 → 9. 첫 auto = 6(시험). 직전 실행이 한 칸 아래 기준보다 한도 오류/시간 또는 오류 줄/시간이 1.5배+2 를 넘으면 한 칸 내리고 그 칸은 다시 안 올린다.
// 기준 3조각 = speed 줄에 3이 없으면 base3(첫 측정 전 24시간 중 카드가 나온 낮 시간만). 측정 불가(낮 시간 0)면 그대로.
// ponytail: 문턱 1.5배+2 는 손으로 정한 값. 한 칸 내린 뒤 다시 올리려면 speed.jsonl 을 지우거나 리포 변수 V71FD_SHARDS 로 고정.
export const worse = (r, b) => !!(b && b.hours && r.hours) && (r.limit_h > b.limit_h * 1.5 + 2 || r.err_h > b.err_h * 1.5 + 2)
export function pickShards(rows, base3) {
  const L = [3, 6, 9], last = rows.at(-1)
  if (!last) return { n: 6, why: 'first-test-6' }
  const ref = (n) => rows.findLast((r) => r.n === n) ?? (n === 3 ? base3 : null)
  const bad = new Set(rows.filter((r) => L.indexOf(r.n) > 0 && worse(r, ref(L[L.indexOf(r.n) - 1]))).map((r) => r.n))
  const i = Math.max(0, L.indexOf(last.n))
  if (!last.hours) return { n: L[i], why: 'no-day-hours-stay' }
  if (i > 0 && worse(last, ref(L[i - 1]))) return { n: L[i - 1], why: 'worse-than-' + L[i - 1] + '-down' }
  if (L[i + 1] && !bad.has(L[i + 1])) return { n: L[i + 1], why: 'ok-up-' + L[i + 1] }
  return { n: L[i], why: 'stay' }
}
const kv = (o) => Object.entries(o).map(([k, v]) => `${k}=${v}`).join('\n')

const [cmd, arg] = process.argv.slice(2)
const E = process.env
const allOf = (re) => fs.readdirSync(OUT).filter((f) => re.test(f)).flatMap((f) => readJsonl(OUT + f))
const dAll = () => mergeRows(fs.readdirSync(OUT).filter((f) => /^d-full(\.shard-\d+)?\.jsonl$/.test(f)).map((f) => OUT + f))
function autoShards() {
  const rows = readJsonl(OUT + 'speed.jsonl').filter((r) => !r.retry), t = rows[0]?.t0 ?? new Date().toISOString()
  const base3 = rows.some((r) => r.n === 3) ? null : speedRow({ n: 3, t0: new Date(Date.parse(t) - 24 * HR).toISOString(), t1: t }, dAll(), allOf(/^errors.*\.jsonl$/), allOf(/^ledger.*\.jsonl$/), { activeOnly: true })
  return { ...pickShards(rows, base3), base3, last: rows.at(-1) ?? null }
}
if (cmd === 'plan') {
  const auto = E.SHARDS === 'auto' ? autoShards() : null
  if (auto) console.error('조각 판정', JSON.stringify({ n: auto.n, why: auto.why, last: auto.last, base3: auto.base3 })) // 숫자만(공개 로그)
  console.log(kv(decide(status(), { stop: E.V71FD_DE_STOP === '1', chain: Number(E.CHAIN || 0), prevD: E.PREV_D_LEFT ?? '', prevE: E.PREV_E_LEFT ?? '', shards: E.SHARDS, auto })))
}
// v71fg-3 오류 줄 분류(숫자만, 메시지 원문은 안 찍는다 — json 줄엔 모델 답 조각이 들어 있다).
// ① 한도(재시도로 회복) ② 모델 출력 파싱 ③ 같은 이야기 반복 실패(가로지르는 집계) ④ 네트워크·서버·GitHub ⑤ 그 밖(세부 종류 이름만).
export function errClass(x) {
  const m = String(x.msg ?? '')
  if (x.kind === 'limit') return '1-limit'
  if (x.kind === 'json') return '2-json'
  if (/unrecognized_model|model.{0,40}(not found|not recognized|unknown|invalid)|invalid model/i.test(m)) return '5-model-unrecognized' // v71fg-5: CMO 의 claude-sonnet-5-5 unrecognized_model 과 대조용
  if (LIMIT.test(m)) return '1-limit-missed' // 그때 식에 안 걸려 실패로 처리된 한도 문구(12/24 세션 한도)
  if (/ECONN|ETIMEDOUT|ENOTFOUND|EAI_AGAIN|fetch failed|socket hang|network|API Error: 5\d\d|Internal server|Bad Gateway|Service Unavailable|api_error|timed? ?out/i.test(m)) return '4-net-server'
  if (/^exit null/.test(m)) return '5-timeout-kill'
  if (/401|403|oauth|unauthori[sz]ed|authenticat|invalid.*token|login|credential/i.test(m)) return '5-auth'
  if (/credit|balance|billing|spend|payment/i.test(m)) return '5-billing'
  if (/limit|quota|exceed|too many/i.test(m)) return '5-limit-like-unmatched'
  if (/prompt is too long|context|too many tokens|max_tokens/i.test(m)) return '5-too-long'
  if (x.kind === 'halt' || x.kind === 'cap') return '5-' + x.kind
  if (/^exit /.test(m)) return '5-exit-' + (m.match(/^exit (\S+)/)?.[1] ?? '?')
  return m.trim() === '' || m === 'undefined' ? '5-empty' : '5-other'
}
if (cmd === 'errs') {
  const pool = readJsonl(HOME + IN['in/card_pool_v2.c6e9f9b891c9afa6.jsonl']), d = new Set(dAll().map((x) => x.id)), ord = new Set([1, 2, 3].flatMap((k) => JSON.parse(fs.readFileSync(OUT + `order-${k}.json`, 'utf8')).ids))
  const byStory = new Map(); for (const k of pool) if (ord.has(k.id)) (byStory.get(k.story) ?? byStory.set(k.story, []).get(k.story)).push(k.id)
  const h = (s) => sha(s).slice(0, 12), unitStory = new Map([...byStory.keys()].map((s) => [h(s.slice(0, 60)), s])), idx = new Set(Array.from({ length: 20000 }, (_, i) => h(String(i))))
  // 12/24 까지의 줄은 unit 이 순번 해시라, 같은 꼬리표 장부에서 2초 안에 바로 앞선 호출(llm0 은 is_error 여도 장부를 먼저 쓴다)로 이야기를 잇는다
  const pre = new Map([...byStory.keys()].map((s) => [s.slice(0, 60), s])), errs = [], kw = {}
  for (const f of fs.readdirSync(OUT).filter((f) => /^errors.*\.jsonl$/.test(f))) {
    const L = readJsonl(OUT + 'ledger' + f.slice(6)).map((x) => [Date.parse(x.at), x.unit]).sort((a, b) => a[0] - b[0])
    for (const x of readJsonl(OUT + f)) {
      if (!unitStory.has(x.unit) && x.kind !== 'limit') { const t = Date.parse(x.at); let lo = 0, hi = L.length - 1, j = -1; while (lo <= hi) { const m = (lo + hi) >> 1; if (L[m][0] <= t) { j = m; lo = m + 1 } else hi = m - 1 } if (j >= 0 && t - L[j][0] <= 2000 && pre.has(L[j][1])) x.story = pre.get(L[j][1]) }
      for (const w of ['limit', 'quota', 'exceed', 'too many', 'reset', 'weekly', 'session', 'hour', 'extra usage', 'spend', 'context', 'prompt', 'overload', 'capacity', 'opus', 'sonnet', 'haiku', 'model', 'unrecognized']) if (x.kind === 'other' && String(x.msg ?? '').toLowerCase().includes(w)) kw[w] = (kw[w] ?? 0) + 1 // 정해 둔 낱말이 들어 있는 줄 수만
      errs.push(x)
    }
  }
  const cls = {}, rec = { recovered: 0, empty: 0, unmappable: 0 }, byDay = {}, perStory = new Map()
  for (const x of errs) {
    const c = errClass(x), day = (x.at ?? '').slice(0, 13); cls[c] = (cls[c] ?? 0) + 1; (byDay[day] ??= {})[c] = (byDay[day][c] ?? 0) + 1
    const s = x.story ?? unitStory.get(x.unit)
    if (!s) { rec.unmappable++; continue }
    if (c !== '1-limit') perStory.set(s, (perStory.get(s) ?? 0) + 1)
    rec[byStory.get(s).every((id) => d.has(id)) ? 'recovered' : 'empty']++
  }
  const top = Object.fromEntries(Object.entries(byDay).sort((a, b) => Object.values(b[1]).reduce((p, q) => p + q, 0) - Object.values(a[1]).reduce((p, q) => p + q, 0)).slice(0, 8))
  const empty = [...ord].filter((id) => !d.has(id)), poolIds = new Set(pool.map((k) => k.id))
  // 빈 카드 중 D 장부에 이야기 호출 기록이 있는 것(답은 왔는데 카드가 안 생김 = 실패·누락) / 없는 것(아직 안 집음 또는 답 없이 실패)
  const called = new Set(allOf(/^ledger.*\.jsonl$/).filter((x) => /^D-extract/.test(x.stage ?? '')).map((x) => x.unit)), storyOf = new Map(pool.map((k) => [k.id, k.story]))
  const emptyCalled = empty.filter((id) => called.has(storyOf.get(id)?.slice(0, 60))).length
  const repeat = [...perStory.values()].filter((v) => v >= 2).length
  const emptyStories = new Set(empty.map((id) => storyOf.get(id))), cardsOfFailed = (pred) => [...new Set(errs.filter((x) => x.story && pred(x)).map((x) => x.story))].filter((s) => emptyStories.has(s)).reduce((a, s) => a + byStory.get(s).filter((id) => !d.has(id)).length, 0)
  const resetHint = errs.filter((x) => x.kind === 'limit').slice(-200).map((x) => [x.at?.slice(0, 16), (String(x.msg ?? '').match(/resets?\s+(?:at\s+)?([0-9]{1,2}(?::[0-9]{2})?\s*(?:am|pm)?(?:\s*\([A-Za-z_\/+-]{1,40}\))?)/i) ?? [])[1]]).filter((r) => r[1]).slice(-3)
  console.log(JSON.stringify({ lines: errs.length, limit_reset_hint: resetHint, other_keywords: kw, empty_cards_of_failed_stories: { all: cardsOfFailed(() => true), json: cardsOfFailed((x) => x.kind === 'json'), other: cardsOfFailed((x) => x.kind === 'other') }, by_class: cls, by_kind: errs.reduce((m, x) => ((m[x.kind] = (m[x.kind] ?? 0) + 1), m), {}), line_state: rec, stories_repeat_fail_ge2: repeat, top_hours: top,
    cards: { order_total: ord.size, done: ord.size - empty.length, empty: empty.length, empty_not_in_pool: empty.filter((id) => !poolIds.has(id)).length, empty_story_called: emptyCalled, empty_story_not_called: empty.length - emptyCalled }, fails_records: allOf(/^fails.*\.jsonl$/).length }))
}
if (cmd === 'after') {
  // 이번 실행(GITHUB_RUN_ID)이 남긴 halt*.json 의 종료 코드만 본다
  const rcs = fs.readdirSync(OUT).filter((f) => /^halt.*\.json$/.test(f)).map((f) => JSON.parse(fs.readFileSync(OUT + f, 'utf8'))).filter((h) => String(h.run_id) === String(E.GITHUB_RUN_ID)).map((h) => Number(h.rc))
  const st = status(), a = after({ phase: E.PHASE, d_left: E.D_LEFT, e_left: E.E_LEFT, now_left: E.PHASE === 'D' ? st.d_left : st.e_left, usd: st.usd, cap: E.V71FD_DE_CAP || 300, exhausted: st.fresh_left === 0 && st.retry_left === 0, limitZero: Number(E.LIMIT_ZERO || 0) }, rcs)
  const ledger = fs.readdirSync(OUT).filter((f) => /^ledger.*\.jsonl$/.test(f)).flatMap((f) => readJsonl(OUT + f))
  const dRows = mergeRows(fs.readdirSync(OUT).filter((f) => /^d-full(\.shard-\d+)?\.jsonl$/.test(f)).map((f) => OUT + f)), u = unitCost(ledger, dRows, E.RUN_T0 || '')
  const cost = ` · D 장당 평균 $${u.avg} · 이번 실행 ${u.run_n}장 장당 $${u.run_avg ?? '-'}(직전 1,000장 $${u.prev_avg ?? '-'})${u.flag ? ' · ⚠ 이번 장당 단가가 직전 1,000장 평균의 2배 초과(멈추지 않음, 보고용)' : ''}`
  // v71fg-3: D 실행마다 속도 한 줄(speed.jsonl, next 잡이 올림) — 다음 plan 의 조각 수 판정 근거
  const sp = E.PHASE === 'D' && E.RUN_T0 ? speedRow({ n: E.N || 3, t0: E.RUN_T0, t1: new Date().toISOString(), run_id: E.GITHUB_RUN_ID ?? '' }, dRows, allOf(/^errors.*\.jsonl$/), ledger) : null
  if (sp) fs.appendFileSync(OUT + 'speed.jsonl', JSON.stringify({ ...sp, retry: E.RETRY || '' }) + '\n')
  const line = `누적 ${st.done}/${st.total} · 조각별 ${Object.entries(st.shards).map(([f, n]) => (f.match(/shard-(\d+)/)?.[0] ?? 'pc') + ' ' + n).join(' / ')} · E ${st.e_total - (st.e_left ?? st.e_total)}/${st.e_total} · 실패(누적 오류 줄) ${st.errors} · 빈 카드: 본 D 남음 ${st.fresh_left} / 재처리 남음 ${st.retry_left} / 3번 실패 건너뜀 ${st.skipped} ·${sp ? ` 조각 ${sp.n}${E.RETRY ? '(재처리)' : ''} 낮 시간 ${sp.hours}h 중앙값 카드 ${sp.cards_h}/h 한도 오류 ${sp.limit_h}/h 오류 줄 ${sp.err_h}/h 장당 $${sp.usd_card} ·` : ''} 누적 $${st.usd} · 이번 단계 ${E.PHASE} 종료코드 [${rcs.join(',')}] · 다음 실행 ${a.dispatch ? (a.sleep ? `예(${a.sleep / 60}분 뒤, ${a.why}${a.limit_zero ? ` ${a.limit_zero}/3번째` : ''})` : '예') : '아니오(' + a.why + ')'}` + (E.PHASE === 'D' ? cost : '')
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
    const g = groupParts(await list('out/')), slim = want === 'plan' && g.has('out/d-done.json')
    let n = 0
    for (const [full, keys] of g) {
      const name = full.slice(4); if (!isResult(name) || (slim && slimSkip(name))) continue
      const bufs = []; for (const k of keys) { const b = await get(k, OUT + name); if (!b) throw new Error('없음 ' + k); bufs.push(b) }
      if (bufs.length > 1) fs.writeFileSync(OUT + name, Buffer.concat(bufs))
      n++
    }
    console.log('out 받음', n, slim ? '(D 조각 생략)' : '')
  }
}
if (cmd === 'push-out') {
  // 파일 하나가 실패해도 나머지는 계속 올리고, 마지막에 실패로 끝낸다.
  let n = 0; const bad = []
  for (const f of pushList(fs.readdirSync(OUT), arg)) { try { await put('out/' + f, OUT + f); n++ } catch (e) { bad.push(f); console.log('올리기 실패', f, String(e.message).slice(0, 160)) } }
  console.log('out 올림', n, '실패', bad.length, new Date().toISOString())
  if (bad.length) process.exitCode = 1
}
if (cmd === 'out-ls') {
  // 버킷에 실제로 생겼는지 확인용: 이름·바이트만(내용 없음)
  const r = await ok(await api(`/object/list/${BUCKET}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ prefix: 'out/', limit: 1000 }) }), 'list out/')
  for (const x of await r.json()) if (x.id && (!arg || x.name.includes(arg))) console.log('버킷', x.name, x.metadata?.size, x.updated_at)
}
if (cmd === 'slim') {
  // E 용 작은 파일: 쌍에 나오는 카드의 D 줄만(d-pairs.jsonl) + D 최종 건수(d-done.json). D 조각이 로컬에 있을 때만 만든다.
  if (fs.existsSync(OUT + 'd-done.json') && fs.existsSync(OUT + 'd-pairs.jsonl')) console.log('slim 있음')
  else {
    const st = status(), need = new Set(readJsonl(OUT + 'pairs-v2pool.jsonl').flatMap((p) => [p.win.id, p.lose.id])), rows = dAll().filter((x) => need.has(x.id))
    if (!rows.length) throw new Error('D 조각이 없어 d-pairs 를 만들 수 없다')
    fs.writeFileSync(OUT + 'd-pairs.jsonl', rows.map((x) => JSON.stringify(x)).join('\n') + '\n')
    const { total, done, d_left, d_left_by_order, shards, fresh_left, retry_left, skipped } = st
    fs.writeFileSync(OUT + 'd-done.json', JSON.stringify({ total, done, d_left, d_left_by_order, shards, fresh_left, retry_left, skipped }))
    console.log('slim 만듦', JSON.stringify({ d_pairs: rows.length, need: need.size, d_left }))
  }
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
  // v71fg-3: 조각 1~9, 재처리는 본 D 끝난 뒤, 다 끝나면 E 로 넘김, 사다리 3→6→9·되돌리기, 오류 분류
  for (const f of ['fails.shard-7.jsonl', 'speed.jsonl', 'd-full.shard-8.jsonl']) assert.ok(isResult(f), f)
  assert.equal(decide(st(1, 1), { shards: '9' }).matrix, '[0,1,2,3,4,5,6,7,8]'); assert.equal(decide(st(1, 1), { shards: '12' }).n, 9); assert.equal(decide(st(1, 1), { shards: 'auto', auto: { n: 6, why: 't' } }).n, 6); assert.equal(decide(st(1, 1), { shards: 'auto' }).n, 3)
  const S = (d, f, r) => ({ d_left: d, fresh_left: f, retry_left: r, e_left: 9 })
  assert.equal(decide(S(10, 4, 3)).retry, ''); assert.equal(decide(S(10, 0, 3)).retry, '1'); assert.equal(decide(S(10, 0, 0)).phase, 'E'); assert.equal(decide(S(10, 0, 3), { prevD: '10' }).phase, 'E')
  assert.deepEqual(after({ phase: 'D', d_left: 10, now_left: 10, exhausted: true }, []), { dispatch: true, sleep: 0, prev_d_left: '10', prev_e_left: '', why: 'd-exhausted' }); assert.equal(after({ phase: 'D', d_left: 10, now_left: 10, exhausted: false }, []).why, 'no-new')
  assert.equal(decide(S(10, 0, 0), { prevD: '10' }).phase, 'E')
  const row = (n, limit_h, err_h, hours = 3) => ({ n, limit_h, err_h, hours }), b3 = row(3, 2, 4)
  assert.equal(pickShards([], b3).n, 6); assert.equal(pickShards([row(6, 3, 5)], b3).n, 9); assert.equal(pickShards([row(6, 20, 5)], b3).n, 3); assert.equal(pickShards([row(6, 3, 5), row(9, 30, 5)], b3).n, 6)
  assert.equal(pickShards([row(6, 3, 5), row(9, 30, 5), row(6, 3, 5)], b3).n, 6) // 9 에서 나빠졌으면 다시 안 올림
  assert.equal(pickShards([row(6, 3, 5), row(9, 3, 5)], b3).n, 9); assert.equal(pickShards([row(6, 3, 5, 0)], b3).n, 6)
  // speedRow: 낮 시간 정시 버킷만(17~22시 제외), 중앙값
  const t0 = '2026-12-24T14:30:00Z', t1 = '2026-12-24T19:10:00Z', D = [...Array(10)].map((_, i) => ({ id: 'a' + i, d_at: '2026-12-24T15:0' + i + ':00Z' })).concat([...Array(4)].map((_, i) => ({ id: 'b' + i, d_at: '2026-12-24T16:1' + i + ':00Z' })), [{ id: 'n', d_at: '2026-12-24T17:30:00Z' }])
  const sr = speedRow({ n: 6, t0, t1 }, D, [{ at: '2026-12-24T15:10:00Z', kind: 'limit' }, { at: '2026-12-24T16:10:00Z', kind: 'json' }], [{ stage: 'D-extract-d-v5', at: '2026-12-24T15:00:00Z', usd: 1.5 }])
  assert.equal(sr.hours, 2); assert.equal(sr.cards_h, 10); assert.equal(sr.limit_h, 1); assert.equal(sr.err_h, 1); assert.equal(sr.cards, 15); assert.equal(sr.usd_card, 0.1)
  assert.equal(errClass({ kind: 'limit' }), '1-limit'); assert.equal(errClass({ kind: 'json', msg: 'JSON 아님: ECONNRESET' }), '2-json'); assert.equal(errClass({ kind: 'other', msg: 'API Error: 500 Internal server error' }), '4-net-server')
  assert.equal(errClass({ kind: 'exit', msg: 'exit null  ' }), '5-timeout-kill'); assert.equal(errClass({ kind: 'other', msg: 'OAuth token has expired' }), '5-auth'); assert.equal(errClass({ kind: 'other', msg: '' }), '5-empty')
  // v71fg-5: 한도로 0장 → 1시간 뒤 다시(연속 횟수 +1), 3번째면 멈춤. 진척 있으면 연속 횟수 0. 한도 아닌 0장은 그대로 no-new
  assert.deepEqual(after({ phase: 'D', d_left: 10, now_left: 10 }, [3, 3]), { dispatch: true, sleep: 3600, prev_d_left: '', prev_e_left: '', why: 'limit-zero', limit_zero: 1 })
  assert.equal(after({ phase: 'D', d_left: 10, now_left: 10, limitZero: 1 }, [3]).limit_zero, 2); assert.equal(after({ phase: 'D', d_left: 10, now_left: 10, limitZero: 2 }, [3]).dispatch, false); assert.equal(after({ phase: 'D', d_left: 10, now_left: 10, limitZero: 2 }, [3]).why, 'limit-zero-3')
  assert.equal(after({ phase: 'D', d_left: 10, now_left: 8, limitZero: 2 }, [3]).why, 'limit'); assert.equal(after({ phase: 'D', d_left: 10, now_left: 10 }, [0]).why, 'no-new')
  assert.equal(errClass({ kind: 'exit', msg: 'exit 1 [claude-code:unrecognized_model]' }), '5-model-unrecognized')
  // v71fi: E 0쌍은 3번 연속이면 멈춤, 마감(5)은 횟수에 안 넣음, 업로드 순서·합친 파일 제외·나눠 올리기
  assert.equal(after({ phase: 'E', e_left: 9, now_left: 9 }, [3]).sleep, 3600); assert.equal(after({ phase: 'E', e_left: 9, now_left: 9 }, []).why, 'e-zero-job-failed')
  assert.equal(after({ phase: 'E', e_left: 9, now_left: 9, limitZero: 2 }, [0]).dispatch, false); assert.equal(after({ phase: 'E', e_left: 9, now_left: 9, limitZero: 2 }, [5]).dispatch, true)
  assert.equal(after({ phase: 'E', e_left: 9, now_left: 3 }, [0]).prev_e_left, '9')
  assert.deepEqual(pushList(['d-full.jsonl', 'ledger.e.jsonl', 'errors.e.jsonl', 'halt.e.json', 'order-1.json'], ''), ['halt.e.json', 'errors.e.jsonl', 'ledger.e.jsonl'])
  assert.deepEqual(splitParts('k', Buffer.from('abcde'), 2).map(([k, b]) => [k, String(b)]), [['k.part000', 'ab'], ['k.part001', 'cd'], ['k.part002', 'e']])
  assert.deepEqual([...groupParts(['out/a', 'out/a.part001', 'out/a.part000', 'out/b'])], [['out/a', ['out/a.part000', 'out/a.part001']], ['out/b', ['out/b']]])
  assert.ok(slimSkip('d-full.shard-0.jsonl') && !slimSkip('d-pairs.jsonl') && isResult('d-done.json'))
  console.log('selftest ok')
}
