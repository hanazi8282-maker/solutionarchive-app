// v71fd D·E 의 DB 입출력 — 오케스트레이터(역할 세션)만 실행한다. 서브에이전트·무인 루프는 실행하지 않는다(CLAUDE.md §10.1).
//   node db-io.mjs export-pairs <raw.json> <pairs.jsonl>   읽기 전용: outcome_pairs_repeated 전량 → 쌍 줄(win/lose 카드 원문 칸 붙임)
//   node db-io.mjs load <d.jsonl> <huk.jsonl> <pairs-judged.jsonl> <failcount.jsonl> [--apply]
//        기본은 드라이런(행 수·충돌만 출력). --apply 일 때만 새 표 3개(20261215000001)에 INSERT … ON CONFLICT DO NOTHING(덮어쓰기 없음).
import fs from 'node:fs'
import { readJsonl, loadPool, loadEpisodeQuotes } from './lib.mjs'

const env = Object.fromEntries(fs.readFileSync('C:/Users/DCU/Desktop/Cowork/SolutionArchive/.env.local', 'utf8').split(/\r?\n/).filter((l) => /^[A-Z_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1).replace(/^"|"$/g, '')]))
const U = env.NEXT_PUBLIC_SUPABASE_URL, K = env.SUPABASE_SERVICE_ROLE_KEY, H = { apikey: K, Authorization: `Bearer ${K}`, 'Content-Type': 'application/json' }
async function all(path, page = 1000) {
  const out = []
  for (let i = 0; ; i += page) {
    const r = await fetch(`${U}/rest/v1/${path}`, { headers: { ...H, Range: `${i}-${i + page - 1}` } })
    if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 200)}`)
    const j = await r.json(); out.push(...j); if (j.length < page) return out
  }
}
const [cmd, ...a] = process.argv.slice(2)
if (cmd === 'export-pairs') {
  const rows = await all('outcome_pairs_repeated?select=*')
  fs.writeFileSync(a[0], JSON.stringify(rows))
  const cols = Object.keys(rows[0] ?? {}); console.log('행', rows.length, '칸', cols.join(','))
  // 칸 이름을 모르는 채로 쓴 코드다(마이그 본문이 SELECT 1 — 정의가 리포에 없음). 아래 규칙으로 못 찾으면 멈추고 칸 목록을 보고한다.
  const pick = (re) => cols.find((c) => re.test(c))
  const ws = pick(/^(pos|win|success)\w*slug/), wi = pick(/^(pos|win|success)\w*(episode_idx|idx)/), ls = pick(/^(neg|lose|fail)\w*slug/), li = pick(/^(neg|lose|fail)\w*(episode_idx|idx)/)
  if (!ws || wi == null || !ls || li == null) throw new Error('쌍 칸을 못 찾음 — 칸 목록을 보고 매핑을 고쳐야 함: ' + cols.join(','))
  const pool = new Map(loadPool().map((k) => [k.id, k])), eq = loadEpisodeQuotes([...pool.values()])
  const card = (id) => { const k = pool.get(id); return k && { id, p: k.p, a: k.a, o: k.o, r: k.r, w: k.w, c: k.c, quote: k.quote_orig || eq.get(id) || '' } }
  const out = []; let miss = 0
  for (const r of rows) { const w = card(`local:${r[ws]}#${r[wi]}`), l = card(`local:${r[ls]}#${r[li]}`); if (!w || !l) { miss++; continue } out.push({ pair_id: `opr:${r[ws]}#${r[wi]}|${r[ls]}#${r[li]}`, source: 'outcome_pairs_repeated', win: w, lose: l }) }
  fs.writeFileSync(a[1], out.map((x) => JSON.stringify(x)).join('\n') + '\n')
  console.log('쌍', out.length, '풀에 없는 카드로 빠짐', miss)
}
if (cmd === 'load') {
  const [dF, hF, pF, fF] = a, apply = a.includes('--apply')
  const fc = new Map(readJsonl(fF).map((x) => [x.id, x]))
  const D = readJsonl(dF).map((x) => ({ card_id: x.id, d_prompt: x.d_prompt, d_model: x.d_model, goal: x.goal, method: x.method, result: x.result, industry: x.industry, size: x.size, context: x.context, why: x.why, works_if: x.works_if, fails_if: x.fails_if, scene: x.scene, inferred: x.inf ?? {}, field_status: x.status ?? {}, fail_same_method_n: fc.get(x.id)?.fail_same_method_n ?? null, fail_same_method_rule: fc.get(x.id)?.fail_same_method_rule ?? null, internal_same_method_win_n: fc.get(x.id)?._internal_same_method_win_n ?? null, internal_success_rate: fc.get(x.id)?._internal_success_rate ?? null }))
  const Hk = readJsonl(hF).map(({ id, huk, label, judge, def, at, ...v }) => ({ card_id: id, def_version: def, judge_model: judge, huk, label, verdict: v }))
  const P = readJsonl(pF).map((x) => ({ pair_id: x.pair_id, source: x.pair_id.startsWith('opr:') ? 'outcome_pairs_repeated' : 'new_fail_cards', win_card_id: x.win_id, lose_card_id: x.lose_id, judge_model: x.judge, same_action: !!x.same_action, opposite_result: !!x.opposite_result, diff_in_source: !!x.diff_in_source, diff: x.diff || null, diff_field: x.diff_field || null, reason: x.reason || null }))
  console.log(JSON.stringify({ apply, card_fields_v2: D.length, card_huk_candidates: Hk.length, outcome_pair_verdicts: P.length }))
  if (!apply) process.exit(0)
  for (const [t, rows] of [['card_fields_v2', D], ['card_huk_candidates', Hk], ['outcome_pair_verdicts', P]])
    for (let i = 0; i < rows.length; i += 500) {
      const r = await fetch(`${U}/rest/v1/${t}`, { method: 'POST', headers: { ...H, Prefer: 'resolution=ignore-duplicates,return=minimal' }, body: JSON.stringify(rows.slice(i, i + 500)) })
      if (!r.ok) throw new Error(`${t} ${i} ${r.status} ${(await r.text()).slice(0, 200)}`)
    }
  console.log('적재 끝(중복은 무시, 덮어쓰기 없음)')
}
