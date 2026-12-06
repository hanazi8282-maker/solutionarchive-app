// askTurn — 진단 건(run)에 묶이지 않는 질문 1건. lib/consult/agent.ts 의 도구 호출 JSON 프로토콜을 따르되 도구는 읽기만.
import { activePath, consultLlmJson } from '../consult/llm.ts'
import { loadViabilityRules } from '../consult/agent.ts'
import { CATEGORIES, MECHANISMS, caseLine, type CaseRow } from '../consult/cases-validate.ts'
import { db } from '../consult/runs.ts'
import { loadFeed, type FeedFilters } from '../signals/feed.ts'
import { UNTRUSTED_INPUT_NOTICE } from '../llm/untrusted-input.ts'
import {
  ASK_MAX_TOKENS, CASE_ARGS_HINT, LOOKUP_FAILED, MAX_STEPS, NO_EVIDENCE, UNSAFE_ANSWER,
  answerViolations, emptyEvidence, evidenceCount, fixCaseArgs, hasPercent, parseAskStep, redactSources, showableKo, validateAskArgs,
  type AskStep, type AskTool, type Evidence,
} from './guard.ts'
import type { Message } from './store.ts'

const SYSTEM = `당신은 소프트웨어를 만드는 대표님의 질문에, 도구로 조회한 근거만으로 답합니다.
${UNTRUSTED_INPUT_NOTICE}
규칙: 합니다체, 장식어 없음, 600자 이내, 답은 한국어. 근거에 없는 사실·숫자를 쓰지 않습니다. 확률·퍼센트를 쓰지 않습니다.
글을 가져온 곳(사이트·스토어·매체 이름)을 쓰지 않습니다. 원문 인용은 근거의 한국어 문장을 글자 그대로, 130자 이내로만 씁니다. 외국어 원문은 인용하지 않습니다.
사용할 수 있는 도구(한 번에 하나):
- search_cases: {"category":"${CATEGORIES.join('|')}","mechanism":"${MECHANISMS.join('|')}"} 중 하나 이상. 비슷한 회사 사례.
  category 와 mechanism 은 서로 다른 목록이고 값은 목록의 글자 그대로만 씁니다(예: 가격 질문 → mechanism "pricing", 구독 → "subscription"). 목록에 없는 말은 쓰지 않습니다.
- search_voc: {"signal":"pain|demand|objection","keywords":["한국어 낱말 1~5개"]}. 최근 사용자 후기. signal 은 생략 가능.
- get_viability_rules: {"segment":"P|S|M|E"}. 출시 전 점검 질문과 실패 유형(P=개인·마이크로, S=중소기업, M=중견, E=대기업 고객).
답하기 전에 반드시 도구를 한 번 이상 씁니다. 질문과 맞는 근거가 없으면 없다고 답합니다.
출력은 JSON 객체 하나만: {"tool":"이름","args":{...}} 또는 {"final":"답변"}.`

const STEP_LABEL: Record<AskTool, string> = {
  search_cases: '사례를 찾고 있습니다',
  search_voc: '후기를 찾고 있습니다',
  get_viability_rules: '생존 가능성 규칙을 확인하고 있습니다',
}

