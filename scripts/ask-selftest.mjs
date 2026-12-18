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

// 인증 경계(v71ex, 2026-12-10): /ask 화면 껍데기만 공개, /api/ask 는 로그인 필수. 허용 목록은 getAskGate 가 계속 본다(기본 모드).
assert.ok(isPublicPath('/ask') && !isPublicPath('/api/ask') && !isConsultOpen('/api/ask') && isConsultUserPath('/api/ask'))
const gateSrc = readFileSync(new URL('../lib/ask/gate-server.ts', import.meta.url), 'utf8')
assert.ok(gateSrc.includes('parseAllowlist(process.env.AUTH_ALLOWED_EMAILS)') && gateSrc.includes('signupMode(process.env.ASK_SIGNUP_MODE)'))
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
assert.deepEqual(fx({ category: 'SaaS', mechanism: 'pricing' }), { ok: true, args: { category: 'SaaS', mechanism: 'pricing', mechanisms: ['pricing'] }, changed: null })
assert.equal(fx({ mechanism: 'Pricing' }).changed, '방식 “Pricing” → pricing')
assert.deepEqual(fx({ category: '가격' }).args, { category: null, mechanism: 'pricing', mechanisms: ['pricing'] }) // 칸을 바꿔 넣은 값
assert.deepEqual(fx({ category: 'software', mechanism: 'freemium_plg' }).args, { category: 'SaaS', mechanism: 'freemium-plg', mechanisms: ['freemium-plg'] })
assert.deepEqual(fx({ mechanism: 'ran out of cash' }).args, { category: null, mechanism: 'ran-out-of-cash', mechanisms: ['ran-out-of-cash'] })
assert.ok(/쓰지 않음/.test(fx({ category: 'SaaS', mechanism: '아무말' }).changed)) // 못 맞춘 쪽은 버리고 알린다
assert.deepEqual(fx({ category: 'Pricing Strategy', mechanism: 'monetization' }), { ok: false }) // 가까운 값 없음 → 바꾸지 않음
assert.deepEqual(fx({}), { ok: false })
// 에이전트 배선: 보정 실패는 조회 실패가 아니라 근거 없음으로 간다.
const agentSrc = readFileSync(new URL('../lib/ask/agent.ts', import.meta.url), 'utf8')
assert.ok(agentSrc.includes('fixCaseArgs(s.args)') && agentSrc.includes('CASE_ARGS_HINT'))
assert.ok(agentSrc.includes('called.has(sig)') && agentSrc.includes('마지막 단계입니다')) // 같은 조회 되풀이·마지막 단계 안내

// 답변 말투(v: 부정·소극 표현 금지) — 금지 표현, 오탐 없는 능력 "수 있습니다", 문장 빼기, "것 같습니다" 3회 상한.
const { LOOKUP_FAILED, NO_EVIDENCE, UNSAFE_ANSWER, fallbackText, inventedNames, stripTone, toneViolations } = await import('../lib/ask/guard.ts')
for (const t of ['근거가 부족합니다.', '사례를 찾지 못했습니다.', '확인할 수 없습니다.', '데이터가 제한적입니다.', '이 방법에는 한계가 있습니다.',
  '데이터가 적습니다.', '근거가 약합니다.', '추측입니다.', '가정하면 이렇습니다.', '단정할 수 없습니다.', '불확실합니다.',
  '가격 문제일 수 있습니다.', '이탈이 늘 수도 있습니다.', '전환이 오를 가능성이 있습니다.', '가격이 원인으로 보입니다.',
  '보유한 자료에는 이 업종이 없습니다.', '관련 후기가 없습니다.', '그 회사는 가격을 올렸을 것 같습니다.']) assert.ok(toneViolations(t).length, t)
for (const t of ['요금제를 두 단계로 바꿀 수 있습니다.', '첫 달 무료로 시작하세요.', '해지율이 줄 것 같습니다.', '결제 단계가 없습니다.',
  '이번 주에 고객 세 명에게 물어볼 수 있습니다.', '효과가 있을 것 같습니다.', '비슷한 상황에서는 가격을 나눴습니다.']) assert.deepEqual(toneViolations(t), [], t)
