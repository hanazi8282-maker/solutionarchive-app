#!/usr/bin/env node
// /ask 셀프테스트 — 답변 검사(확률·출처·숫자·인용)와 상한, 그리고 인증 배선. 네트워크·DB·키 없음.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { answerViolations, fixCaseArgs, hourlyLimit, parseAskStep, redactSources, showableKo, validateAskArgs } from '../lib/ask/guard.ts'
import { isPublicPath, isConsultOpen, isConsultUserPath } from '../lib/auth/policy.ts'

const seen = '{"name":"가나소프트","what":"월 구독 가격을 두 단계로 나눠 29000원부터 받았습니다"}'
const q = '구독 가격을 어떻게 정합니까?'
const bad = (a) => answerViolations(a, seen, q)

assert.deepEqual(bad('1. 가격을 두 단계로 나누십시오.\n2. 29,000원 사례가 있습니다. “월 구독 가격을 두 단계로 나눠”'), [])
assert.ok(bad('성공 확률은 높습니다.').includes('확률·퍼센트 표시 금지'))
assert.ok(bad('전환이 30% 늘었습니다.').length)
assert.ok(bad('레딧 후기에 따르면 그렇습니다.').includes('출처 이름 노출 금지'))
assert.deepEqual(answerViolations('앱 스토어 심사는 따로 확인하십시오.', seen, '앱 스토어 출시 전에 볼 것은?'), [])
assert.ok(bad('고객 500명이 확인했습니다.').includes('근거에 없는 숫자 금지'))
assert.ok(bad('“이 말은 근거 어디에도 없는 문장입니다”').includes('근거에 없는 인용 금지'))
assert.ok(bad('"this is a foreign quote from somewhere"').includes('외국어 원문 인용 금지'))
assert.ok(bad(`“${'가'.repeat(131)}”`).includes('인용 130자 초과'))

assert.equal(showableKo('English only review text here'), null)
assert.equal(showableKo('가'.repeat(131)), null)
assert.equal(redactSources('Reddit 글'), '외부 글 글')

assert.equal(hourlyLimit(undefined), 20)
assert.equal(hourlyLimit('0'), 20)
assert.equal(hourlyLimit('abc'), 20)
assert.equal(hourlyLimit('3'), 3)

assert.throws(() => parseAskStep({ tool: 'recalc_loss' }))
assert.throws(() => parseAskStep({}))
assert.equal(parseAskStep({ final: '답' }).kind, 'final')
assert.throws(() => validateAskArgs('search_voc', {}))
assert.deepEqual(validateAskArgs('search_voc', { signal: 'x', keywords: ['결제', 'a'] }), { signal: null, keywords: ['결제'] })

// 인증 경계: /ask 는 공개도, 컨설팅 외부 사용자 경로도 아니다 → proxy 의 허용 목록 판정을 받는다.
for (const p of ['/ask', '/api/ask']) assert.ok(!isPublicPath(p) && !isConsultOpen(p) && !isConsultUserPath(p), p)
const route = readFileSync(new URL('../app/api/ask/route.ts', import.meta.url), 'utf8')
const at = (s) => { const i = route.indexOf(s); assert.ok(i > 0, s); return i }
assert.ok(at('await requireConsultUser()') < at('await req.json()'))
assert.ok(at('await questionsLastHour(owner)') < at('await addMessage('))
assert.ok(at('await questionsLastHour(owner)') < at('await askTurn('))

