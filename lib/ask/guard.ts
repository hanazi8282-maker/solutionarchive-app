// /ask 순수부 — 단계 파싱, 도구 인자 검증, 답변 검사, 근거 모양. scripts/ask-selftest.mjs 가 node 로 바로 부른다.
import { MAX_STEPS, validateToolArgs } from '../consult/agent-validate.ts'
import { CATEGORIES, MECHANISMS } from '../consult/cases-validate.ts'
import { QUOTE_MAX_KO, quoteLang } from '../analysis/evidence-quotes.ts'

export { MAX_STEPS }
export const ASK_TOOLS = ['search_cases', 'search_voc', 'get_viability_rules'] as const
export type AskTool = (typeof ASK_TOOLS)[number]
export type AskStep = { kind: 'tool'; tool: AskTool; args: Record<string, unknown> } | { kind: 'final'; text: string }

/** 질문 1건의 상한 — 단계 수(MAX_STEPS) × 단계당 출력 토큰, 입력은 글자 수로 자른다. */
export const ASK_MAX_TOKENS = 900
export const QUESTION_MAX = 800
export const ANSWER_MAX = 1500
export const DEFAULT_HOURLY_LIMIT = 20

// 고정 안내문 — 우리 쪽 부족함을 말하지 않고 다음 행동만 안내한다(toneViolations 0건을 셀프테스트가 고정).
export const NO_EVIDENCE = '업종, 주 고객, 지금 고민하는 결정을 한 문장씩 적어 주세요. 그 내용에 맞춰 이번 주에 할 일을 바로 정리해 드리겠습니다.'
export const LOOKUP_FAILED = '잠시 후 다시 시도해 주세요. 같은 질문을 그대로 다시 보내시면 됩니다.'
export const UNSAFE_ANSWER = '정하려는 결정 하나를 한 문장으로 좁혀 다시 보내 주세요. 예를 들어 첫 유료 요금제를 월 구독으로 할지처럼 적어 주시면 바로 쓸 수 있는 권고를 드리겠습니다.'

/** 모델 답을 끝내 못 받았을 때의 고정 안내. 조회가 실패했고 근거도 없으면 다시 시도, 근거가 있거나 답이 거절됐으면 좁혀 묻기, 그 밖은 구체화 요청. */
export const fallbackText = (evidence: number, toolFailed: boolean, rejected: boolean) =>
  toolFailed && !evidence ? LOOKUP_FAILED : evidence || rejected ? UNSAFE_ANSWER : NO_EVIDENCE

export type Evidence = {
  cases: { name: string; what: string | null }[]
  voc: { reason: string; quote: string | null }[]
  rules: { title: string; detail: string }[]
  /** 사례 검색에서 모델이 쓴 값을 허용 분류로 바꿨을 때 그 내용. 바꾸지 않았으면 비어 있다. */
  searched?: string[]
}
export const emptyEvidence = (): Evidence => ({ cases: [], voc: [], rules: [], searched: [] })
export const evidenceCount = (e: Evidence) => e.cases.length + e.voc.length + e.rules.length

export function hourlyLimit(raw: string | undefined): number {
  const n = Number(raw)
  return Number.isInteger(n) && n > 0 ? n : DEFAULT_HOURLY_LIMIT
}

export function parseAskStep(raw: Record<string, unknown>): AskStep {
  if (typeof raw.final === 'string' && raw.final.trim()) return { kind: 'final', text: raw.final.trim().slice(0, ANSWER_MAX) }
  if (typeof raw.tool === 'string' && (ASK_TOOLS as readonly string[]).includes(raw.tool)) {
    const args = raw.args && typeof raw.args === 'object' && !Array.isArray(raw.args) ? (raw.args as Record<string, unknown>) : {}
    return { kind: 'tool', tool: raw.tool as AskTool, args }
  }
  throw new Error('형식 오류: tool 또는 final 이 필요함')
}