// 실제 평가에서 나온 지어낸 효과·인과 문장 → 다시 쓰기·빼기 경로. 앞일 권고·성공 라벨은 통과.
for (const t of ['광고를 붙여 추가 수익을 얻는 방식이 효과 있었습니다.', '재현 절차를 적어 둔 점이 원인 파악에 효과적이었습니다.',
  '정기 구독으로 성공한 곳입니다.', '무료 요금제와 함께 운영해 성공했습니다.', '불만이 이 두 곳에 몰려 있었습니다.',
  '이 방식으로 효과를 봤습니다.', '가격을 나눠 효과를 거뒀습니다.']) assert.ok(toneViolations(t).length, t)
for (const t of ['가격을 두 단계로 나누는 편이 효과적입니다.', '효과가 있을 것 같습니다.', '가나소프트는 성공 사례입니다.', '가나소프트는 월 구독 방식을 씁니다.'])
  assert.deepEqual(toneViolations(t), [], t)
assert.equal(stripTone('가나소프트는 월 구독 방식을 씁니다. 정기 구독으로 성공한 곳입니다.').text, '가나소프트는 월 구독 방식을 씁니다.')
assert.ok(toneViolations('비슷한 상황에서는 가격을 나눴습니다.', { noCases: true }).length) // 조회한 사례가 없으면 사례 연결 금지
assert.ok(toneViolations('늘 것 같습니다. 줄 것 같습니다. 오를 것 같습니다. 내릴 것 같습니다.').some((h) => h.includes('3회 초과')))
for (const t of [NO_EVIDENCE, LOOKUP_FAILED, UNSAFE_ANSWER]) assert.deepEqual(toneViolations(t), [], t) // 고정 안내도 같은 규칙
assert.ok(LOOKUP_FAILED.includes('잠시 후 다시 시도해 주세요'))
assert.equal(fallbackText(0, true, false), LOOKUP_FAILED)
assert.equal(fallbackText(0, true, true), LOOKUP_FAILED)
assert.equal(fallbackText(2, true, false), UNSAFE_ANSWER)
assert.equal(fallbackText(0, false, true), UNSAFE_ANSWER)
assert.equal(fallbackText(0, false, false), NO_EVIDENCE)

const draft = '요금제를 두 단계로 나누세요. 근거가 부족합니다.\n\n1. 가격표를 고치세요.\n2. 자료가 없습니다.\n- 고객 세 명에게 물어보세요. 결과는 불확실합니다.'
const st = stripTone(draft)
assert.equal(st.text, '요금제를 두 단계로 나누세요.\n\n1. 가격표를 고치세요.\n- 고객 세 명에게 물어보세요.')
assert.deepEqual(st.removed, ['근거가 부족합니다.', '자료가 없습니다.', '결과는 불확실합니다.'])
assert.deepEqual(toneViolations(st.text), [])
const four = stripTone('늘 것 같습니다. 줄 것 같습니다.\n오를 것 같습니다. 내릴 것 같습니다.')
assert.equal(four.text, '늘 것 같습니다. 줄 것 같습니다.\n오를 것 같습니다.')
assert.equal(stripTone('근거가 부족합니다.').text, '') // 전부 빠지면 빈 문자열 — agent 가 고정 안내로 채운다
assert.deepEqual(stripTone('바로 쓰세요.'), { text: '바로 쓰세요.', removed: [] })

// 이름 지어내기 — 라틴 고유명사만. 질문·근거에 있는 이름, 일반 용어, 대문자 약어는 통과.
assert.deepEqual(inventedNames('Notion 처럼 하세요.', '', '가격?'), ['Notion'])
assert.deepEqual(inventedNames('Notion 처럼 하세요.', '{"name":"Notion"}', '가격?'), [])
assert.deepEqual(inventedNames('Basecamp 사례를 보세요.', '', 'basecamp 가격은?'), [])
assert.deepEqual(inventedNames('SaaS 의 MRR 과 CTA, B2B, Pro 요금제, A/B 시험, iPhone 앱', '', 'q'), ['iPhone'])
assert.deepEqual(inventedNames('free trial 로 시작하세요.', '', 'q'), []) // 소문자 낱말은 보지 않는다
assert.ok(bad('Slack 은 무료 요금제로 컸습니다.').includes('근거에 없는 이름 금지'))
assert.deepEqual(answerViolations('가나소프트처럼 가격을 두 단계로 나누세요.', seen, q), []) // 한글 이름은 이 검사로 못 잡는다(근거에 있는 이름)