/** 도구 하나 실행 → 모델에게 보여 줄 값 + 화면 근거 카드에 더할 것. */
async function runTool(tool: AskTool, args: Record<string, unknown>, ev: Evidence): Promise<unknown> {
  if (tool === 'get_viability_rules') {
    const rules = loadViabilityRules()
    // 규칙 파일에는 비율·출처 이름이 섞여 있다 — 점검 질문과 실패 유형의 이름·정의만, 그중 퍼센트 없는 것만 쓴다.
    const gates = ((rules.gates as { stage0_prelaunch?: { question: string; green: string; red: string }[] }).stage0_prelaunch ?? [])
      .map((g) => ({ title: g.question, detail: `통과: ${g.green} / 탈락: ${g.red}` }))
    const modes = Object.values(rules.failure_modes as Record<string, { name: string; definition: string }>)
      .map((f) => ({ title: `실패 유형: ${f.name}`, detail: f.definition }))
    const list = [...gates, ...modes]
      .map((r) => ({ title: redactSources(r.title), detail: redactSources(r.detail) }))
      .filter((r) => !hasPercent(`${r.title} ${r.detail}`))
      .slice(0, 12)
    for (const r of list) if (!ev.rules.some((x) => x.title === r.title)) ev.rules.push(r)
    return { segment: args.segment, rules: list }
  }
  const sb = await db()
  if (tool === 'search_cases') {
    const { data, error } = await sb.rpc('case_retrieve', { p_category: args.category, p_mechanism: args.mechanism, p_outcome: null, p_decision_keyword: null, p_limit: 6 })
    if (error) throw new Error(`사례 조회 실패: ${error.message}`)
    const found = ((data ?? []) as CaseRow[]).map(caseLine).filter((c) => c !== null).slice(0, 3)
    for (const c of found) if (!ev.cases.some((x) => x.name === c.name)) ev.cases.push({ name: redactSources(c.name), what: showableKo(c.what) })
    return found.map((c) => ({ name: c.name, what: redactSources(c.what), note: '참고용. 가격·전환 지표 없음' }))
  }
  const f: FeedFilters = { kind: 'saas', source: null, signal: (args.signal as FeedFilters['signal']) ?? null, impact: null, page: 1 }
  const feed = await loadFeed(sb, f)
  if (feed.status !== 'ok') throw new Error(`후기 조회 실패: ${feed.reason}`)
  const keywords = args.keywords as string[]
  // ponytail: 최근 판정 50건 안에서 낱말 대조. 전체 검색이 필요해지면 DB 쪽 검색 함수를 만든다(스키마 변경).
  const found = feed.items
    .filter((i) => { const hay = `${i.reason ?? ''} ${i.excerpt} ${i.project ?? ''}`.toLowerCase(); return keywords.some((k) => hay.includes(k)) })
    .map((i) => ({ reason: redactSources(i.reason ?? ''), quote: showableKo(i.excerpt) }))
    .filter((v) => v.reason && !hasPercent(`${v.reason} ${v.quote ?? ''}`))
    .slice(0, 4)
  for (const v of found) if (!ev.voc.some((x) => x.reason === v.reason)) ev.voc.push(v)
  return found
}

/** CONSULT_LLM=mock(또는 키 없음)일 때의 데모 단계. 숫자·인용 없이 도구 경로만 그대로 탄다. */
function mockStep(question: string, step: number): string {
  if (/날씨|주가|환율/.test(question)) return JSON.stringify({ final: '데모 응답입니다.' })
  if (step > 0) return JSON.stringify({ final: '데모 응답입니다. 실제 모델 대신 정해 둔 문장을 보여 드립니다.\n\n아래 근거 보기에서 이번 질문에 조회한 항목을 확인해 주십시오. 먼저 고객이 겪는 문제를 한 문장으로 적고, 돈을 낼 의사를 보여 주는 행동이 있었는지 확인하십시오.' })
  if (/후기|불만/.test(question)) return JSON.stringify({ tool: 'search_voc', args: { keywords: ['결제', '무료', '체험'] } })
  if (/접어|실패|신호|검증/.test(question)) return JSON.stringify({ tool: 'get_viability_rules', args: { segment: 'P' } })
  return JSON.stringify({ tool: 'search_cases', args: { category: 'SaaS', mechanism: 'pricing' } })
}