// search_cases 인자 보정 — 허용 목록 밖 값을 글자 모양(대소문자·공백·_)과 정해 둔 별칭으로만 가장 가까운 값에 맞춘다.
// 못 맞추면 바꾸지 않는다(엉뚱한 사례가 섞이는 것보다 근거 없음이 낫다).
const key = (s: string) => s.trim().toLowerCase().replace(/[\s_]+/g, '-')
const CATEGORY_ALIAS: Record<string, string> = {
  software: 'SaaS', '소프트웨어': 'SaaS', '교육': 'Education', '인사': 'HR·인사', 'hr': 'HR·인사', '마케팅': 'Marketing', '금융': 'Finance',
  '콘텐츠': 'Content', '건강': 'Health', '생산성': 'Productivity', '글쓰기': 'Writing', '디자인': 'Design', '기술': 'Technology',
}
const MECHANISM_ALIAS: Record<string, string> = {
  '가격': 'pricing', '가격-책정': 'pricing', '가격정책': 'pricing', '요금': 'pricing', price: 'pricing', pricing: 'pricing',
  '구독': 'subscription', subscribe: 'subscription', '무료': 'freemium-plg', freemium: 'freemium-plg', plg: 'freemium-plg',
  '광고': 'paid-ads', ads: 'paid-ads', '유닛이코노믹스': 'unit-economics', '단위경제': 'unit-economics',
  '수요-부재': 'no-market-need', '시장-수요': 'no-market-need', '현금-고갈': 'ran-out-of-cash', '자본-소진': 'ran-out-of-cash',
}
// 모델이 배열로 보내면({"mechanism":["pricing","subscription"]}) 허용 값에 맞는 첫 원소를 쓴다.
const pick = (v: unknown, list: readonly string[], alias: Record<string, string>): string | null => {
  if (Array.isArray(v)) { for (const x of v) { const hit = pick(x, list, alias); if (hit) return hit } return null }
  if (typeof v !== 'string' || !v.trim()) return null
  const k = key(v)
  return list.find((x) => key(x) === k) ?? alias[k] ?? null
}

/** 배열·문자열에서 허용 값에 맞는 것 전부(중복 없이, 보낸 순서대로). */
const pickAll = (v: unknown, list: readonly string[], alias: Record<string, string>): string[] =>
  [...new Set((Array.isArray(v) ? v : [v]).map((x) => pick(x, list, alias)).filter((x): x is string => x !== null))]

export type CaseArgsFix = { ok: true; args: { category: string | null; mechanism: string | null; mechanisms: string[] }; changed: string | null } | { ok: false }

/** 모델이 낸 search_cases 인자를 허용 목록에 맞춘다. changed = 바꾼 내용(없으면 null). 둘 다 못 맞추면 ok:false. */
export function fixCaseArgs(args: Record<string, unknown>): CaseArgsFix {
  let category = pick(args.category, CATEGORIES, CATEGORY_ALIAS)
  let mechanisms = pickAll(args.mechanism, MECHANISMS, MECHANISM_ALIAS)
  // 칸을 바꿔 넣은 경우 — category 에 메커니즘 값, mechanism 에 분류 값.
  if (!category && !mechanisms.length) { category = pick(args.mechanism, CATEGORIES, CATEGORY_ALIAS); mechanisms = pickAll(args.category, MECHANISMS, MECHANISM_ALIAS) }
  const mechanism = mechanisms[0] ?? null // 기존 case_retrieve(폴백)는 하나만 받는다
  if (!category && !mechanism) return { ok: false }
  const was = (v: unknown) => (typeof v === 'string' ? v.trim().slice(0, 30) : Array.isArray(v) ? v.filter((x) => typeof x === 'string').join(', ').slice(0, 30) : '')
  const parts: string[] = []
  if (category && was(args.category) !== category) parts.push(`분류 “${was(args.category) || was(args.mechanism)}” → ${category}`)
  if (mechanism && was(args.mechanism) !== mechanisms.join(', ')) parts.push(`방식 “${was(args.mechanism) || was(args.category)}” → ${mechanisms.join(', ')}`)
  // 요청한 값 중 못 맞춘 쪽은 버린다(맞춘 쪽만으로 검색) — 이것도 바꾼 것이므로 알린다.
  if (was(args.category) && !category) parts.push(`분류 “${was(args.category)}” 는 쓰지 않음`)
  if (was(args.mechanism) && !mechanism) parts.push(`방식 “${was(args.mechanism)}” 는 쓰지 않음`)
  return { ok: true, args: { category, mechanism, mechanisms }, changed: parts.length ? parts.join(', ') : null }
}