// 배선: 말투 다시 쓰기는 1회·안전 검사 뒤, 단계 소진 뒤 답 한 번 더, 조회 실패+근거 없음은 다시 시도 안내.
assert.ok(agentSrc.includes('수익 방식 목록뿐') && agentSrc.includes('방식을 씁니다")으로 고칩니다'))
assert.ok(agentSrc.includes('REWRITE_SYSTEM') && agentSrc.includes('stripTone(base, tone).text || first.text || fallbackText('))
assert.ok(/s\.kind === 'final' && !answerViolations\(s\.text, seen, o\.question\)\.length\) base = s\.text/.test(agentSrc))
assert.ok(agentSrc.includes("final-only call") && agentSrc.includes('if (toolFailed && evidenceCount(ev) === 0) return { text: LOOKUP_FAILED'))
assert.ok(!agentSrc.includes('NO_EVIDENCE')) // 근거 0건이어도 모델 답을 쓴다(고정 "근거 없음" 반환 없음)
const clientSrc = readFileSync(new URL('../app/ask/ask-client.tsx', import.meta.url), 'utf8')
// 근거 보기 토글은 그대로 두고(PR #725 화면 구조), 근거 0건일 때만 숨는다. 우리 쪽 부족함을 말하는 자리 표시 문구는 없다.
assert.ok(clientSrc.includes('근거 보기') && clientSrc.includes('if (!evidenceCount(ev)) return null') && clientSrc.includes('<EvidenceView ev={m.evidence} />'))
assert.ok(!clientSrc.includes('근거 없음') && !/표시하지 않습니다|표시할 수 없는|하지 못했습니다|실패했습니다|확인 불가/.test(clientSrc))

// 3차 평가: 배열 인자 수용(허용 값에 맞는 첫 원소), 내부 사정 노출 문장은 다시 쓰기·빼기 경로.
const arr = fixCaseArgs({ mechanism: ['pricing', 'subscription'] })
assert.deepEqual(arr.args, { category: null, mechanism: 'pricing', mechanisms: ['pricing', 'subscription'] })
assert.equal(arr.changed, null) // 둘 다 허용 값이라 바꾼 것 없음
assert.deepEqual(validateAskArgs('search_cases', arr.args), { category: null, mechanism: 'pricing', mechanisms: ['pricing', 'subscription'] })
assert.deepEqual(fixCaseArgs({ category: ['SaaS'], mechanism: ['아무말', '구독'] }).args, { category: 'SaaS', mechanism: 'subscription', mechanisms: ['subscription'] })
assert.deepEqual(fixCaseArgs({ mechanism: ['아무말'] }), { ok: false })
for (const t of ['조회한 사례 중 맞는 것이 없어 일반 원칙으로 답합니다.', '1인 SaaS 실패 사례는 조회되지 않았고, 구조가 비슷한 사례로 정리합니다.',
  '사례 조회는 category를 SaaS, mechanism을 outcompeted나 niche-vertical로 맞춰 다시 해 보세요.',
  '고객 확보 경로가 없는 이유를 mechanism distribution-weak 사례로 조회해 보세요.', '환불·정산 점검 질문을 get_viability_rules로 조회하는 편이 효과적입니다.',
  '조회된 후기는 사용자 글 두 건이며, 성공 방법을 담은 글은 아닙니다.', '고객 후기에서 요청(demand) 글을 조회해 우선순위를 정하세요.',
  '수집한 글 중 맞는 것이 없습니다.', '이 글은 성공 방법을 담은 글은 아닙니다.', 'freemium-plg 방식을 쓰세요.']) assert.ok(toneViolations(t).some((h) => h === '내부 사정 노출'), t)
for (const t of ['한 사용자는 “결제 내역 조회가 느리다”라고 썼습니다.', '가나소프트는 월 구독 방식을 씁니다.', '이번 주에 해지한 고객 세 명에게 이유를 물어보세요.'])
  assert.deepEqual(toneViolations(t), [], t)
