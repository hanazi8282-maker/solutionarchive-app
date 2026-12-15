// v71fd 단계 G-6 — 남헌·제1참모의 기존 판정 기록으로 쌍대 비교 점수 모델(Bradley–Terry)을 만들고,
// 그 모델이 고른 쌍을 LLM 채점기의 예시로 붙여 같은 회사 안 쌍을 판정시킨 뒤, 일부를 순서를 바꿔 다시 판정해 일관성을 잰다.
// 남헌에게 새 채점을 요구하지 않는다. secret·정답 폴더(ACL 잠금)는 읽지 않는다 — 아래 SRC 세 파일만 읽는다.
//   node bt.mjs fit                 파싱 + BT 적합(호출 없음) → OUT/bt-items.json, bt-model.json
//   node bt.mjs judge [N] [R]       같은 회사 쌍 N개 판정 + 그중 R개 순서 바꿔 재판정(CONC=1, 이어 돌리기) → OUT/judge.jsonl
//   node bt.mjs score               판정 집계 → OUT/judge-score.json
//   node bt.mjs selftest            BT 적합기 자체 점검(호출 없음)
import fs from 'node:fs'
import crypto from 'node:crypto'
import { OUT, M, NOTICE, llmJson, readJsonl, spent } from './llm.mjs'

const P = 'C:/Users/DCU/sa-private/'
const SRC = {
  d48: [P + 'v71es/r3/new40/sheet-new40.md', P + 'v71es/r3/new40/grades-new40.txt'], // 48쌍, 4단계(강/중/약/X), 판정자 제1참모
  r40: [P + 'v71er/new-sheet.md', P + 'v71es/grades-new40-v71er.txt'], // new40, v3 등급(강/약/X), 판정자 제1참모
  h18: [P + 'v71es/r4/screens4/screens.md', P + 'v71es/r6/prompt-final.md'], // R4 18장, 남헌 직접 판정
}
const ORD = { X: 0, 약: 1, 중: 2, 강: 3 }
// R4 18장 남헌 문장 → 서열(헉 4 > 강 3 > 중·정석·보완 2 > 약 1 > 최약·걸러야·삭제·쓰면 안 됨 0). 문장 해석은 이 표 한 곳.
const H18 = { 'voicenote#1': 4, 'voicenote#2': 1, 'voicenote#3': 0, 'maikru#1': 1, 'maikru#2': 0, 'bossbiseo#1': 1, 'bossbiseo#2': 0, 'took#1': 3, 'took#2': 2, 'took#3': 2, 'took#4': 0, 'albami#1': 3, 'albagwanri#1': 4, 'albagwanri#2': 3, 'remm#1': 2, 'modora#1': 2, 'modora#2': 3, 'modora#3': 4 }
const h = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 8)
const cells = (l) => l.split('|').slice(1, -1).map((c) => c.trim())

export function parse() {
  const items = []
  const sheetRows = (f, re) => new Map(fs.readFileSync(f, 'utf8').split('\n').filter((l) => re.test(l)).map((l) => { const c = cells(l); return [c[0], c] }))
  { const rows = sheetRows(SRC.d48[0], /^\| D\d+ /)
    for (const l of fs.readFileSync(SRC.d48[1], 'utf8').split('\n').filter(Boolean)) {
      const [id, g, why] = l.split('|'); const c = rows.get(id); if (!c || !(g in ORD)) continue
      items.push({ src: 'd48', id, co: h(c[2]), coName: c[1], sit: c[2], prob: c[3], sol: c[4], g: ORD[g], why }) } }
  { const rows = sheetRows(SRC.r40[0], /^\| R\d+ /)
    for (const l of fs.readFileSync(SRC.r40[1], 'utf8').split('\n').filter(Boolean)) {
      const [id, , , v3] = l.split('|'); const c = rows.get(id); if (!c || !(v3 in ORD)) continue
      items.push({ src: 'r40', id, co: h(c[2]), coName: c[1], sit: c[2], prob: c[3], sol: c[4], g: ORD[v3] }) } }
  { const t = fs.readFileSync(SRC.h18[0], 'utf8').split('\n'); let co = '', sit = ''
    for (let i = 0; i < t.length; i++) {
      if (t[i].startsWith('## ')) co = t[i].slice(3).trim()
      if (t[i].startsWith('지금 상황:')) sit = t[i].slice(6).replace(/`[^`]*`/g, '').trim()
      const m = t[i].match(/^\*\*\d+\. (.+?)\*\* `([a-z]+#\d+)`/); if (!m || !(m[2] in H18)) continue
      const body = []; for (let j = i + 1; j < t.length && t[j].startsWith('- '); j++) body.push(t[j].slice(2))
      const get = (k) => (body.find((b) => b.startsWith(k)) ?? '').slice(k.length).trim()
      items.push({ src: 'h18', id: m[2], co: h(sit), coName: co, sit, prob: m[1], sol: get('원래 사례:') + ' / 적용: ' + get('이 회사에 적용:').slice(0, 700), g: H18[m[2]] }) } }
  return items
}

// 쌍: 같은 출처(같은 채점 기준) 안에서 등급이 다른 두 항목 → 높은 쪽이 이김. 같은 회사 쌍은 판정 시험용으로 따로 표시.
export function pairs(items) {
  const out = []
  for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
    const a = items[i], b = items[j]; if (a.src !== b.src || a.g === b.g) continue
    const [w, l] = a.g > b.g ? [a, b] : [b, a]; out.push({ w: w.src + ':' + w.id, l: l.src + ':' + l.id, same: a.co === b.co, gap: w.g - l.g })
  }
  return out
}

