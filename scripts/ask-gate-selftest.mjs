#!/usr/bin/env node
// v71ex — 이용 상태 5가지·설문 검증·발송 제한·마이그레이션. 네트워크·DB 없음.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dailyCap, decideGate, isMaster, isMasterEmail, signupMode } from '../lib/ask/gate.ts'
import { cleanCode, isCode } from '../lib/ask/code.ts'
import { ANSWER_LIMIT, QUESTIONS, companyContext, splitAnswers, validateAnswers } from '../lib/ask/survey.ts'
import { LOCK_MS, MAX_TRIES, allow, attempt, clearTries } from '../lib/ask/send-limit.ts'

// 가입 방식: 'open' 이라고 적어야만 열린다
assert.equal(signupMode(undefined), 'allowlist')
assert.equal(signupMode('opne'), 'allowlist')
assert.equal(signupMode(' OPEN '), 'open')
assert.equal(dailyCap(undefined, 30), 30)
assert.equal(dailyCap('', 30), 30)
assert.equal(dailyCap('0', 30), 0)
assert.equal(dailyCap('-1', 30), 30)

const list = new Set(['a@x.com'])
const gate = (o) => decideGate({ email: 'a@x.com', mode: 'allowlist', allow: list, hasProfile: true, ...o }).state
assert.equal(gate({ email: null }), 'anonymous')
assert.equal(gate({ email: 'b@x.com' }), 'blocked')
assert.equal(gate({ allow: null }), 'blocked') // 목록이 비면 잠금
assert.equal(gate({ email: 'b@x.com', mode: 'open' }), 'ready')
assert.equal(gate({ hasProfile: false }), 'needs_profile')
assert.equal(gate({ email: 'A@X.com' }), 'ready')
const usage = (user, global) => ({ user, global, userCap: 30, globalCap: 300 })
assert.deepEqual(decideGate({ email: 'a@x.com', mode: 'open', allow: null, hasProfile: true, usage: usage(30, 0) }), { state: 'capped', email: 'a@x.com', scope: 'user' })
assert.equal(decideGate({ email: 'a@x.com', mode: 'open', allow: null, hasProfile: true, usage: usage(0, 300) }).scope, 'global')
assert.equal(gate({ usage: usage(29, 299) }), 'ready')

// 설문
const full = { q1: '가짜회사', q2: '약 100명', q3: '모름', q4: '약 5명', q5: '1만~3만 원' }
assert.equal(validateAnswers(full, {}).ok, true)
assert.deepEqual(Object.keys(validateAnswers({}, {}).errors), ['q1', 'q2', 'q3', 'q4', 'q5'])
assert.ok(validateAnswers({ ...full, q1: 'x'.repeat(ANSWER_LIMIT + 1) }, {}).errors.q1)
assert.ok(validateAnswers({ ...full, q5: '아무 값' }, {}).errors.q5)
assert.ok(validateAnswers({ ...full, o3: ['지인 소개·입소문', '유료 광고', '직접 영업'] }, {}).errors.o3)
const notMonthly = QUESTIONS.find((q) => q.key === 'q5').other
assert.ok(validateAnswers({ ...full, q5: notMonthly }, {}).errors.q5)
const stored = validateAnswers({ ...full, q5: notMonthly, o3: ['기타'] }, { q5: '연 12만 원', o3: '오프라인 모임' }).answers
assert.equal(stored.q5, `${notMonthly}: 연 12만 원`)
assert.deepEqual(splitAnswers(stored).others, { q5: '연 12만 원', o3: '오프라인 모임' })
assert.equal(splitAnswers(stored).answers.q5, notMonthly)
assert.equal(validateAnswers({ ...full, q1: '<b>가짜</b> 회사' }, {}).answers.q1, '가짜 회사') // HTML 제거
assert.equal(validateAnswers({ ...full, owner_email: 'other@x.com', q9: 'x' }, {}).answers.owner_email, undefined) // 남의 값 주입 무시
assert.ok(companyContext(stored).includes('회사(서비스) 이름: 가짜회사'))
assert.equal(QUESTIONS.filter((q) => q.required).length, 5)
assert.equal(QUESTIONS.filter((q) => !q.required).length, process.env.NEXT_PUBLIC_ASK_TOP_PROBLEM === '1' ? 7 : 6)
if (process.env.NEXT_PUBLIC_ASK_TOP_PROBLEM === '1') { // v71fd B-5: 켜면 o0 이 선택 질문 맨 앞, 요약에서도 맨 위
  assert.equal(QUESTIONS.find((q) => !q.required).key, 'o0')
  assert.ok(companyContext({ ...stored, o0: '유료 전환이 없음' }).startsWith('- 지금 가장 풀고 싶은 사업 문제'))
} else assert.ok(!QUESTIONS.some((q) => q.key === 'o0'))

