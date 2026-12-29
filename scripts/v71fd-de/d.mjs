// v71fd 단계 D — 카드 다시 뽑기(칸마다 원문 인용 강제) + Opus 칸별 검수.
//   node d.mjs sample <n> <ids.json>                 풀 스냅샷에서 표본 id 고정(층: 스타터 성공/스타터 실패·섞임/외부)
//   node d.mjs extract <ids.json|all> <out.jsonl> [haiku|sonnet]   이야기(원문) 단위 1회 호출, 이어 돌리기
//   node d.mjs review <d.jsonl> <rev.jsonl> [n=50]   Opus 칸별 판정 → 칸별 정확도 출력
//   node d.mjs selftest
// 기존 카드 칸은 건드리지 않는다. 결과는 새 줄(d_* 칸)로만 쓴다. 추론 값은 inf 에 따로, 매칭 점수에 쓰지 않는다.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import { OUT, M, NOTICE, sha, readJsonl, llmJson, pool, quoteOk, norm, loadSources, loadEpisodeQuotes, passage, loadPool, stopped, errKind, halt, LIMIT, recordFail, failCounts } from './lib.mjs'

export const FIELDS = ['goal', 'method', 'result', 'industry', 'size', 'context', 'why', 'works_if', 'fails_if']
export const PROMPT_VER = 'd-v5' // d-v4(Opus 50장): scene 94·works_if 94, 나머지 ≥88, stage 54(근거 있는데 비움 22/23) → d-v5 stage 판단 근거 넓힘(다른 칸 그대로) // d-v3(Opus 50장): scene 80·works_if 84(대부분 원문 있는데 비움) → d-v4 scene 쓰는 순서·비우기 조건·인용 조각 규칙, works_if 찾을 곳, stage 칸 추가 // d-v1(Opus 50장): goal 82·context 84·scene 74 → d-v2(새 표본 50): goal 82·scene 84, 나머지 ≥86 → d-v3 goal 다시 쓰기 단계·scene 메타 서술 금지
export const SYS = `너는 창업 사례 원문에서 "행동 카드"의 칸을 다시 뽑는 추출기다.
${NOTICE}
<source> 는 한 회사 이야기의 원문(영어일 수 있음)이다. <cards> 의 카드마다 그 카드가 가리키는 행동 하나에 대해 칸을 채운다. 카드의 p(문제)·a(해결)·quote(그 행동이 나온 원문 대목)로 어느 행동인지 찾는다.

[공통] 고유명사(회사·사람·제품 이름)는 원문 철자 그대로 쓴다(한글 음역 금지). 원문에 없는 동기·인과·순서·채널을 더하지 않는다. 숫자·나이·기간은 원문 범위 그대로(30 to 40 years old → 30~40세).
[칸] 값(v)은 한국어 1~2문장. 값에 쓴 내용은 전부 인용(q) 안에 있어야 한다 — 인용에 없는 내용을 값에 넣으려면 그 문장도 인용에 더한다. 인용(q)은 그 값을 뒷받침하는 원문 문장을 글자 그대로(번역·요약·생략 부호·고쳐 쓰기 금지). 여러 문장은 " | " 로 잇는다. 머리 칸(Revenue/month: …, Employees: … 같은 줄)도 원문이다.
- goal 목적: 이 행동으로 무엇을 이루려 했나. "해결 가지" 수준으로 쓴다 = 다른 업종 회사도 같은 목적으로 검색할 수 있을 만큼 일반적이고, 무엇을 바꾸려 했는지는 보일 만큼 좁게. 좋은 예: "무료 사용자가 처음 가치를 느끼는 데 걸리는 시간 줄이기", "첫 유료 고객 10명을 광고 없이 확보하기", "해지하려는 고객 붙잡기". 나쁜 예(넓음): "매출 늘리기", "성장하기", "마케팅". 나쁜 예(좁음, 업종·도구가 박힘): "인스타 릴스로 요가복 팔기", "아마존 텍스트 광고 커미션 넘어서기", "클럽 예약 가격 투명하게 하기". 목적 문장에는 업종·제품·플랫폼·도구 이름을 넣지 않는다(그런 것은 method·industry 칸에 쓴다). 목적은 행동 전에 이루려던 것이다 — 나중에 생긴 결과나 얻은 교훈을 목적으로 쓰지 않는다. 인용(q)은 그 의도·필요가 드러난 문장이어야 한다(결과 문장 아님). 동사로 끝낸다(~하기).
  goal 쓰는 순서: ① 이 회사의 구체 목적을 속으로 적는다 ② 거기서 업종·제품·고객 직업·플랫폼·사건 이름을 지운다 ③ 남은 뜻이 "누가 무엇을 하게/덜 하게 만들려 했나"로 서는지 본다. 예) "AI 헤드샷 품질 높이기" → "생성 결과물 품질을 고객이 쓸 수준으로 끌어올리기" / "구직자 검색 유입 늘리기" → "검색 상위 노출로 첫 사용자 유입 만들기" / "수영장에 다시 가게 하기" → "구매 고객이 제품을 쓰는 활동을 계속 이어가게 하기" / "창업자 실종을 알리기" → "서비스 위기를 이용자에게 알리고 신뢰 지키기".
- method 방법: 어떻게 했나. 누구에게·무엇을·어떤 순서로. 원문의 숫자·실제 문구·도구 이름을 살린다.
- result 결과: 결과 숫자(있으면 숫자와 기간). grade 를 따로: "A" = 회사 밖에서 확인할 수 있는 숫자(공개 지표, 언론·제3자 측정, 검증된 결제 데이터, 상장사 공시) / "B" = 창업자가 스스로 밝힌 숫자 / "C" = 숫자 없이 서술만.
- industry 업종: 무엇을 누구에게 파는 회사인가(예: "B2B SaaS — 치과 예약 관리").
- size 규모: 이 행동을 할 때(또는 글 시점) 팀 인원·매출·사용자 수. 어느 시점 값인지 적는다. 머리 칸(Revenue/month 등)은 글을 쓴 회사의 글 시점 값이다 — 카드가 다른 회사 이야기면 쓰지 않는다. 원문에 규모 숫자가 있으면 비우지 않는다.
- context 맥락: 이 행동을 할 때의 단계(출시 전/첫 고객/매출 있음)·고객(누구)·채널(어디서) 중 원문에 있는 것. 글 시점 숫자를 행동 시점 상황으로 쓰지 않는다. 원문이 잇지 않은 두 사실을 엮지 않는다.
- why 왜 통했나(또는 왜 안 됐나): 원문이 밝힌 작동 원리·이유("so ~ was a factor", "because", 소제목의 교훈 포함). 결과를 되풀이하지 않는다. 원문을 끝까지 찾아보고 정말 없을 때만 원문 없음.
- works_if 통하는 조건: 원문이 "이럴 때 먹힌다/우리는 ~였기 때문에"라고 밝힌 조건. 이 카드의 행동 자체가 성립한 조건이어야 한다(반대 행동의 효과 문장은 아님). 비우기 전에 원문 끝의 조언·도구·Q&A 단락까지 찾는다. 이런 문장도 근거다: 창업자 조언("Start with ~", "make sure ~"), 시장·고객 조건("most people start with Google"), 반사실("~했다면 더 잘 됐을 것" → 그것이 갖춰졌을 때 통한다), 누구를 찾았을 때 됐다는 서술.
- fails_if 통하지 않는 조건: 원문이 밝힌 실패 조건·한계·"~라면 안 된다". works_if 와 같은 방식으로 원문 끝까지 찾는다.
- (p 문제 계열) 원문에 막혔던 상황·문제 문장이 있으면 context 에 그 상황을 비우지 않는다.
[원문 없음] 원문에 그 칸의 근거 문장이 없으면 {"v":null,"q":null}. 일반 상식이나 짐작으로 채우지 않는다. 짐작이 꼭 필요하면 inf 에만 {"칸이름":"짐작 값"} 으로 따로 적는다(inf 는 "추론" 표시로 저장되고 매칭에 안 쓴다).
[scene 장면] 그 행동이 나오는 대목을 한국어로 다시 쓴 단락. 길이는 공백 포함 170~230자(140자 미만·260자 초과는 저장 안 됨).
  쓰는 순서: ① 원문 전체에서 이 행동에 얽힌 사실을 시간순으로 속으로 뽑는다(언제·누가·무엇을·어떤 문구/도구/숫자로, 그다음 무엇이 일어났나) ② 그 뼈대를 "그때 상황 한 마디 → 한 일(일어난 순서대로) → 결과 숫자"로 새 문장으로 쓴다 ③ 원문 시점 표현을 대조한다.
  비우지 않는다: 원문에 이 행동과 관련된 사실이 둘 이상(예: 시점·한 일·숫자·결과 중 둘)만 있어도 장면을 쓴다. 날짜·기간·인원·금액이 흩어져 있으면 모아서 쓴다. scene 을 ""로 두는 것은 원문에 이 행동이 한 줄 사실로만 나오고 다른 사실이 전혀 없을 때뿐이다.
  직역 금지: 인용 문장을 차례로 번역해 붙이지 않는다. 문장 순서는 원문 순서가 아니라 일이 일어난 순서다.
  더하지 않는다: 원문이 잇지 않은 인과("그 결과", "덕분에")를 붙이지 않는다. 원문이 "아직 모른다·막 시작했다"고 하면 결과를 지어내지 않는다. 시점 표현은 원문 그대로("last week" 는 "지난주", 대화 직후로 당기지 않는다). 숫자의 단위·기간은 원문이 밝힌 만큼만(“$100K in May” 를 "월 $100K" 로 단정하지 않는다). 원문의 숫자·고유명사·실제 문구는 빠뜨리지 않는다. 창업자 말은 짧게 따옴표로 하나까지.
  메타 서술 금지: "원문은 ~라고 한다", "수치는 밝히지 않았다" 같은 문장으로 분량을 채우지 않는다.
  scene_q: 장면의 근거 원문 구절을 글자 그대로 " | " 로 2~5개. 각 조각은 원문에서 그대로 복사한 한 문장 이하(번역·생략 부호·고쳐 쓰기 금지 — 한 글자라도 다르면 장면 전체가 버려진다).
[stage 단계] 이 행동을 할 때 회사 단계: "prelaunch"(출시 전) / "zero_rev"(출시했으나 매출 0) / "early_rev"(첫 매출 뒤, 아직 초기) / "growing"(매출이 자리 잡고 성장 중). {"v":"단계","q":"근거 원문"}. 단계를 직접 말한 문장이 없어도 행동 시점 전후 사실로 판단해 채운다 — 대부분의 원문에 근거가 있다:
  · 행동이 출시·첫 판매보다 앞이면(책을 쓰다가, 개발 중, 출시 준비) prelaunch / 출시했지만 무료로만 운영·첫 매출 전이면 zero_rev.
  · 행동 시점에 첫 고객·첫 주문이 생긴 뒤이고 매출이 작거나(월 $10K 미만, 고객 몇 명) "early on"·"since launch" 초기면 early_rev.
  · 행동 시점에 이미 매출이 자리 잡았거나 해마다 늘고 있으면(월 $10K 이상, 연 매출 성장, 직원 여럿, ARR $1M) growing.
  · 시점 맞추기: 행동이 "지난 1년·최근·지금도 하는 일"이면 글 시점 숫자(머리 칸 Revenue/month 포함)를 쓴다. 행동이 과거 특정 시점이면 그 시점 무렵의 숫자·사건 문장을 쓴다(글 시점 값을 과거 행동에 쓰지 않는다).
  q 에는 판단 근거가 된 원문 문장(시점·매출·출시 사실)을 글자 그대로. 원문에 행동 시점을 짐작할 사실이 하나도 없을 때만 {"v":null,"q":null}.
출력은 JSON 하나만: {"cards":[{"id":"k1","goal":{"v":"","q":""},"method":{"v":"","q":""},"result":{"v":"","q":"","grade":"B"},"industry":{"v":"","q":""},"size":{"v":"","q":""},"context":{"v":"","q":""},"why":{"v":null,"q":null},"works_if":{"v":null,"q":null},"fails_if":{"v":null,"q":null},"scene":"","scene_q":"","stage":{"v":null,"q":null},"inf":{}}]} — 받은 id 전부, 한 번씩.`