/** 질문별 고정 시드(FNV-1a 32비트, 16진수). 같은 질문은 같은 순서, 다른 질문은 다른 순서 — 매번 같은 회사만 나오던 것을 막는다.
 *  node:crypto 를 안 쓰는 이유: 이 파일은 화면 번들에도 들어간다. */
export function caseSeed(question: string): string {
  let h = 0x811c9dc5
  for (const ch of question.trim()) { h ^= ch.codePointAt(0)!; h = Math.imul(h, 0x01000193) >>> 0 }
  return h.toString(16).padStart(8, '0')
}

type RpcResult = { data: unknown; error: { code?: string; message: string } | null }
/** 함수가 아직 없을 때(마이그레이션 미적용) — PostgREST PGRST202 또는 Postgres 42883. 그 밖의 오류는 아니다. */
export const isMissingRpc = (e: { code?: string; message: string } | null) => !!e && (e.code === 'PGRST202' || e.code === '42883')

/** /ask 사례 검색. 새 함수 case_retrieve_ask(요청 방식 겹침 수 → 등급 → 질문별 섞기)를 먼저 부르고,
 *  함수가 없을 때만 기존 case_retrieve(등급 → 회사명)로 돌아간다. 다른 오류는 그대로 돌려준다(삼키지 않는다). */
export async function retrieveAskCases(
  rpc: (fn: string, params: Record<string, unknown>) => PromiseLike<RpcResult>,
  args: { category: string | null; mechanism: string | null; mechanisms?: string[] }, seed: string, limit = 6,
): Promise<RpcResult & { fn: string }> {
  const mechanisms = args.mechanisms?.length ? args.mechanisms : args.mechanism ? [args.mechanism] : null
  const r = await rpc('case_retrieve_ask', { p_category: args.category, p_mechanisms: mechanisms, p_outcome: null, p_decision_keyword: null, p_limit: limit, p_seed: seed })
  if (!isMissingRpc(r.error)) return { ...r, fn: 'case_retrieve_ask' }
  console.error('[ask] case_retrieve_ask missing; falling back to case_retrieve')
  const old = await rpc('case_retrieve', { p_category: args.category, p_mechanism: mechanisms?.[0] ?? null, p_outcome: null, p_decision_keyword: null, p_limit: limit })
  return { ...old, fn: 'case_retrieve' }
}

export const CASE_ARGS_HINT = `[search_cases 인자 오류: category 는 ${CATEGORIES.join('|')} 중 글자 그대로, mechanism 은 ${MECHANISMS.join('|')} 중 글자 그대로 하나 이상 쓰세요. 서로 다른 목록입니다.]`

export const VOC_SIGNALS = ['pain', 'demand', 'objection'] as const

export function validateAskArgs(tool: AskTool, args: Record<string, unknown>): Record<string, unknown> {
  if (tool === 'search_cases') {
    // validateToolArgs 는 문자열 하나만 본다 — 여러 방식(mechanisms)은 허용 목록으로 따로 거른다.
    const base = validateToolArgs(tool, args)
    const mechanisms = (Array.isArray(args.mechanisms) ? args.mechanisms : []).filter((m): m is string => typeof m === 'string' && (MECHANISMS as readonly string[]).includes(m))
    return { ...base, mechanisms: mechanisms.length ? mechanisms : base.mechanism ? [base.mechanism] : [] }
  }
  if (tool !== 'search_voc') return validateToolArgs(tool, args)
  const signal = (VOC_SIGNALS as readonly string[]).includes(args.signal as string) ? (args.signal as string) : null
  const keywords = (Array.isArray(args.keywords) ? args.keywords : [])
    .filter((k): k is string => typeof k === 'string')
    .map((k) => k.trim().toLowerCase())
    .filter((k) => k.length >= 2 && k.length <= 20)
    .slice(0, 5)
  if (!keywords.length) throw new Error('search_voc: keywords 가 필요함')
  return { signal, keywords }
}

