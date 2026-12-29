// v71fd 단계 E — 헉 후보(임시)·대조 쌍 정제·같은 방법 실패 건수.
//   node e.mjs huk-filter <out.jsonl>                       기계 지표 거름(구체 2 · 기본기 아님 · 행동·결과에 숫자 · 결과 성공)
//   node e.mjs huk <filter.jsonl> <out.jsonl> [n]            Opus 판정(huk-definition-v1 + 공통 특징 3) → "헉 후보(임시)"
//   node e.mjs huk-calib <out.jsonl>                         남헌 판정 8장(정의 문서 근거)으로 판정기 일치 확인
//   node e.mjs pairs-local <out.jsonl> [n]                   실패 카드 기준 새 쌍(같은 how·겹치는 코드, 문장 유사도 1위) — §6-3
//   node e.mjs pairs-judge <pairs.jsonl> <out.jsonl> [n]     Sonnet 3문항 판정 → 셋 다 예 = "검증 쌍"
//   node e.mjs pairs-review <judged.jsonl> <out.jsonl> [n=50] Opus 같은 3문항 독립 판정 → Sonnet 일치율
//   node e.mjs failcount <out.jsonl>                         카드별 "같은 방법으로 안 된 사례 N건"(+내부 전용 성공률)
//   node e.mjs selftest
// 쌍 줄 모양: {pair_id, win:{id,p,a,o,r,w,c,quote}, lose:{...}}. diff_candidates 는 받지도 쓰지도 않는다.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { M, NOTICE, sha, readJsonl, llmJson, pool, loadPool, loadEpisodeQuotes, stopped } from './lib.mjs'

const ord = (salt) => (a, b) => (sha(salt + a.id) < sha(salt + b.id) ? -1 : 1)
const NUM = /\d/
export const hukMech = (k) => k.res === 'positive' && k.concrete === 2 && k.basic === 0 && NUM.test(k.a) && NUM.test(k.r)

// huk-definition-v1(남헌 2026-11-30) 한 줄·판정 규칙 + v71fd §6-1 공통 특징 3. 카드 단위라 "회사 상황"이 없으면 카드의 문제 p 를 상황으로 쓴다.
export const HSYS = `${NOTICE}
너는 창업 사례 카드가 "헉" 카드인지 판정한다.
헉 = 내가 몰랐던 관점을 열어 주면서, 바로 시도할 수 있게 구체적이고, 왜 먹히는지 납득되며, 내 에너지 대비 효과가 큰 조언.
카드마다 먼저 그 카드의 상황(없으면 문제 p)에서 누구나 줄 만한 뻔한 조언 5개를 쓴 뒤 판정한다.
- new_view(필수): 카드의 해결이 뻔한 조언 5개와 본질이 다르고, 창업자가 몰랐을 고객·기회·원인이나 흔한 오해를 드러내는가. 직접 대화·찾아가기·설문·빨리 출시 같은 정석은 좋아도 new_view 가 아니다.
- concrete: 누구에게·무엇을·어떻게 하는지 첫 행동까지 보이는가.
- convince: 왜 먹히는지 원리 한 줄이 보이고, 실패해도 잃는 게 작다고 보이는가.
- efficient: 시간·돈·에너지 대비 효과가 큰가(큰 수작업을 계속 해야 하면 false).
공통 특징(따로 적는다): contrarian = 통념의 반대 방향 / device = 따라 할 수 있는 고유한 장치 하나 / live = 살아 있는 숫자·고유명사.
huk = new_view 이고 concrete·convince·efficient 중 2개 이상. 카드 글에 있는 것만 근거로 한다.
출력 JSON 하나만: {"items":[{"id":"h1","generic":["","","","",""],"new_view":false,"concrete":false,"convince":false,"efficient":false,"contrarian":false,"device":false,"live":false,"principle":"원리 한 줄","worst_loss":"최악일 때 잃는 것","reason":"한 줄"}]}`
export const hukOf = (v) => !!v.new_view && [v.concrete, v.convince, v.efficient].filter(Boolean).length >= 2