const hangul = (s) => String(s ?? '').length // 공백 포함 글자 수, 150~250 ±10 허용
// 모델 답 → 저장 줄. 인용 대조 실패 값은 칸에서 빼 inf 로 옮긴다(추론 취급).
export function check(raw, nt) {
  const d = { status: {}, inf: { ...(raw.inf ?? {}) } }
  for (const f of FIELDS) {
    const x = raw[f] ?? {}, v = x.v == null || String(x.v).trim() === '' ? null : String(x.v).trim()
    if (!v) { d[f] = null; d.status[f] = '원문 없음'; continue }
    if (quoteOk(x.q, nt)) { d[f] = { v, q: x.q, ...(f === 'result' ? { grade: ['A', 'B', 'C'].includes(x.grade) ? x.grade : 'C' } : {}) }; d.status[f] = '인용' }
    else { d[f] = null; d.inf[f] = v; d.status[f] = '인용 불일치→추론' }
  }
  const STAGES = ['prelaunch', 'zero_rev', 'early_rev', 'growing'], st = raw.stage ?? {}
  d.stage = STAGES.includes(st.v) && quoteOk(st.q, nt) ? { v: st.v, q: st.q } : null
  d.status.stage = d.stage ? '인용' : STAGES.includes(st.v) ? '인용 불일치' : '원문 없음'
  const sc = String(raw.scene ?? '').trim(), n = hangul(sc)
  d.scene = sc && quoteOk(raw.scene_q, nt) && n >= 140 && n <= 260 ? { v: sc, q: raw.scene_q, len: n } : null
  d.status.scene = d.scene ? '인용' : !sc ? '원문 없음' : n < 140 || n > 260 ? `길이 ${n}` : '인용 불일치'
  return d
}