// 글자 특징(호출 없음). BT 강도 = w·x. ponytail: 손으로 고른 특징 8개, 표본이 커지면 LLM 칸(구체성·원인 일치)으로 바꾼다.
const BASIC = /인터뷰|통화|직접 (연락|대화|소통|물어|묻)|블로그|MVP|피드백|설문|이메일|SEO|광고|SNS|커뮤니티/
const DIRECT = /직접 (연락|대화|소통|물어|묻|팔|판매)|전원에게|일대일|통화/
const bigr = (s) => { const t = String(s).replace(/\s+/g, ''), o = new Set(); for (let i = 0; i < t.length - 1; i++) o.add(t.slice(i, i + 2)); return o }
const jac = (a, b) => { const A = bigr(a), B = bigr(b); let n = 0; for (const x of A) if (B.has(x)) n++; return n / (A.size + B.size - n || 1) }
export const FEAT = ['숫자', '길이', '기본기어', '직접소통', '추정수', '원문없음', '문제겹침', '해결겹침']
export function feats(it) {
  const s = it.sol ?? ''
  return [Math.min((s.match(/\d+/g) ?? []).length, 6) / 6, Math.min(s.length, 600) / 600, +BASIC.test(s), +DIRECT.test(s),
    Math.min((it.sit.match(/추정/g) ?? []).length, 5) / 5, +/원문에 없음|해당 없음/.test(s), jac(it.prob, it.sit) * 5, jac(s, it.sit) * 5]
}

// BT 로지스틱 적합: P(w>l) = σ(θ·(x_w − x_l)), L2 λ, 경사 하강. 반환 θ.
export function fitBT(pr, X, { lam = 0.1, it = 3000, lr = 0.5 } = {}) {
  const d = X.values().next().value.length, th = new Array(d).fill(0)
  for (let k = 0; k < it; k++) {
    const g = th.map((t) => lam * t)
    for (const p of pr) { const xw = X.get(p.w), xl = X.get(p.l); const z = th.reduce((s, t, i) => s + t * (xw[i] - xl[i]), 0), q = 1 / (1 + Math.exp(-z)) - 1
      for (let i = 0; i < d; i++) g[i] += (q * (xw[i] - xl[i])) / pr.length }
    for (let i = 0; i < d; i++) th[i] -= lr * g[i]
  }
  return th
}
const acc = (pr, X, th) => pr.length ? pr.filter((p) => th.reduce((s, t, i) => s + t * (X.get(p.w)[i] - X.get(p.l)[i]), 0) > 0).length / pr.length : null

