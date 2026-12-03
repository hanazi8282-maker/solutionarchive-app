// /ask 순수부 — 단계 파싱, 도구 인자 검증, 답변 검사, 근거 모양. scripts/ask-selftest.mjs 가 node 로 바로 부른다.
import { MAX_STEPS, validateToolArgs } from '../consult/agent-validate.ts'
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

export const NO_EVIDENCE = '근거 없음. 보유한 사례, 후기, 생존 가능성 규칙에서 이 질문의 근거를 찾지 못했습니다. 업종, 고객, 가격 방식을 넣어 다시 물어봐 주십시오.'
export const LOOKUP_FAILED = '근거를 확인하지 못했습니다. 조회에 실패해 답을 만들지 않았습니다. 잠시 뒤 다시 시도해 주십시오.'
export const UNSAFE_ANSWER = '답을 정리하지 못했습니다. 근거만으로 말할 수 있는 문장을 만들지 못했습니다. 아래 근거 보기를 확인하시거나 질문을 더 좁혀 주십시오.'

export type Evidence = {
  cases: { name: string; what: string | null }[]
  voc: { reason: string; quote: string | null }[]
  rules: { title: string; detail: string }[]
}
export const emptyEvidence = (): Evidence => ({ cases: [], voc: [], rules: [] })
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

export const VOC_SIGNALS = ['pain', 'demand', 'objection'] as const

export function validateAskArgs(tool: AskTool, args: Record<string, unknown>): Record<string, unknown> {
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
  return [...new Set(hits)]
}

/** 화면에 낼 수 있는 원문 조각인가 — 한국어이고 130자 이내. 아니면 null(자르지 않는다). */
export function showableKo(text: string | null | undefined): string | null {
  const s = squash(redactSources(String(text ?? '')))
  return s && quoteLang(s) === 'ko' && Array.from(s).length <= QUOTE_MAX_KO ? s : null
}