export const MAX_FAIL = 3 // v71fg-3: 같은 카드 실패 3번이면 재처리에서 건너뛴다(사유는 fails*.jsonl)
const SALT = process.env.SALT ?? 'v71fd-d|'
// 조각: SHARD=k/n 이면 이야기 id 해시 % n === k 인 이야기만(같은 이야기의 카드는 한 조각에). 비우면 전부(PC).
export const inShard = (story, spec = process.env.SHARD) => { if (!spec) return true; const [k, n] = spec.split('/').map(Number); return parseInt(sha('v71fe|' + story).slice(0, 8), 16) % n === k }
const STRAT = (k) => (k.origin !== 'starterstory' ? 'ext' : k.res === 'positive' ? 'ss_pos' : 'ss_neg')
const [cmd, ...args] = process.argv.slice(2)

if (cmd === 'sample') {
  const [n, file] = [Number(args[0] ?? 60), args[1]], cards = loadPool()
  const q = { ss_pos: Math.round(n * 0.5), ss_neg: Math.round(n * 0.25) }; q.ext = n - q.ss_pos - q.ss_neg
  const pick = []
  for (const s of Object.keys(q)) pick.push(...cards.filter((k) => STRAT(k) === s).sort((a, b) => (sha(SALT + a.id) < sha(SALT + b.id) ? -1 : 1)).slice(0, q[s]).map((k) => k.id))
  fs.writeFileSync(file, JSON.stringify({ made: new Date().toISOString(), pool_sha: sha(fs.readFileSync(process.env.V71FD_POOL ?? 'C:/Users/DCU/Desktop/결론서자동화/solution_loop/card_pool_v2.jsonl')), rule: `sha256(${SALT}id) 오름차순, 층 50/25/25`, ids: pick }, null, 1))
  console.log('표본', pick.length, q)
}