export async function askTurn(o: {
  runId: string; owner: string; question: string; history: Message[]; onStep: (label: string) => void
}): Promise<{ text: string; evidence: Evidence }> {
  const ev = emptyEvidence()
  const history = o.history.slice(-6).map((m) => `${m.role === 'user' ? '대표님' : '답변'}: ${m.content.slice(0, 600)}`).join('\n')
  const mock = activePath('ask') === 'mock'
  let scratch = ''
  let seen = ''
  let toolFailed = false
  let rejected = false
  let caseArgsMisses = 0
  const called = new Set<string>()
  for (let step = 0; step < MAX_STEPS; step++) {
    if (step === MAX_STEPS - 1 && evidenceCount(ev) > 0) scratch += '\n\n[마지막 단계입니다. 도구를 더 쓰지 말고 {"final":"답변"} 으로 답하세요.]'
    let s: AskStep
    try {
      const r = await consultLlmJson({
        runId: o.runId, owner: o.owner, purpose: 'chat', scope: 'ask', tag: 'sonnet', system: SYSTEM,
        user: `지금까지 대화:\n${history}\n\n대표님 질문: ${o.question}${scratch}`,
        maxTokens: ASK_MAX_TOKENS,
        ...(mock ? { mockText: mockStep(o.question, step) } : {}),
      })
      s = parseAskStep(r.data)
    } catch (e) {
      // 형식 오류만 되묻는다. 비용 기록 실패 같은 오류는 위로 던진다.
      if (!(e instanceof SyntaxError) && !/형식 오류|JSON/.test(e instanceof Error ? e.message : '')) throw e
      scratch += '\n\n[형식 오류: {"tool":...} 또는 {"final":"답변"} 중 JSON 객체 하나만 출력하세요.]'
      continue
    }
    if (s.kind === 'final') {
      if (evidenceCount(ev) === 0) return { text: toolFailed ? LOOKUP_FAILED : NO_EVIDENCE, evidence: ev }
      const bad = answerViolations(s.text, seen, o.question)
      if (!bad.length) return { text: s.text, evidence: ev }
      rejected = true
      console.error('[ask] answer rejected:', bad.join(', ')) // 이유만 남긴다. 답변 본문은 로그에 쓰지 않는다.
      scratch += `\n\n[답변 거절: ${bad.join(', ')}. 규칙을 지켜 다시 쓰세요.]`
      continue
    }
    // 같은 도구·같은 인자를 또 부르면 실행하지 않고 답하라고 돌려보낸다 — 모델이 같은 조회만 되풀이하다 단계를 다 쓰던 것(칩 2)을 막는다.
    const sig = `${s.tool}:${JSON.stringify(s.args)}`
    if (called.has(sig)) {
      scratch += '\n\n[이미 조회한 도구·인자입니다. 위 결과만으로 {"final":"답변"} 을 내세요. 근거가 부족하면 부족하다고 답하세요.]'
      continue
    }
    called.add(sig)
    o.onStep(STEP_LABEL[s.tool])
    let out: string
    let toolArgs: Record<string, unknown> = s.args
    if (s.tool === 'search_cases') {
      const fix = fixCaseArgs(s.args)
      if (!fix.ok) {
        // 못 맞추면 바꾸지 않는다. 한 번은 허용 목록을 알려 다시 쓰게 하고, 또 틀리면 사례 근거 없음으로 둔다(조회 실패가 아니다).
        caseArgsMisses += 1
        scratch += caseArgsMisses === 1 ? `\n\n${CASE_ARGS_HINT}` : '\n\n[search_cases 는 맞는 분류를 못 찾았습니다. 사례 근거는 없다고 답하거나 다른 도구를 쓰세요.]'
        continue
      }
      toolArgs = fix.args
      if (fix.changed && !ev.searched?.includes(fix.changed)) ev.searched = [...(ev.searched ?? []), fix.changed]
    }
    try {
      out = JSON.stringify(await runTool(s.tool, validateAskArgs(s.tool, toolArgs), ev)).slice(0, 2500)
      seen += `\n${out.replace(/\\n/g, ' ').replace(/\\"/g, '"')}`
    } catch (e) {
      console.error('[ask] tool failed:', s.tool, e instanceof Error ? e.message : e)
      toolFailed = true
      out = '{"error":"조회 실패"}'
    }
    scratch += `\n\n[도구 ${s.tool} 결과] ${out}`
  }
  const text = evidenceCount(ev) ? UNSAFE_ANSWER : toolFailed ? LOOKUP_FAILED : rejected ? UNSAFE_ANSWER : NO_EVIDENCE
  return { text, evidence: ev }
}