const view = (k) => ({ p: k.p, a: k.a, o: k.o ?? '', r: k.r ?? '', w: k.w ?? '', c: k.c ?? '', ...(k.sit ? { 상황: k.sit } : {}) })
async function hukRun(cards, out, stage) {
  const done = new Set(readJsonl(out).map((x) => x.id)), todo = cards.filter((k) => !done.has(k.id)), chunks = []
  for (let i = 0; i < todo.length; i += 8) chunks.push(todo.slice(i, i + 8))
  await pool(chunks, Number(process.env.CONC ?? 2), async (b) => {
    const j = await llmJson({ model: M.opus, system: HSYS, user: b.map((k, i) => `<card id="h${i + 1}">\n${JSON.stringify(view(k))}\n</card>`).join('\n'), stage, unit: sha(b.map((k) => k.id).join()).slice(0, 12) })
    const got = new Map((j.items ?? []).map((x) => [x.id, x]))
    const lines = b.flatMap((k, i) => { const v = got.get('h' + (i + 1)); return v ? [JSON.stringify({ ...v, id: k.id, huk: hukOf(v), label: hukOf(v) ? '헉 후보(임시)' : null, judge: M.opus, def: 'huk-definition-v1', at: new Date().toISOString() })] : [] })
    if (lines.length) fs.appendFileSync(out, lines.join('\n') + '\n')
  })
  return readJsonl(out)
}