if (cmd === 'extract') {
  const [ids, out, mk = 'haiku'] = args, model = M[mk]
  const all = loadPool(), want = ids === 'all' ? null : new Set(JSON.parse(fs.readFileSync(ids, 'utf8')).ids)
  // V71FD_SKIP = 쉼표로 이은 다른 결과 파일(PC 의 d-full.jsonl·다른 조각 파일) — 거기 있는 id 도 건너뛴다. 쓰기는 out 하나에만.
  const done = new Set([out, ...(process.env.V71FD_SKIP ?? '').split(',').filter(Boolean)].flatMap((f) => readJsonl(f).map((x) => x.id)))
  // v71fg-3: 실패 기록(fails*.jsonl)이 있는 카드는 본 D 에서 미루고, V71FD_RETRY=1(재처리)일 때만 집는다. 실패 3번이면 재처리에서도 건너뛴다. 지시문·모델·CLI 는 같다.
  const RETRY = process.env.V71FD_RETRY === '1', fc = failCounts(), pick = (id) => (RETRY ? (fc.get(id) ?? 0) > 0 && fc.get(id) < MAX_FAIL : !fc.has(id))
  const left = all.filter((k) => (!want || want.has(k.id)) && !done.has(k.id) && inShard(k.story)), cards = left.filter((k) => pick(k.id))
  const src = loadSources(cards), eq = loadEpisodeQuotes(cards)
  const groups = [...cards.reduce((m, k) => (m.get(k.story) ?? m.set(k.story, []).get(k.story)).push(k) && m, new Map()).entries()]
  console.log(`D extract ${PROMPT_VER} ${mk}: 카드 ${cards.length} 이야기 ${groups.length} (이미 ${done.size})`)
  if (RETRY) { const sk = left.filter((k) => (fc.get(k.id) ?? 0) >= MAX_FAIL); console.log(`재처리 건너뜀 ${sk.length} 미룸 0`) } else console.log(`재처리 건너뜀 0 미룸 ${left.length - cards.length}`)
  let n = 0, miss = 0
  await pool(groups, Number(process.env.CONC ?? 2), async ([story, ks]) => {
    const s = src.get(story); if (!s) { miss += ks.length; recordFail(ks.map((k) => k.id), 'nosrc'); return }
    try { await one(story, ks, s) } catch (e) { if (!halt.why && !/^멈춤/.test(e.message) && !LIMIT.test(e.message)) recordFail(ks.map((k) => k.id), errKind(e.message)); throw e }
  })
  async function one(story, ks, s) {
    const quote = (k) => k.quote_orig || eq.get(k.id) || ''
    const text = passage(s.text, ks.map(quote)), nt = norm(s.text)
    const user = `<source title="${String(s.title ?? '').replace(/"/g, "'")}">\n${text}\n</source>\n<cards>\n${ks.map((k, i) => JSON.stringify({ id: 'k' + (i + 1), p: k.p, a: k.a, r: k.r, quote: quote(k) })).join('\n')}\n</cards>`
    const j = await llmJson({ model, system: SYS, user, stage: 'D-extract-' + PROMPT_VER, unit: story.slice(0, 60) })
    const got = new Map((j.cards ?? []).map((x) => [x.id, x]))
    const lines = ks.flatMap((k, i) => { const r = got.get('k' + (i + 1)); return r ? [JSON.stringify({ id: k.id, ...check(r, nt), d_model: model, d_prompt: PROMPT_VER, d_at: new Date().toISOString() })] : [] })
    if (lines.length) fs.appendFileSync(out, lines.join('\n') + '\n')
    recordFail(ks.filter((k, i) => !got.has('k' + (i + 1))).map((k) => k.id), 'omit')
    n += lines.length
  }
  const why = stopped()
  console.log('끝', n, '원문 없음 카드', miss, '멈춤', why ?? '-')
  // 3 = 사용 한도 30분 연속, 4 = 비용 상한, 5 = 마감 시각(다음 실행으로). 워크플로가 이 값으로 다음 순서를 건너뛴다.
  process.exitCode = { 'limit-30m': 3, cap: 4, deadline: 5 }[why] ?? 0
}