// 발송 제한
assert.equal(allow('k', 1, 60_000, 0), true)
assert.equal(allow('k', 1, 60_000, 59_999), false)
assert.equal(allow('k', 1, 60_000, 60_000), true)

// v71ez 코드 입력: 숫자 6자리만
assert.equal(isCode('012345'), true)
for (const bad of ['12345', '1234567', '12345a', '123 456', '']) assert.equal(isCode(bad), false, bad)
assert.equal(cleanCode(' 123 456 '), '123456')
assert.equal(cleanCode('코드: 123-456'), '123456')
assert.equal(cleanCode('12a45'), '1245')
assert.equal(cleanCode('1234567'), '123456')

// 연속 5회 실패 → 15분 잠금, 성공하면 초기화
for (let i = 0; i < MAX_TRIES; i++) assert.equal(attempt('v', 1000), true)
assert.equal(attempt('v', 1000), false)
assert.equal(attempt('v', 1000 + LOCK_MS - 1), false)
assert.equal(attempt('v', 1000 + LOCK_MS), true)
for (let i = 0; i < 4; i++) attempt('w', 0)
clearTries('w')
for (let i = 0; i < MAX_TRIES; i++) assert.equal(attempt('w', 0), true)

// 마스터: 정확 일치만, 환경변수가 비면 아무도 아니다
assert.equal(isMasterEmail('m@x.com', ' a@x.com , M@X.com '), true)
for (const [e, raw] of [['m@x.com', undefined], ['m@x.com', ''], ['', ''], ['m+1@x.com', 'm@x.com'], ['m.m@x.com', 'mm@x.com']]) assert.equal(isMasterEmail(e, raw), false)

// v71ey 마스터: 인증 완료 세션 + 정확 일치. 환경변수에는 가짜 값만 넣는다.
const raw = 'master@x.com'
const ok = { email: 'Master@X.com', email_confirmed_at: '2026-01-01T00:00:00Z' }
assert.equal(isMaster(' MASTER@x.com ', ok, raw), true)
assert.equal(isMaster('master@x.com', { ...ok, email_confirmed_at: null }, raw), false) // 이메일 미인증
assert.equal(isMaster('master@x.com', null, raw), false) // 세션 없음(우회 창 포함)
assert.equal(isMaster('master@x.com', { ...ok, email: 'other@x.com' }, raw), false) // 넘긴 이메일과 세션이 다름
for (const env of [undefined, '', ' , ']) assert.equal(isMaster('master@x.com', ok, env), false)
for (const alias of ['mas.ter@x.com', 'master+a@x.com']) assert.equal(isMaster(alias, { ...ok, email: alias }, raw), false)
assert.equal(gate({ email: 'master@x.com', master: true, hasProfile: false }), 'master') // 목록 밖·설문 없음
assert.equal(gate({ master: true, usage: usage(30, 300) }), 'master') // 하루 상한 무시
assert.equal(gate({ hasProfile: false, master: false }), 'needs_profile') // 일반 사용자는 그대로
assert.equal(gate({ email: null, master: true }), 'anonymous')

// 배선
const src = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const send = src('app/auth/code/send/route.ts')
assert.ok(send.indexOf('mayUse(') < send.indexOf('signInWithOtp('))
assert.ok(send.includes('isMasterEmail(email, process.env.ASK_MASTER_EMAILS)'))
const verifyRoute = src('app/auth/code/verify/route.ts')
assert.ok(verifyRoute.indexOf('attempt(email)') < verifyRoute.indexOf('verifyOtp(') && verifyRoute.indexOf('isCode(token)') < verifyRoute.indexOf('verifyOtp(')) // 허용 목록 판정이 발송보다 앞
assert.ok(send.indexOf('allow(`') < send.indexOf('signInWithOtp('))
const api = src('app/api/ask/route.ts')
for (const code of ['not_allowed', 'profile_required', 'capped']) assert.ok(api.includes(`'${code}'`), code)
assert.ok(api.indexOf('getAskGate(owner') < api.indexOf('askTurn({'))
const mig = src('supabase/migrations/20261210000001_ask_company_profiles.sql')
assert.ok(/enable row level security/.test(mig) && !/create policy/i.test(mig) && !/\b(drop|alter table public\.(?!ask_company))/i.test(mig))
assert.ok(src('supabase/migrations/20261210000001_ask_company_profiles_rollback.sql').includes('drop table if exists public.ask_company_profiles'))

const gs = src('lib/ask/gate-server.ts')
assert.ok(gs.includes('(await sb.auth.getUser()).data.user') && gs.includes('profile && !master'))
assert.ok(src('app/ask/ask-screen.tsx').includes("master={state === 'master'}"))
console.log('ask-gate-selftest ok')