function fit() {
  const items = parse(), pr = pairs(items), X = new Map(items.map((it) => [it.src + ':' + it.id, feats(it)]))
  const th = fitBT(pr, X)
  // 회사 하나씩 빼고 적합 → 뺀 회사 쌍의 맞춘 비율(같은 회사 쌍만)
  const cos = [...new Set(items.map((i) => i.co))], byKey = new Map(items.map((i) => [i.src + ':' + i.id, i]))
  let hit = 0, n = 0
  for (const c of cos) {
    const test = pr.filter((p) => p.same && byKey.get(p.w).co === c); if (!test.length) continue
    const train = pr.filter((p) => byKey.get(p.w).co !== c && byKey.get(p.l).co !== c), t2 = fitBT(train, X)
    hit += acc(test, X, t2) * test.length; n += test.length
  }
  const model = { at: new Date().toISOString(), items: items.length, bySrc: Object.fromEntries(['d48', 'r40', 'h18'].map((s) => [s, items.filter((i) => i.src === s).length])),
    pairs: pr.length, samePairs: pr.filter((p) => p.same).length, companies: cos.length, feat: FEAT, theta: th.map((x) => +x.toFixed(3)),
    trainAcc: +acc(pr, X, th).toFixed(3), looCompanyAcc: n ? +(hit / n).toFixed(3) : null, looN: n,
    note: '판정자: d48·r40 = 제1참모(남헌 채점 페이지 경유), h18 = 남헌 직접. 12월 검수분(평가팩 남헌 칸)은 로컬 파일에서 비어 있어 못 씀.' }
  fs.writeFileSync(OUT + 'bt-items.json', JSON.stringify(items.map((i) => ({ ...i, x: X.get(i.src + ':' + i.id) })), null, 1))
  fs.writeFileSync(OUT + 'bt-model.json', JSON.stringify(model, null, 1))
  console.log(JSON.stringify(model, null, 1))
}

// 판정 지시문. 남헌 원칙(11/29·개정 4·18장 문장)을 줄여 담고, BT 가 가장 확신하는 쌍 3개를 예시로 붙인다(시험 회사와 겹치지 않게).
const SYS = `너는 창업 사례 카드가 한 회사에 얼마나 쓸모 있는지 두 카드를 비교하는 채점자다. ${NOTICE}
기준(남헌 판정 원칙): ① 카드의 해결이 이 회사의 진짜 원인을 직접 푸는가가 1순위. 문제 종류가 다르거나 원인과 안 맞으면(예: 기술 문제에 이메일) 최하.
② 고객과 직접 소통해 원인을 알아내는 방법은 정석이어도 강하다. ③ 간접적인 방법은 "무엇이 다른지 보이게 하는 법"을 구체 예시로 담을 때만 강하다.
④ 누구에게나 할 수 있는 일반론, 이 회사가 실제로 시도할 수 없는 방법, 제품 안 단순 기술 수정, 아이디어 단계 카드는 내린다.
⑤ 회사 상황 중 (추정) 표시가 붙은 문제 하나에만 맞으면 강하지 않다. ⑥ 같은 수준이면 구체적 장치·숫자·실행 절차가 있는 쪽이 낫다.
출력은 JSON 한 줄만: {"better":"A"|"B","conf":"상"|"중"|"하","why":"한 줄"}`
const card = (it) => `회사 상황: ${it.sit}\n카드의 문제: ${it.prob}\n카드의 해결: ${it.sol}`
const ask = (a, b, ex) => `${ex}\n\n[판정할 쌍]\n같은 회사 상황에 카드 A와 B가 있다. 어느 쪽이 이 회사에 더 쓸모 있나?\n\n=== A ===\n${card(a)}\n\n=== B ===\n${card(b)}`