// Opus 칸별 검수: 원문 대목 + 뽑힌 칸 → 칸마다 맞음/틀림. 맞음 = 값이 원문과 맞고 인용이 값을 뒷받침(원문 없음이면 정말 원문에 없음).
export const RSYS = `너는 사례 카드 검수자다. ${NOTICE}
<source> 원문과 그 원문에서 뽑은 카드 칸(<card>)을 보고, 칸마다 판정한다.
- 값이 있는 칸: 값이 원문 내용과 맞고, 인용(q)이 그 값을 실제로 뒷받침하면 "맞음". 원문과 다르거나, 원문에 없는 내용을 더했거나, 인용과 상관없는 값이면 "틀림".
- 값이 null(원문 없음)인 칸: 원문에 정말 그 칸의 근거가 없으면 "맞음", 원문에 분명히 있는데 놓쳤으면 "틀림".
- goal 은 추가로 "해결 가지" 수준이어야 맞음: 다른 업종도 같은 목적으로 찾을 수 있을 만큼 일반적이되 "매출 늘리기·성장"처럼 넓지 않고 특정 업종·도구가 박혀 좁지 않다. 수준이 어긋나면 틀림.
- result.grade: A=회사 밖에서 확인 가능한 숫자, B=자기 신고 숫자, C=숫자 없음. 등급이 틀리면 result 를 틀림.
- stage: 이 행동 시점의 회사 단계(prelaunch 출시 전/zero_rev 매출 0/early_rev 첫 매출 뒤 초기/growing 성장 중)가 인용으로 뒷받침되면 맞음, 시점이 어긋나거나(글 시점 값을 행동 시점에 씀) 단계가 틀리면 틀림. null 이면 원문에 단계 근거가 정말 없을 때만 맞음.
- scene: 150~250자 한국어 장면으로, 원문에 없는 사실·숫자가 없고 행동의 순서·숫자·문구가 살아 있으면 맞음. 원문을 길게 직역만 했거나 사실이 틀리면 틀림. null 이면 원문에 장면이 정말 없을 때만 맞음.
출력 JSON 하나만: {"items":[{"id":"x1","goal":"맞음","method":"맞음","result":"맞음","industry":"맞음","size":"맞음","context":"맞음","why":"맞음","works_if":"맞음","fails_if":"맞음","scene":"맞음","stage":"맞음","note":"틀린 칸만 한 줄씩 이유"}]}`
const RF = [...FIELDS, 'scene', 'stage']
if (cmd === 'review') {
  const [dfile, out, n = 50] = args
  const done = new Set(readJsonl(out).map((x) => x.id))
  const rows = readJsonl(dfile).sort((a, b) => (sha('v71fd-drev|' + a.id) < sha('v71fd-drev|' + b.id) ? -1 : 1)).slice(0, Number(n)).filter((x) => !done.has(x.id))
  const byId = new Map(loadPool().map((k) => [k.id, k])), cards = rows.map((r) => byId.get(r.id))
  const src = loadSources(cards), eq = loadEpisodeQuotes(cards)
  const groups = [...rows.reduce((m, r) => { const s = byId.get(r.id).story; return (m.get(s) ?? m.set(s, []).get(s)).push(r) && m }, new Map()).entries()]
  await pool(groups, Number(process.env.CONC ?? 2), async ([story, rs]) => {
    const s = src.get(story), ks = rs.map((r) => byId.get(r.id))
    const text = passage(s.text, ks.map((k) => k.quote_orig || eq.get(k.id) || ''))
    const view = (r) => Object.fromEntries([...RF.map((f) => [f, r[f] ?? null]), ['p', byId.get(r.id).p], ['a', byId.get(r.id).a]])
    const user = `<source>\n${text}\n</source>\n${rs.map((r, i) => `<card id="x${i + 1}">\n${JSON.stringify(view(r))}\n</card>`).join('\n')}`
    const j = await llmJson({ model: M.opus, system: RSYS, user, stage: 'D-review', unit: story.slice(0, 60) })
    const got = new Map((j.items ?? []).map((x) => [x.id, x]))
    const lines = rs.flatMap((r, i) => { const v = got.get('x' + (i + 1)); return v ? [JSON.stringify({ id: r.id, d_prompt: r.d_prompt, ...Object.fromEntries(RF.map((f) => [f, v[f]])), note: v.note ?? '', status: r.status })] : [] })
    if (lines.length) fs.appendFileSync(out, lines.join('\n') + '\n')
  })
  const rev = readJsonl(out), acc = {}
  for (const f of RF) { const ok = rev.filter((x) => x[f] === '맞음').length, bad = rev.filter((x) => x[f] === '틀림').length; acc[f] = { ok, bad, pct: ok + bad ? Math.round((1000 * ok) / (ok + bad)) / 10 : null, filled: rev.filter((x) => x.status?.[f] === '인용').length } }
  console.log(JSON.stringify({ n: rev.length, acc }, null, 1))
  fs.writeFileSync(out.replace(/\.jsonl$/, '.acc.json'), JSON.stringify({ n: rev.length, acc }, null, 1))
}