// 답변·근거에 싣지 않는 출처 이름. 대표님이 질문에 직접 쓴 이름은 답에서 되받을 수 있다.
const SOURCE_NAMES = /해커\s?뉴스|hacker\s?news|레딧|reddit|구글\s?플레이|google\s?play|플레이\s?스토어|play\s?store|앱\s?스토어|app\s?store|다나와|유튜브|youtube|product\s?hunt|프로덕트\s?헌트|indie\s?hackers|인디\s?해커스?|디스콰이엇|disquiet|velog|벨로그|인프런|요즘\s?it|클리앙|cb\s?insights|chartmogul|saas\s?capital/gi
const PERCENT = /[%％]|퍼센트|확률/

export const redactSources = (s: string) => s.replace(SOURCE_NAMES, '외부 글')
export const hasPercent = (s: string) => PERCENT.test(s)

const squash = (s: string) => s.replace(/\s+/g, ' ').trim()
const numbersIn = (s: string) => (s.match(/\d[\d,]*(?:\.\d+)?/g) ?? []).map((n) => n.replace(/,/g, ''))

/** 모델 답을 화면에 내기 전 검사. 하나라도 걸리면 내지 않는다. seen = 이번 질문에서 모델이 본 근거 글. */
export function answerViolations(answer: string, seen: string, question: string): string[] {
  const hits: string[] = []
  if (PERCENT.test(answer)) hits.push('확률·퍼센트 표시 금지')
  const q = question.toLowerCase()
  if ((answer.match(SOURCE_NAMES) ?? []).some((n) => !q.includes(n.toLowerCase()))) hits.push('출처 이름 노출 금지')
  const known = new Set(numbersIn(`${question}\n${seen}`))
  const body = answer.replace(/^\s*\d{1,2}[.)]\s+/gm, '') // 목록 번호는 숫자 주장이 아니다
  if (numbersIn(body).some((n) => !known.has(n))) hits.push('근거에 없는 숫자 금지')
  for (const m of answer.matchAll(/[“"「『]([^”"」』]{12,})[”"」』]/g)) {
    const quote = squash(m[1])
    if (Array.from(quote).length > QUOTE_MAX_KO) hits.push('인용 130자 초과')
    else if (quoteLang(quote) !== 'ko') hits.push('외국어 원문 인용 금지')
    else if (!squash(`${seen}\n${question}`).includes(quote)) hits.push('근거에 없는 인용 금지')
  }
  if (inventedNames(answer, seen, question).length) hits.push('근거에 없는 이름 금지')
  return [...new Set(hits)]
}

// 회사·제품 이름 지어내기 검사 — 라틴 문자 고유명사만 본다. 한글로 쓴 이름(예: 회사명을 한글로 음차)은 못 잡는다.
// 대문자가 섞인 낱말이 질문·근거에 없고, 일반 용어도 4자 이하 대문자 약어도 아니면 걸린다.
const GENERIC_LATIN = new Set(['saas', 'app', 'web', 'email', 'beta', 'free', 'pro', 'plus', 'premium', 'basic', 'starter', 'team', 'business',
  'enterprise', 'trial', 'onboarding', 'landing', 'pricing', 'freemium', 'growth', 'churn'])