// LLM 경로 우선순위 — 기본은 그대로, oauth 는 API 키가 있어도 구독만(폴백 없음).
const { activePath, consultLlm, llmFailureCause } = await import('../lib/consult/llm.ts')
const env = (o) => { for (const k of ['CONSULT_LLM', 'CONSULT_LLM_PREFER', 'ASK_LLM_PREFER', 'ANTHROPIC_API_KEY', 'CLAUDE_CODE_OAUTH_TOKEN']) delete process.env[k]; Object.assign(process.env, o) }
env({ ANTHROPIC_API_KEY: 'x', CLAUDE_CODE_OAUTH_TOKEN: 'y' }); assert.equal(activePath(), 'anthropic')
env({ ANTHROPIC_API_KEY: 'x', CLAUDE_CODE_OAUTH_TOKEN: 'y', CONSULT_LLM_PREFER: 'api' }); assert.equal(activePath(), 'anthropic')
env({ ANTHROPIC_API_KEY: 'x', CLAUDE_CODE_OAUTH_TOKEN: 'y', CONSULT_LLM_PREFER: 'oauth' }); assert.equal(activePath(), 'claude-cli')
env({ ANTHROPIC_API_KEY: 'x', ASK_LLM_PREFER: 'oauth' }); assert.equal(activePath('ask'), 'claude-cli'); assert.equal(activePath(), 'anthropic') // /ask 만 분리
env({ CONSULT_LLM: 'mock', CONSULT_LLM_PREFER: 'oauth' }); assert.equal(activePath(), 'mock')
env({}); assert.equal(activePath(), 'mock')
env({ ANTHROPIC_API_KEY: 'x', CONSULT_LLM_PREFER: 'oauth' })
await assert.rejects(consultLlm({ purpose: 'chat', tag: 'sonnet', system: 's', user: 'u' }), /CLAUDE_CODE_OAUTH_TOKEN/)
const { buildChildEnv } = await import('../lib/insight/claude-cli.ts')
const child = buildChildEnv({ PATH: '/bin', ANTHROPIC_API_KEY: 'x', SUPABASE_SERVICE_ROLE_KEY: 'z' }, { CLAUDE_CODE_OAUTH_TOKEN: 'y' })
assert.ok(!('ANTHROPIC_API_KEY' in child) && !('SUPABASE_SERVICE_ROLE_KEY' in child) && child.CLAUDE_CODE_OAUTH_TOKEN === 'y')
assert.equal(llmFailureCause('400 Your credit balance is too low'), 'credit')
assert.equal(llmFailureCause('claude -p 실패 (exit 1) authentication_error'), 'token')
assert.equal(llmFailureCause("You've hit your weekly limit"), 'quota')
assert.equal(llmFailureCause('tarball 다운로드 실패: 503'), 'unavailable')

// search_cases 인자 보정 — 칩 2(월 구독 가격 사례)가 허용 목록 밖 값으로 거부되던 것.
const fx = (a) => fixCaseArgs(a)
assert.deepEqual(fx({ category: 'SaaS', mechanism: 'pricing' }), { ok: true, args: { category: 'SaaS', mechanism: 'pricing' }, changed: null })
assert.equal(fx({ mechanism: 'Pricing' }).changed, '방식 “Pricing” → pricing')
assert.deepEqual(fx({ category: '가격' }).args, { category: null, mechanism: 'pricing' }) // 칸을 바꿔 넣은 값
assert.deepEqual(fx({ category: 'software', mechanism: 'freemium_plg' }).args, { category: 'SaaS', mechanism: 'freemium-plg' })
assert.deepEqual(fx({ mechanism: 'ran out of cash' }).args, { category: null, mechanism: 'ran-out-of-cash' })
assert.ok(/쓰지 않음/.test(fx({ category: 'SaaS', mechanism: '아무말' }).changed)) // 못 맞춘 쪽은 버리고 알린다
assert.deepEqual(fx({ category: 'Pricing Strategy', mechanism: 'monetization' }), { ok: false }) // 가까운 값 없음 → 바꾸지 않음
assert.deepEqual(fx({}), { ok: false })
// 에이전트 배선: 보정 실패는 조회 실패가 아니라 근거 없음으로 간다.
const agentSrc = readFileSync(new URL('../lib/ask/agent.ts', import.meta.url), 'utf8')
assert.ok(agentSrc.includes('fixCaseArgs(s.args)') && agentSrc.includes('CASE_ARGS_HINT'))
assert.ok(agentSrc.includes('called.has(sig)') && agentSrc.includes('마지막 단계입니다')) // 같은 조회 되풀이·마지막 단계 안내

console.log('ask-selftest ok')