assert.deepEqual(toneViolations('mechanism 값은 pricing 으로 두세요.', { question: 'mechanism 이 뭡니까?' }), []) // 질문에 있는 낱말은 되받을 수 있다
assert.ok(agentSrc.indexOf('const fix = fixCaseArgs(s.args)') < agentSrc.indexOf('called.add(sig)')) // 거절한 호출은 called 에 안 들어간다
assert.ok(agentSrc.includes('JSON.stringify(toolArgs)') && agentSrc.includes('!tried && !nudged') && agentSrc.includes('question: o.question'))

// 4차: 판정 요약을 사용자의 말로 옮기지 않는다, 자사 홍보 글은 후기가 아니다, 사례 문장에는 수익 방식만.
const { isPromoReason } = await import('../lib/ask/guard.ts')
for (const r of ['인스타 댓글 이벤트 추첨 SaaS(③ 마케팅), 반복 업무와 조건 설정 이유가 구체적', '광고 소재 수집·제작·편집 도구(③·⑨), 문제와 기능 이유가 구체적',
  '문서·결정 기록을 AI와 팀이 공유하는 지식관리(⑤) 도구, 해결하려는 문제와 한계가 구체적', '자사 앱 홍보 글']) assert.ok(isPromoReason(r), r)
for (const r of ['캐릭터 삼면도 생성 툴(⑨), 워터마크·저해상도·로그인 제한 등 구체 사용 경험', '주간 요금이 형편이 어려운 사용자에게 비싸다는 가격 이유',
  '번거로워 탈퇴하려는데 정기결제 해지 경로를 못 찾는 문제(구독 해지 UX)', '1인 메이커가 만든 사이트로 수익화에 실패한 수치와 이유 제시',
  '세션 마감 시점 재고 갱신 설정에서 세션 인보이스에 COGS 분개가 빠지는 결함. 회계·정산(⑩)에 직결되고 원인 코드까지 제시했다']) assert.ok(!isPromoReason(r), r)
assert.ok(agentSrc.includes('!isPromoReason(v.reason)') && agentSrc.includes('summary: v.reason'))
for (const t of ['다른 한 사용자는 인스타 댓글 이벤트 추첨 서비스에서 반복 업무와 조건 설정 이유를 구체적으로 적었습니다.', '한 사용자는 요금이 비싸다고 썼습니다.',
  '해지 경로를 못 찾았다는 후기를 남겼습니다.']) assert.ok(toneViolations(t).includes('따옴표 없는 사용자 발화'), t)
for (const t of ['한 사용자는 “프리미엄 서비스는 요금이 조금 비싼듯”이라고 썼습니다.', '요금이 비싸다는 내용의 후기가 있습니다.', '고객에게 해지 이유를 적어 달라고 하세요.'])
  assert.deepEqual(toneViolations(t), [], t)
const names = { caseNames: ['가나소프트', '다라랩'] }
for (const t of ['세 회사 모두 수익 방식이 정해진 뒤에 판매 방법을 설계하는 편이 효과적입니다.', '두 곳 모두 대표님이 파는 방식을 먼저 정리해 두는 편이 효과적입니다.',
  '이 사례들처럼 요금제를 먼저 정하세요.', '가나소프트처럼 월 구독을 먼저 시험하세요.']) assert.ok(toneViolations(t, names).includes('사례 문장에 권고'), t)
for (const t of ['비슷한 상황에서는 가나소프트는 정기 구독 방식을 씁니다.', '두 곳 모두 월 구독 방식을 씁니다.', '다라랩은 광고 수익 방식을 씁니다.',
  '요금제를 두 단계로 나누는 편이 효과적입니다.']) assert.deepEqual(toneViolations(t, names), [], t)
assert.ok(agentSrc.includes('caseNames: ev.cases.map((c) => c.name)'))