// 쌍 판정 3문항(§6-2). 차이는 카드 원문 칸(p,a,o,r,w,c,quote)에 적힌 것만 인정.
export const PAIR_VER = 'pj-v4' // pj-v3(새 쌍 50): Sonnet 통과 10 중 Opus 4 — 엇갈림 대부분 win 성공 확정·lose 실패 확정 기준 → 결과 확정 목록·차이 근거 양쪽 규칙 명시, D 칸(d_*) 근거 허용 // pj-v2(새 쌍 50): same 72·opp 70·diff 88·최종 통과 90 → 결과 판정 규칙(섞임·미확정)과 수단 수준 예시 추가 // pj-v1(새 쌍 50, Opus 대조): same_action 일치 74% — Sonnet 이 세부 목적까지 같아야 true 로 봄 → 정의를 수단+성과 범주로 명시
export const PSYS = `${NOTICE}
<win> 은 결과가 좋았던 사례, <lose> 는 결과가 나빴거나 섞였던 사례다. 세 가지를 판정한다.
1) same_action: 두 사례가 같은 수단(무엇을 했나 — 예: 개발 외주, SEO 전문가 고용, 아웃바운드 영업)을 같은 범주의 성과(유입·매출·제품 완성 등)를 노리고 썼으면 true. 업종·대상·세부 목표·규모가 달라도 수단과 노린 성과 범주가 같으면 true. 수단이 다르거나(예: 광고 대 SEO) 노린 성과 범주가 다르면 false. 결과가 왜 갈렸는지는 이 문항과 무관하다(3번에서 본다). 수단은 한 단계 위 이름으로 비교한다(페이스북 광고·구글 광고·리타기팅 = 모두 "유료 광고" → true / 블로그 글 대 납품 집중 = 다른 수단 → false).
2) opposite_result: 이 행동의 결과(r)가 실제로 반대인가. win 은 이 행동으로 생긴 성과가 숫자나 분명한 서술로 확정돼야 한다(매출·고객 수·유입·전환·계약처럼 노린 성과가 생겼다). 아래는 성과 확정이 아니다 → false: 반응 좋음·사람들이 놀람·기대된다·잘 되면, 연락·발송·게시한 양(1만 명에게 연락), 비용 지표 안정(CPM 안정), 원인이 다른 데 있다고 적힌 성과, "수용 가능한" 같은 모호한 평가만 있고 성과 내용이 없음. lose 는 이 행동이 효과 없었거나 손해였다고 적혀 있어야 한다(섞임이면 이 행동 부분이 안 됐다고 적힌 경우만 true, "손해 없음·엇갈림"뿐이면 false). 둘 다 됐거나 하나라도 불분명하면 false. 행동이 달라도(1번 false) 이 문항은 결과만 보고 따로 판정한다.
3) diff_in_source: 왜 결과가 갈렸는지 설명하는 차이가 두 카드의 원문 칸(p,a,o,r,w,c,quote 와 d_ 로 시작하는 칸)에 글로 적혀 있는가. 한쪽 카드에만 적힌 원인이라도 그 원인이 다른 쪽에 없었다는 것이 다른 쪽 글에서 드러나야 한다(예: lose 가 "소재에 투자 안 함"이라고 했어도 win 이 소재에 투자했다는 말이 없으면 false). 짐작으로만 댈 수 있으면 false.
diff: diff_in_source 가 true 면 그 차이 한 줄과, 근거가 된 칸 이름·문장 조각. false 면 "".
출력 JSON 하나만: {"items":[{"id":"q1","same_action":false,"opposite_result":false,"diff_in_source":false,"diff":"","diff_field":"","reason":"한 줄"}]}`
const pass = (v) => !!(v.same_action && v.opposite_result && v.diff_in_source)
async function pairRun(pairs, out, model, stage) {
  const done = new Set(readJsonl(out).map((x) => x.pair_id)), todo = pairs.filter((p) => !done.has(p.pair_id)), chunks = []
  for (let i = 0; i < todo.length; i += 6) chunks.push(todo.slice(i, i + 6))
  const pv = (k) => ({ p: k.p, a: k.a, o: k.o ?? '', r: k.r ?? '', w: k.w ?? '', c: k.c ?? '', quote: k.quote ?? '', ...dview(k.id) })
  await pool(chunks, Number(process.env.CONC ?? 2), async (b) => {
    const user = b.map((p, i) => `<pair id="q${i + 1}">\n<win>${JSON.stringify(pv(p.win))}</win>\n<lose>${JSON.stringify(pv(p.lose))}</lose>\n</pair>`).join('\n')
    const j = await llmJson({ model, system: PSYS, user, stage, unit: sha(b.map((p) => p.pair_id).join()).slice(0, 12) })
    const got = new Map((j.items ?? []).map((x) => [x.id, x]))
    const lines = b.flatMap((p, i) => { const v = got.get('q' + (i + 1)); return v ? [JSON.stringify({ pair_id: p.pair_id, win_id: p.win.id, lose_id: p.lose.id, ...v, pass: pass(v), label: pass(v) ? '검증 쌍' : null, judge: model })] : [] })
    if (lines.length) fs.appendFileSync(out, lines.join('\n') + '\n')
  })
  return readJsonl(out)
}

// 단계 D 결과(D_FILE)가 있으면 원문 인용으로 확인된 칸만 d_* 로 붙인다(추론 inf 는 안 붙인다).
let DF = null
const dview = (id) => {
  if (!process.env.D_FILE) return {}
  DF ??= new Map(readJsonl(process.env.D_FILE).map((x) => [x.id, x]))
  const d = DF.get(id); if (!d) return {}
  return Object.fromEntries(['goal', 'method', 'result', 'why', 'works_if', 'fails_if'].filter((f) => d[f]?.v).map((f) => ['d_' + f, d[f].v]))
}
const bigr = (s) => { const t = String(s ?? '').replace(/\s+/g, ''), g = new Set(); for (let i = 0; i < t.length - 1; i++) g.add(t.slice(i, i + 2)); return g }
const jac = (a, b) => { let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n || 1) }
const codes = (k) => k.codes_any ?? k.codes ?? []
export const sameMethod = (a, b) => a.how && a.how !== 'M00' && a.how === b.how && codes(a).some((c) => codes(b).includes(c))

