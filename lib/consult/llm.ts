// 컨설팅 LLM 호출 한 곳 — 모델 태그(opus 본문·메모 / sonnet 조사·대화·검수 / haiku 추출·라벨)와 llm_usage 기록을 여기서 강제한다.
// 경로(우회 사유 로그): ① ANTHROPIC_API_KEY 있으면 Anthropic SDK 직접 ② 없으면 기존 claude-cli(구독 OAuth, 같은 회사 모델) ③ 둘 다 없거나 CONSULT_LLM=mock 이면 mock.
//   2026-11-11 실측: Vercel 환경에 ANTHROPIC_API_KEY 없음 → ②로 동작. 키를 넣으면 코드 수정 없이 ①로 바뀐다.
//   CONSULT_LLM_PREFER=oauth 면 API 키가 있어도 ②만 쓴다(2026-12-03). 실패해도 ①로 넘어가지 않는다 — 조용한 과금 방지. 그 밖의 값·미설정은 위 순서 그대로.
import Anthropic from '@anthropic-ai/sdk'
import { callLlmWithModel, parseJsonObject, type LlmProvider } from '../analysis/llm.ts'
import { recordUsage, type ModelTag, type Purpose } from './usage.ts'

const MODEL: Record<Exclude<ModelTag, 'mock'>, string> = {
  opus: 'claude-opus-5-5',
  sonnet: 'claude-sonnet-5-5',
  haiku: 'claude-haiku-5-5',
}

export type ConsultLlmOpts = {
  runId?: string | null
  owner?: string | null
  purpose: Purpose
  tag: Exclude<ModelTag, 'mock'>
  system: string
  user: string
  maxTokens?: number
  /** 테스트용 강제 mock 응답(있으면 호출 없이 이 텍스트를 돌려주고 mock 으로 기록). */
  mockText?: string
  /** 'ask' 면 ASK_LLM_PREFER 도 본다 — /ask 만 구독 경로로 보내고 기존 컨설팅 채팅은 그대로 둔다. */
  scope?: 'ask'
}

const isOauth = (v: string | undefined) => (v ?? '').trim().toLowerCase() === 'oauth'
const preferOauth = (scope?: 'ask') => isOauth(process.env.CONSULT_LLM_PREFER) || (scope === 'ask' && isOauth(process.env.ASK_LLM_PREFER))

export function activePath(scope?: 'ask'): 'anthropic' | 'claude-cli' | 'mock' {
  if ((process.env.CONSULT_LLM ?? '').toLowerCase() === 'mock') return 'mock'
  if (preferOauth(scope)) return 'claude-cli' // 토큰이 없어도 여기 — consultLlm 이 오류를 낸다(API·mock 폴백 없음)
  if (process.env.ANTHROPIC_API_KEY) return 'anthropic'
  if (process.env.CLAUDE_CODE_OAUTH_TOKEN) return 'claude-cli'
  return 'mock'
}

/** 서버 로그용 원인 구분. 화면에는 내보내지 않는다. */
export function llmFailureCause(message: string): 'credit' | 'token' | 'quota' | 'unavailable' | 'other' {
  if (/credit balance|billing/i.test(message)) return 'credit'
  if (/CLAUDE_CODE_OAUTH_TOKEN 이 없|authentication|unauthorized|invalid.*(token|api key)|expired|\b401\b|please run \/login/i.test(message)) return 'token'
  if (/usage limit|rate.?limit|session limit|weekly limit|hit your .*limit|quota|\b429\b|overloaded/i.test(message)) return 'quota'
  if (/tarball|spawn error|ENOENT|EACCES|ENOSPC|ETXTBSY|timeout|CLAUDE_CLI_PATH/i.test(message)) return 'unavailable'
  return 'other'
}

const approxTokens = (s: string) => Math.ceil(s.length / 3)

export async function consultLlm(o: ConsultLlmOpts): Promise<{ text: string; model: string; costUsd: number; path: string }> {
  try {
    return await callAndRecord(o)
  } catch (e) {
    console.error(`[consult/llm] failed cause=${llmFailureCause(e instanceof Error ? e.message : String(e))} path=${activePath(o.scope)} purpose=${o.purpose}`)
    throw e
  }
}

async function callAndRecord(o: ConsultLlmOpts): Promise<{ text: string; model: string; costUsd: number; path: string }> {
  const path = o.mockText !== undefined ? 'mock' : activePath(o.scope)
  let text = ''
  let model = 'mock'
  let inTok = approxTokens(o.system + o.user)
  let outTok = 0
  let override: number | null = null
  let tag: ModelTag = o.tag

  if (path === 'anthropic') {
    model = MODEL[o.tag]
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    const msg = await client.messages
      .stream({ model, max_tokens: o.maxTokens ?? 4000, system: o.system, messages: [{ role: 'user', content: o.user }] })
      .finalMessage()
    if (msg.stop_reason === 'refusal') throw new Error('모델이 응답을 거절했습니다')
    text = msg.content.filter((b): b is Anthropic.TextBlock => b.type === 'text').map((b) => b.text).join('')
    inTok = msg.usage.input_tokens
    outTok = msg.usage.output_tokens
  } else if (path === 'claude-cli') {
    const token = process.env.CLAUDE_CODE_OAUTH_TOKEN
    if (preferOauth(o.scope) && !token) throw new Error('CLAUDE_CODE_OAUTH_TOKEN 이 없습니다 (CONSULT_LLM_PREFER=oauth, API 키로 폴백하지 않음)')
    // oauth 우선이면 자식에게 구독 토큰만 넘긴다 — ANTHROPIC_API_KEY 가 섞이면 CLI 가 그 키로 과금한다. DB 키도 안 넘어간다.
    const r = await callLlmWithModel('claude-cli' satisfies LlmProvider, o.system, o.user, `consult:${o.purpose}`, preferOauth(o.scope) ? { CLAUDE_CODE_OAUTH_TOKEN: token } : undefined)
    text = r.text
    model = r.model
    outTok = approxTokens(text)
    override = r.costUsd ?? null
    tag = 'sonnet' // CLI 는 기본 Sonnet 5.5 로 고정(lib/analysis/llm.ts CLAUDE_CLI_DEFAULT_MODEL) — 요청 태그와 다를 수 있다
  } else {
    text = o.mockText ?? '{}'
    outTok = approxTokens(text)
    tag = 'mock'
  }

  const cost = await recordUsage({
    runId: o.runId, ownerEmail: o.owner, purpose: o.purpose, model, tag,
    inputTokens: inTok, outputTokens: outTok, costOverride: override,
    meta: { path, requested_tag: o.tag },
  })
  return { text, model, costUsd: cost, path }
}

/** JSON 객체 응답 — 코드펜스·앞뒤 설명을 걷어 파싱한다. 파싱 실패는 던진다(빈 객체로 접지 않는다). */
export async function consultLlmJson(o: ConsultLlmOpts): Promise<{ data: Record<string, unknown>; model: string; costUsd: number; path: string }> {
  const r = await consultLlm(o)
  try {
    return { data: parseJsonObject(r.text), model: r.model, costUsd: r.costUsd, path: r.path }
  } catch (e) {
    if (process.env.CONSULT_LLM_DEBUG_DUMP) { const fs = await import('node:fs'); fs.writeFileSync(process.env.CONSULT_LLM_DEBUG_DUMP, r.text, 'utf8') }
    throw e
  }
}