export function inventedNames(answer: string, seen: string, question: string): string[] {
  const known = `${seen}\n${question}`.toLowerCase()
  const words = answer.match(/[A-Za-z][A-Za-z0-9]*(?:[.&'-][A-Za-z0-9]+)*/g) ?? []
  return [...new Set(words.filter((w) => /[A-Z]/.test(w)
    && !(w.length <= 4 && w === w.toUpperCase()) // MRR·CTA·B2B 같은 약어
    && !GENERIC_LATIN.has(w.toLowerCase()) && !known.includes(w.toLowerCase())))]
}

// 받침이 ㅆ 인 음절 전부(했·렸·봤…) — 과거 시제 "~었을" 자리.
const PAST = Array.from({ length: 11172 }, (_, i) => i).filter((i) => i % 28 === 20).map((i) => String.fromCharCode(0xac00 + i)).join('').replace('있', '') // "효과가 있을 것 같습니다"는 앞일 짐작
// 답변 말투 — 우리 쪽 부족함·얼버무림. 능력의 "~할 수 있습니다"는 걸지 않는다("일/있을 수 있습니다", "수도 있습니다"만).
const TONE_BANNED: [string, RegExp][] = [
  ['부족합니다', /부족합니다/],
  ['찾지 못', /찾지\s?못/],
  ['확인할 수 없', /확인할\s?수\s?없/],
  ['제한적', /제한적/],
  ['한계', /한계/],
  ['데이터가 적', /데이터가\s?적/],
  ['근거가 약', /근거가\s?약/],
  ['추측입니다', /추측입니다/],
  ['가정', /가정입니다|가정하면/],
  ['단정할 수 없', /단정할\s?수\s?없/],
  ['불확실', /불확실/],
  ['~일 수 있습니다', /(?:일|있을|없을|했을|였을|됐을|되었을)\s+수\s?있|수도\s?있/],
  ['가능성이 있습니다', /가능성이\s?있/],
  ['~로 보입니다', /로\s?보입니다/],
  // 사례 데이터는 이름·결과·수익 방식뿐 — 지난 효과·성공 원인·후기 묶음을 단정하는 문장. 앞일 권고(효과적입니다·효과가 있을 것 같습니다)는 통과.
  ['지난 효과 주장', /효과(?:가|를)?\s?(?:있었|봤|보았|거뒀|거두었|냈|내었)|효과적이었|효과를\s?본/],
  ['성공 원인 주장', /(?:으로|로|해|해서|하여|하며|하면서|덕분에)\s?성공(?:했|한|하였|시켰|을\s?거두)/],
  ['후기 묶음', /몰려\s?(?:있|들)|몰렸/],
  ['지난 일 짐작', new RegExp(`[${PAST}]을\\s?것\\s?같`)], // 올렸을·했을·봤을 것 같습니다
  ['자료 없음', /(?:자료|근거|사례|데이터|정보|후기)[^.!?\n]{0,20}없(?:습니다|어요|음|다)/],
]
const NO_CASE_LINK = /비슷한\s?(?:상황|사례)/
const LIKELY = /것\s?같습니다/g
export const LIKELY_MAX = 3
export type ToneOpts = { noCases?: boolean; question?: string; caseNames?: string[] }

// 후기 요약(reason)은 판정 모델이 쓴 글이다. 따옴표 없이 "썼다·적었다·남겼다"로 사용자에게 돌리면 지어낸 인용이 된다.
const WROTE = /(?:썼|적었|남겼|적어\s?두었|적어\s?놓았|밝혔)/
const HAS_QUOTE = /[“"「『]/
// 사례를 가리키는 말. 이런 문장에는 수익 방식만 — 권고·효과·설계 말이 붙으면 사례 회사가 한 일처럼 읽힌다.
const CASE_REF = /(?:두|세|네|여러)\s?(?:곳|회사|사례)\s?(?:모두|다|들)|모든\s?(?:회사|사례)|이\s?(?:사례|회사)들|이들\s?회사/
const ADVICE = /하세요|하십시오|편이|효과|설계|정하|정리|먼저|권합니다|좋습니다|해야|바랍니다/
const namesCase = (s: string, names: string[] = []) => CASE_REF.test(s) || names.some((n) => n.length >= 2 && s.includes(n))

/** 판정 요약이 자사 홍보·제품 소개 글을 가리키는가. 그런 글은 사용자 후기로 쓰지 않는다.
 *  예: "인스타 댓글 이벤트 추첨 SaaS(③ 마케팅), 반복 업무와 조건 설정 이유가 구체적" — 홍보라는 말이 없어도 "제품 종류(영역 번호)" 꼴이다.
 *  ponytail: 요약 문장 모양으로만 가른다. 판정 데이터에 홍보 여부 칸이 생기면 그걸로 바꾼다. */
export function isPromoReason(reason: string): boolean {
  if (/홍보|자사\s?(?:제품|서비스|앱)|제품\s?소개|광고\s?글|해결하려는\s?문제|기능\s?이유/.test(reason)) return true
  const pitch = /(?:SaaS|도구|툴|서비스|앱|플랫폼)\s?\(\s?[①-⑳]|\([①-⑳][^)]*\)\s?(?:SaaS|도구|툴|서비스|앱|플랫폼)/.test(reason)
  return pitch && !/사용\s?경험|불만|해지|후기|비싸|결함|오류/.test(reason)
}

// 내부 사정 노출 — 조회·도구·분류 이름, 찾지 못한 것. 따옴표 안(후기 인용)과 대표님 질문에 있는 낱말은 걸지 않는다.
const INTERNAL = /조회|맞는\s?것이\s?없|담은\s?글은\s?아|\b(?:mechanism|category|segment|signal|get_viability_rules|search_cases|search_voc|pain|demand|objection)\b|\b[a-z]+(?:-[a-z]+)+\b/gi
const QUOTED = /[“"「『][^”"」』]*[”"」』]/g
const leaksInternal = (s: string, question = '') => {
  const q = question.toLowerCase()
  return (s.replace(QUOTED, '').match(INTERNAL) ?? []).some((w) => !q.includes(w.toLowerCase()))
}

const toneHits = (s: string, o: ToneOpts) => [
  ...TONE_BANNED.filter(([, re]) => re.test(s)).map(([label]) => label),
  ...(o.noCases && NO_CASE_LINK.test(s) ? ['조회한 사례 없이 사례 연결'] : []),
  ...(leaksInternal(s, o.question) ? ['내부 사정 노출'] : []),
  ...(WROTE.test(s) && !HAS_QUOTE.test(s) ? ['따옴표 없는 사용자 발화'] : []),
  ...(namesCase(s, o.caseNames) && ADVICE.test(s) ? ['사례 문장에 권고'] : []),
]

/** 답변 본문의 말투 위반 이름들. 비었으면 통과. */
export function toneViolations(text: string, o: ToneOpts = {}): string[] {
  const hits = toneHits(text, o)
  if ((text.match(LIKELY) ?? []).length > LIKELY_MAX) hits.push(`"것 같습니다" ${LIKELY_MAX}회 초과`)
  return [...new Set(hits)]
}

/** 위반 문장만 뺀다(줄·목록 기호는 지킨다). "것 같습니다"는 앞의 3번까지만 남긴다. removed = 뺀 문장. */
export function stripTone(text: string, o: ToneOpts = {}): { text: string; removed: string[] } {
  const removed: string[] = []
  let likely = 0
  const lines = text.split('\n').flatMap((line) => {
    const [, mark = '', rest = ''] = line.match(/^(\s*(?:[-*•]|\d{1,2}[.)])\s+)?(.*)$/) ?? []
    if (!rest.trim()) return [line]
    const kept = rest.split(/(?<=[.!?。])\s+/).filter((s) => {
      const n = (s.match(LIKELY) ?? []).length
      if (toneHits(s, o).length || (n && likely + n > LIKELY_MAX)) { removed.push(s.trim()); return false }
      likely += n
      return true
    })
    return kept.length ? [mark + kept.join(' ')] : []
  })
  return { text: lines.join('\n').replace(/\n{3,}/g, '\n\n').trim(), removed }
}

/** 화면에 낼 수 있는 원문 조각인가 — 한국어이고 130자 이내. 아니면 null(자르지 않는다). */
export function showableKo(text: string | null | undefined): string | null {
  const s = squash(redactSources(String(text ?? '')))
  return s && quoteLang(s) === 'ko' && Array.from(s).length <= QUOTE_MAX_KO ? s : null
}