async function judge(N = 24, R = 10) {
  const items = JSON.parse(fs.readFileSync(OUT + 'bt-items.json', 'utf8')), byKey = new Map(items.map((i) => [i.src + ':' + i.id, i]))
  const model = JSON.parse(fs.readFileSync(OUT + 'bt-model.json', 'utf8')), th = model.theta
  const s = (k) => th.reduce((a, t, i) => a + t * byKey.get(k).x[i], 0)
  const all = pairs(items).filter((p) => p.same)
  // 시험 쌍: 회사마다 돌아가며, 등급 차이 큰 것부터(시드 고정 정렬). 예시: 시험 회사 밖 쌍 중 BT 차이가 가장 큰 3개.
  const key = (p) => h(p.w + p.l + 'v71fd-g6')
  const byCo = new Map(); for (const p of all.sort((a, b) => b.gap - a.gap || key(a).localeCompare(key(b)))) { const c = byKey.get(p.w).co; if (!byCo.has(c)) byCo.set(c, []); byCo.get(c).push(p) }
  const test = []; for (let r = 0; test.length < N && r < 50; r++) for (const v of byCo.values()) if (v[r] && test.length < N) test.push(v[r])
  const testCos = new Set(test.map((p) => byKey.get(p.w).co))
  const exPairs = all.filter((p) => !testCos.has(byKey.get(p.w).co)).sort((a, b) => (s(b.w) - s(b.l)) - (s(a.w) - s(a.l))).slice(0, 3)
  const ex = exPairs.length ? '[예시 — 사람이 더 낫다고 본 쪽]\n' + exPairs.map((p, i) => `예시 ${i + 1}\n더 나은 카드:\n${card(byKey.get(p.w))}\n덜한 카드:\n${card(byKey.get(p.l))}`).join('\n\n') : '[예시 없음 — 모든 회사가 시험에 쓰임]'
  fs.writeFileSync(OUT + 'judge-plan.json', JSON.stringify({ N, R, test: test.map((p) => [p.w, p.l]), examples: exPairs.map((p) => [p.w, p.l]), sysSha: h(SYS) }, null, 1))
  const F = OUT + 'judge.jsonl', done = new Set(readJsonl(F).map((x) => x.k))
  const jobs = []
  test.forEach((p, i) => { const flip = key(p) < '8'; jobs.push({ k: `${p.w}>${p.l}#1`, p, aIsW: !flip }) // 1회차: 시드로 A/B 섞음
    if (i < R) jobs.push({ k: `${p.w}>${p.l}#2`, p, aIsW: flip }) }) // 2회차: 순서 반대
  for (const j of jobs) { // CONC=1
    if (done.has(j.k)) continue
    const [a, b] = j.aIsW ? [byKey.get(j.p.w), byKey.get(j.p.l)] : [byKey.get(j.p.l), byKey.get(j.p.w)]
    try {
      const r = await llmJson({ model: M.opus, system: SYS, user: ask(a, b, ex), stage: 'g6-judge', unit: j.k })
      const pickW = (r.better === 'A') === j.aIsW
      fs.appendFileSync(F, JSON.stringify({ k: j.k, w: j.p.w, l: j.p.l, gap: j.p.gap, aIsW: j.aIsW, better: r.better, pickW, conf: r.conf, why: r.why, model: M.opus }) + '\n')
      console.log(j.k, pickW ? '맞음' : '틀림', r.conf, '누적 $' + spent().toFixed(2))
    } catch (e) { console.error('중단', j.k, e.message); break }
  }
}

function score() {
  const rows = readJsonl(OUT + 'judge.jsonl'), first = rows.filter((r) => r.k.endsWith('#1')), second = new Map(rows.filter((r) => r.k.endsWith('#2')).map((r) => [r.k.slice(0, -2), r]))
  const both = first.filter((r) => second.has(r.k.slice(0, -2)))
  const wilson = (k, n) => { if (!n) return null; const z = 1.96, p = k / n, d = 1 + z * z / n, c = (p + z * z / (2 * n)) / d, m = (z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n))) / d; return [+(c - m).toFixed(2), +(c + m).toFixed(2)] }
  const agree = first.filter((r) => r.pickW).length, cons = both.filter((r) => r.pickW === second.get(r.k.slice(0, -2)).pickW).length
  const posA = rows.filter((r) => r.better === 'A').length
  const out = { n: first.length, agreeWithHuman: agree, agreeRate: first.length ? +(agree / first.length).toFixed(3) : null, agreeCI: wilson(agree, first.length),
    byGap: Object.fromEntries([1, 2, 3, 4].map((g) => { const x = first.filter((r) => r.gap === g); return [g, `${x.filter((r) => r.pickW).length}/${x.length}`] })),
    rejudged: both.length, consistent: cons, consistentRate: both.length ? +(cons / both.length).toFixed(3) : null, chosePositionA: `${posA}/${rows.length}`, usd: +spent().toFixed(2) }
  fs.writeFileSync(OUT + 'judge-score.json', JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1))
}

function selftest() {
  // 특징 0번이 클수록 이기는 합성 자료 → θ0 > 0, 학습 정확도 1
  const X = new Map([['a', [1, 0]], ['b', [0.5, 0]], ['c', [0, 0]]]), pr = [{ w: 'a', l: 'b' }, { w: 'b', l: 'c' }, { w: 'a', l: 'c' }]
  const th = fitBT(pr, X); if (!(th[0] > 0) || acc(pr, X, th) !== 1) throw new Error('BT 적합 실패 ' + th)
  if (pairs([{ src: 's', id: 1, co: 'x', g: 2 }, { src: 's', id: 2, co: 'x', g: 2 }, { src: 't', id: 3, co: 'x', g: 0 }]).length !== 0) throw new Error('같은 등급·다른 출처는 쌍이 아니어야 함')
  console.log('selftest ok')
}

const [cmd, a1, a2] = process.argv.slice(2)
if (cmd === 'fit') fit()
if (cmd === 'judge') await judge(Number(a1 ?? 24), Number(a2 ?? 10))
if (cmd === 'score') score()
if (cmd === 'selftest') selftest()