const [cmd, ...args] = process.argv.slice(2)
if (cmd === 'huk-filter') {
  const f = loadPool().filter(hukMech)
  fs.writeFileSync(args[0], f.map((k) => JSON.stringify({ id: k.id, ...view(k) })).join('\n') + '\n')
  console.log('기계 거름 통과', f.length)
}
if (cmd === 'huk') {
  const cards = readJsonl(args[0]).sort(ord('v71fd-huk|')).slice(0, Number(args[2] ?? 1e9))
  const r = await hukRun(cards, args[1], 'E-huk')
  console.log(JSON.stringify({ judged: r.length, huk: r.filter((x) => x.huk).length, new_view: r.filter((x) => x.new_view).length, contrarian: r.filter((x) => x.contrarian).length, device: r.filter((x) => x.device).length, live: r.filter((x) => x.live).length }))
}
if (cmd === 'huk-calib') {
  // 남헌 개발용 판정 8장(huk-definition-v1 §근거): 1~8 = N002 N004 N011 N024 N025 N028 N021 C01(왼쪽). 5번 "헉 후보"는 헉으로 센다.
  const S = 'C:/Users/DCU/sa-private/v71es/r2/impl/state/out/'
  const cells = (l) => l.split(/(?<!\\)\|/).slice(1, -1).map((x) => x.trim().replace(/\\(.)/g, '$1'))
  const rows = (f, p) => fs.readFileSync(S + f, 'utf8').split('\n').filter((l) => new RegExp(`^\\|\\s*${p}\\d+\\s*\\|`).test(l)).map(cells)
  const HUMAN = { N002: '별로', N004: '별로', N011: '좋음', N024: '좋음', N025: '헉', N028: '좋음', N021: '헉', C01L: '좋음' }
  const cards = [...rows('sheet-round2-ref.md', 'N').filter((c) => c[0] in HUMAN).map((c) => ({ id: c[0], sit: c[2], p: c[3], a: c[4] })),
    ...rows('compare-sheet.md', 'C').filter((c) => c[0] === 'C01').map((c) => { const [p, ...a] = c[3].split(/\s*\/\s*해결:\s*/); return { id: 'C01L', sit: c[2], p: p.replace(/^문제:\s*/, ''), a: a.join(' ') } })]
  assert.equal(cards.length, 8)
  const r = await hukRun(cards, args[0], 'E-huk-calib'), m = new Map(r.map((x) => [x.id, x]))
  const agree = cards.filter((k) => (HUMAN[k.id] === '헉') === !!m.get(k.id)?.huk).length
  console.log(JSON.stringify({ n: 8, agree, rows: cards.map((k) => [k.id, HUMAN[k.id], m.get(k.id)?.huk]) }))
}
if (cmd === 'pairs-local') {
  const all = loadPool(), eq = loadEpisodeQuotes(all), q = (k) => k.quote_orig || eq.get(k.id) || ''
  const wins = all.filter((k) => k.res === 'positive' && k.how), loses = all.filter((k) => ['negative', 'mixed'].includes(k.res) && k.how && k.how !== 'M00').sort(ord('v71fd-pl|')).slice(0, Number(args[1] ?? 1e9))
  const G = new Map(wins.map((k) => [k.id, bigr(k.p + k.a)])), out = []
  for (const l of loses) {
    const lg = bigr(l.p + l.a); let best = null, bs = 0
    for (const w of wins) { if (w.story === l.story || !sameMethod(w, l)) continue; const s = jac(G.get(w.id), lg); if (s > bs) { bs = s; best = w } }
    if (best) out.push({ pair_id: 'new:' + sha(best.id + '|' + l.id).slice(0, 16), sim: Math.round(bs * 1000) / 1000, rule: 'same how + overlapping codes, max bigram jaccard(p+a)', win: { id: best.id, ...view(best), quote: q(best) }, lose: { id: l.id, ...view(l), quote: q(l) } })
  }
  fs.writeFileSync(args[0], out.map((x) => JSON.stringify(x)).join('\n') + '\n')
  console.log('새 쌍', out.length, '/ 실패 카드', loses.length)
}
if (cmd === 'pairs-judge') { const r = await pairRun(readJsonl(args[0]).sort(ord(process.env.SALT ?? 'v71fd-pj|')).slice(0, Number(args[2] ?? 1e9)), args[1], M.sonnet, 'E-pairs-sonnet'); console.log(JSON.stringify({ judged: r.length, pass: r.filter((x) => x.pass).length, same: r.filter((x) => x.same_action).length, opp: r.filter((x) => x.opposite_result).length, diff: r.filter((x) => x.diff_in_source).length })) }
if (cmd === 'pairs-review') {
  const [jfile, out, n = 50] = args, judged = readJsonl(jfile).sort(ord(process.env.SALT ?? 'v71fd-pr|')).slice(0, Number(n))
  const src = new Map(readJsonl(process.env.PAIRS_SRC ?? jfile.replace(/-judged.*$/, '.jsonl')).map((p) => [p.pair_id, p]))
  const r = await pairRun(judged.map((x) => src.get(x.pair_id)), out, M.opus, 'E-pairs-opus'), o = new Map(r.map((x) => [x.pair_id, x]))
  const acc = {}
  for (const f of ['same_action', 'opposite_result', 'diff_in_source', 'pass']) { const both = judged.filter((x) => o.has(x.pair_id)); acc[f] = Math.round((1000 * both.filter((x) => !!x[f] === !!o.get(x.pair_id)[f]).length) / both.length) / 10 }
  const sp = judged.filter((x) => x.pass && o.has(x.pair_id)); acc.pass_precision = sp.length ? Math.round((1000 * sp.filter((x) => o.get(x.pair_id).pass).length) / sp.length) / 10 : null
  console.log(JSON.stringify({ n: judged.length, sonnet_pass: judged.filter((x) => x.pass).length, opus_pass: r.filter((x) => x.pass).length, agree_pct: acc }))
  fs.writeFileSync(out.replace(/\.jsonl$/, '.acc.json'), JSON.stringify({ n: judged.length, acc }, null, 1))
}
// 두 모델 모두 판정: Sonnet·Opus 가 각각 전 쌍을 독립 판정 → 둘 다 통과 = 검증 쌍, 엇갈림 = 보류(지우지 않음, 재판정용), 둘 다 탈락 = 탈락.
// 일치율: pass_agree = 둘 다 통과 / 하나라도 통과 (50% 미만이면 지시문부터 고친다), all_agree = 같은 판정 / 전체.
export function split(S, O) {
  const out = { verified: [], hold: [], reject: [] }
  for (const [id, s] of S) { const o = O.get(id); if (!o) continue; (s.pass && o.pass ? out.verified : s.pass || o.pass ? out.hold : out.reject).push({ pair_id: id, sonnet: s, opus: o }) }
  const any = out.verified.length + out.hold.length, n = any + out.reject.length
  return { ...out, stats: { n, verified: out.verified.length, hold: out.hold.length, reject: out.reject.length, pass_agree_pct: any ? Math.round((1000 * out.verified.length) / any) / 10 : null, all_agree_pct: n ? Math.round((1000 * (n - out.hold.length)) / n) / 10 : null } }
}
if (cmd === 'pairs-both') {
  // node e.mjs pairs-both <pairs.jsonl> <prefix> [n]  → <prefix>-sonnet.jsonl, -opus.jsonl, -verified.jsonl, -hold.jsonl, -stats.jsonl(배치마다 한 줄)
  const [pf, pre, n = 1e9] = args, all = readJsonl(pf).sort(ord(process.env.SALT ?? 'v71fd-pb|')).slice(0, Number(n)), B = Number(process.env.BATCH ?? 120)
  for (let i = 0; i < all.length; i += B) {
    const b = all.slice(0, i + B)
    const S = new Map((await pairRun(b, pre + '-sonnet.jsonl', M.sonnet, 'E-both-sonnet-' + PAIR_VER)).map((x) => [x.pair_id, x]))
    const O = new Map((await pairRun(b, pre + '-opus.jsonl', M.opus, 'E-both-opus-' + PAIR_VER)).map((x) => [x.pair_id, x]))
    const r = split(S, O), src = new Map(all.map((p) => [p.pair_id, p]))
    const rows = (xs, label) => xs.map((x) => JSON.stringify({ ...src.get(x.pair_id), label, judge_ver: PAIR_VER, sonnet: x.sonnet, opus: x.opus })).join('\n') + (xs.length ? '\n' : '')
    fs.writeFileSync(pre + '-verified.jsonl', rows(r.verified, '검증 쌍')); fs.writeFileSync(pre + '-hold.jsonl', rows(r.hold, '보류'))
    fs.appendFileSync(pre + '-stats.jsonl', JSON.stringify({ at: new Date().toISOString(), judge_ver: PAIR_VER, upto: Math.min(i + B, all.length), ...r.stats }) + '\n')
    console.log(JSON.stringify(r.stats))
    if (stopped()) { console.log('멈춤', stopped()); process.exitCode = { 'limit-30m': 3, cap: 4, deadline: 5 }[stopped()] ?? 0; break }
  }
}
if (cmd === 'probe') {
  // node e.mjs probe <pairs.jsonl> <out.jsonl> <sonnet|opus> [n=10]  — 같은 n쌍(pairs-both 와 같은 순서)을 한 모델로만. 거절되면 lib 이 문구를 찍는다.
  const [pf, out, m, n = 10] = args, pairs = readJsonl(pf).sort(ord(process.env.SALT ?? 'v71fd-pb|')).slice(0, Number(n))
  const r = await pairRun(pairs, out, M[m], 'E-probe-' + m)
  console.log(JSON.stringify({ model: m, asked: pairs.length, judged: r.length, pass: r.filter((x) => x.pass).length }))
}
if (cmd === 'chief-export') {
  // node e.mjs chief-export <prefix> <dir>  검증 30 + 보류 10 무작위(시드 고정) → 섞은 검수지(판정·묶음 가림) + 정답 키 별도
  const [pre, dir] = args, seed = process.env.SALT ?? 'v71fd-chief|'
  const pick = (f, k) => readJsonl(f).sort(ord(seed)).slice(0, k)
  const v = pick(pre + '-verified.jsonl', 30), h = pick(pre + '-hold.jsonl', 10)
  const items = [...v, ...h].sort((a, b) => (sha(seed + 'mix|' + a.pair_id) < sha(seed + 'mix|' + b.pair_id) ? -1 : 1))
  fs.mkdirSync(dir, { recursive: true })
  const card = (k) => ({ id: k.id, 문제: k.p, 해결: k.a, 선택: k.o, 결과: k.r, 이유: k.w, 조건: k.c, 원문: k.quote, ...Object.fromEntries(Object.entries(k).filter(([x]) => x.startsWith('d_'))) })
  const sheet = items.map((x, i) => ({ no: i + 1, A_결과좋음: card(x.win), B_결과나쁨: card(x.lose), 질문: '1) 같은 수단·같은 성과 범주인가 2) 결과가 실제로 반대인가 3) 갈린 이유가 두 카드 글에 적혀 있는가', 답: { same_action: null, opposite_result: null, diff_in_source: null, 메모: '' } }))
  fs.writeFileSync(dir + '/sheet.json', JSON.stringify(sheet, null, 1))
  fs.writeFileSync(dir + '/sheet.md', '# 쌍 검수지 (제1참모용) — 모델 판정·묶음 가림\n\n' + sheet.map((s) => `## ${s.no}\n\n**A (결과 좋음)**\n\n${Object.entries(s.A_결과좋음).map(([k, v]) => `- ${k}: ${v ?? ''}`).join('\n')}\n\n**B (결과 나쁨·섞임)**\n\n${Object.entries(s.B_결과나쁨).map(([k, v]) => `- ${k}: ${v ?? ''}`).join('\n')}\n\n판정: 1) 같은 수단 [ ] 2) 반대 결과 [ ] 3) 원문 차이 [ ]  메모:\n`).join('\n'))
  fs.writeFileSync(dir + '/answer-key.json', JSON.stringify({ made: new Date().toISOString(), seed, note: v.length < 30 ? `검증 쌍이 ${v.length}개뿐이라 전부 넣음` : '', items: items.map((x, i) => ({ no: i + 1, pair_id: x.pair_id, group: x.label, sonnet: x.sonnet, opus: x.opus })) }, null, 1))
  console.log('검수지', items.length, '검증', v.length, '보류', h.length)
}
if (cmd === 'failcount') {
  // 같은 방법 = 같은 how(M00 제외) ∧ 코드 하나 이상 겹침 ∧ 해결 a 글자쌍 유사도 ≥ SIM(기본 0.12, 실패 카드 최근접 쌍의 상위 25% 선).
  // ponytail: 글자쌍 유사도는 거친 대리값. 단계 D 의 목적·방법 칸이 전량 나오면 그 칸으로 다시 센다(rule 이름을 올린다). 성공률은 표본이 성공 쪽으로 쏠려 있어 내부 칸(_internal_*)에만, 고객 화면 금지.
  const SIM = Number(process.env.SIM ?? 0.12), all = loadPool(), A = new Map(all.map((k) => [k.id, bigr(k.a)])), lose = all.filter((k) => ['negative', 'mixed'].includes(k.res)), win = all.filter((k) => k.res === 'positive')
  const same = (k, x) => x.id !== k.id && x.story !== k.story && sameMethod(k, x) && jac(A.get(k.id), A.get(x.id)) >= SIM
  const out = all.map((k) => { const f = lose.filter((x) => same(k, x)).length, w = win.filter((x) => same(k, x)).length; return { id: k.id, fail_same_method_n: f, fail_same_method_rule: `how+codes+a-bigram>=${SIM}`, _internal_same_method_win_n: w, _internal_success_rate: f + w ? Math.round((1000 * w) / (f + w)) / 1000 : null } })
  fs.writeFileSync(args[0], out.map((x) => JSON.stringify(x)).join('\n') + '\n')
  console.log('카드', out.length, '실패 1건 이상', out.filter((x) => x.fail_same_method_n > 0).length)
}
if (cmd === 'selftest') {
  assert.equal(hukOf({ new_view: true, concrete: true, convince: false, efficient: true }), true)
  assert.equal(hukOf({ new_view: false, concrete: true, convince: true, efficient: true }), false)
  assert.equal(hukOf({ new_view: true, concrete: true }), false)
  assert.equal(hukMech({ res: 'positive', concrete: 2, basic: 0, a: '40곳에 메일', r: '12곳 답장' }), true)
  assert.equal(hukMech({ res: 'positive', concrete: 2, basic: 1, a: '40곳', r: '12곳' }), false)
  assert.equal(hukMech({ res: 'positive', concrete: 2, basic: 0, a: '메일', r: '12곳' }), false)
  assert.equal(pass({ same_action: true, opposite_result: true, diff_in_source: false }), false)
  assert.equal(sameMethod({ how: 'M08', codes_any: ['S05'] }, { how: 'M08', codes_any: ['S05', 'S10'] }), true)
  const T = (p) => ({ pass: p }), sp = split(new Map([['a', T(true)], ['b', T(true)], ['c', T(false)], ['d', T(false)]]), new Map([['a', T(true)], ['b', T(false)], ['c', T(true)], ['d', T(false)]]))
  assert.deepEqual([sp.stats.verified, sp.stats.hold, sp.stats.reject, sp.stats.pass_agree_pct, sp.stats.all_agree_pct], [1, 2, 1, 33.3, 50])
  assert.equal(sameMethod({ how: 'M00', codes_any: ['S05'] }, { how: 'M00', codes_any: ['S05'] }), false)
  console.log('selftest ok')
}