if (cmd === 'selftest') {
  const nt = norm('Revenue/month: $5K\n\nWe emailed 40 dentists and 12 replied within a day. It worked because they hate phone calls.')
  const d = check({ goal: { v: '첫 고객 찾기', q: 'We emailed 40 dentists' }, method: { v: '치과 40곳 메일', q: 'we emailed 40 dentists and 12 replied' }, result: { v: '12곳 답장', q: '12 replied within a day', grade: 'Z' }, why: { v: '전화 싫어함', q: 'they love phone calls' }, size: { v: '월 5천 달러', q: 'Revenue/month: $5K' }, scene: '가'.repeat(200), scene_q: 'We emailed 40 dentists' }, nt)
  assert.equal(d.status.goal, '인용'); assert.equal(d.result.grade, 'C'); assert.equal(d.why, null); assert.equal(d.inf.why, '전화 싫어함'); assert.equal(d.status.why, '인용 불일치→추론')
  assert.equal(d.status.industry, '원문 없음'); assert.equal(d.status.size, '인용'); assert.equal(d.scene.len, 200)
  assert.equal(check({ stage: { v: 'early_rev', q: 'Revenue/month: $5K' } }, nt).stage.v, 'early_rev'); assert.equal(check({ stage: { v: 'big', q: 'Revenue/month: $5K' } }, nt).stage, null)
  assert.equal(check({ scene: '짧다', scene_q: 'We emailed 40 dentists' }, nt).scene, null)
  // 조각: 3조각이 겹치지 않고 전부 덮는다
  const st = Array.from({ length: 300 }, (_, i) => 'story-' + i), parts = [0, 1, 2].map((k) => st.filter((x) => inShard(x, k + '/3')))
  assert.equal(parts.flat().length, 300); assert.equal(new Set(parts.flat()).size, 300); assert.ok(parts.every((p) => p.length > 60))
  assert.equal(inShard('x', ''), true)
  // v71fg-3: 6·9조각도 겹침·빠짐 없음(조각 수가 바뀌어도 건너뛰기는 id 단위 — done 집합은 모든 d-full*.jsonl 의 id)
  for (const n of [6, 9]) { const p = Array.from({ length: n }, (_, k) => st.filter((x) => inShard(x, k + '/' + n))); assert.equal(p.flat().length, 300); assert.equal(new Set(p.flat()).size, 300); assert.ok(p.every((q) => q.length > 0)) }
  // 공개 로그에는 종류만: 모델 답이 섞인 메시지는 json 으로, 한도 문구는 limit 으로
  assert.equal(errKind('JSON 아님: 429 rate limit 원문'), 'json'); assert.equal(errKind('Claude AI usage limit reached|1734'), 'limit'); assert.equal(errKind('exit 1 API Error: 529 overloaded'), 'limit'); assert.equal(errKind('비용 상한 도달 300'), 'cap')
  assert.equal(errKind("You've hit your session limit · resets 4pm"), 'limit'); assert.equal(errKind('Limit hit. Resets at 5pm'), 'limit'); assert.equal(errKind('exit 1 something exceeded the 32000 output token maximum'), 'exit')
  console.log('selftest ok')
}