// 사례 검색 순서(case_retrieve_ask): 보낸 방식 전부를 허용 값으로 맞춰 넘기고, 질문별 시드, 함수가 없을 때만 기존 함수로 폴백.
const { caseSeed, isMissingRpc, retrieveAskCases } = await import('../lib/ask/guard.ts')
const many = fixCaseArgs({ category: 'SaaS', mechanism: ['pricing', '구독', 'pricing', '아무말'] })
assert.deepEqual(many.args, { category: 'SaaS', mechanism: 'pricing', mechanisms: ['pricing', 'subscription'] })
assert.deepEqual(fixCaseArgs({ category: 'pricing' }).args.mechanisms, ['pricing']) // 칸을 바꿔 넣은 값
assert.deepEqual(fixCaseArgs({ category: 'SaaS' }).args.mechanisms, [])
assert.deepEqual(validateAskArgs('search_cases', many.args), { category: 'SaaS', mechanism: 'pricing', mechanisms: ['pricing', 'subscription'] })
assert.deepEqual(validateAskArgs('search_cases', { category: 'SaaS', mechanism: 'pricing', mechanisms: ['nope', 'paid-ads'] }).mechanisms, ['paid-ads'])
assert.deepEqual(validateAskArgs('search_cases', { category: 'SaaS', mechanism: null }).mechanisms, [])
assert.match(caseSeed('월 구독 가격'), /^[0-9a-f]{8}$/)
assert.equal(caseSeed('월 구독 가격'), caseSeed('  월 구독 가격 '))
assert.notEqual(caseSeed('월 구독 가격'), caseSeed('무료 체험 전환'))
assert.ok(isMissingRpc({ code: 'PGRST202', message: 'x' }) && isMissingRpc({ code: '42883', message: 'x' }))
assert.ok(!isMissingRpc({ code: '57014', message: 'timeout' }) && !isMissingRpc(null))
const calls = []
const fake = (results) => (fn, params) => { calls.push([fn, params]); return Promise.resolve(results[fn]) }
let r = await retrieveAskCases(fake({ case_retrieve_ask: { data: [1], error: null } }), many.args, 'abcd1234')
assert.equal(r.fn, 'case_retrieve_ask')
assert.deepEqual(calls[0], ['case_retrieve_ask', { p_category: 'SaaS', p_mechanisms: ['pricing', 'subscription'], p_outcome: null, p_decision_keyword: null, p_limit: 6, p_seed: 'abcd1234' }])
calls.length = 0
const errLog = console.error; console.error = () => {}
r = await retrieveAskCases(fake({ case_retrieve_ask: { data: null, error: { code: 'PGRST202', message: 'not found' } }, case_retrieve: { data: [2], error: null } }), many.args, 's')
console.error = errLog
assert.equal(r.fn, 'case_retrieve')
assert.deepEqual(r.data, [2])
assert.deepEqual(calls[1], ['case_retrieve', { p_category: 'SaaS', p_mechanism: 'pricing', p_outcome: null, p_decision_keyword: null, p_limit: 6 }])
calls.length = 0
r = await retrieveAskCases(fake({ case_retrieve_ask: { data: null, error: { code: '57014', message: 'timeout' } } }), many.args, 's')
assert.equal(r.fn, 'case_retrieve_ask'); assert.equal(r.error.code, '57014'); assert.equal(calls.length, 1) // 다른 오류는 폴백하지 않고 그대로 낸다
r = await retrieveAskCases(fake({ case_retrieve_ask: { data: [], error: null } }), { category: 'SaaS', mechanism: null, mechanisms: [] }, 's')
assert.equal(calls.at(-1)[1].p_mechanisms, null)
assert.ok(agentSrc.includes('retrieveAskCases(') && agentSrc.includes('caseSeed(o.question)') && !agentSrc.includes("sb.rpc('case_retrieve'"))
const mig = readFileSync(new URL('../supabase/migrations/20261208000001_case_retrieve_ask.sql', import.meta.url), 'utf8')
assert.ok(mig.includes('md5(c.case_id::text') && mig.includes("SET search_path = ''") && mig.includes('FROM PUBLIC, anon, authenticated') && mig.includes('TO service_role'))
assert.ok(!/CREATE OR REPLACE FUNCTION public\.case_retrieve\(/.test(mig)) // 기존 함수는 건드리지 않는다
assert.ok(readFileSync(new URL('../supabase/migrations/20261208000001_case_retrieve_ask_rollback.sql', import.meta.url), 'utf8').includes('DROP FUNCTION IF EXISTS public.case_retrieve_ask('))

console.log('ask-selftest ok')
