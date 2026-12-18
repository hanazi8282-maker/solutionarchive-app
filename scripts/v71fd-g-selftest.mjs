#!/usr/bin/env node
// v71fd 단계 G — 고쳐 쓰기 검사·실행 형식·구성·응답 링크·고장 지점·스위치·마이그. 네트워크·DB 없음.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { NEED_CHECK, checkRewrite, classifyFailure, compose, composeEnabled, feedbackLink, orderFix, slotOf, LIMITS } from '../lib/solution/compose.ts'
import { feedbackEnabled, isToken, newToken, parseFeedback } from '../lib/solution/feedback.ts'

// 스위치: 'on' 이라고 적어야만 켜진다(기본 꺼짐)
for (const [k, f] of [['SOLUTION_COMPOSE_V2', composeEnabled], ['SOLUTION_FEEDBACK_ENABLED', feedbackEnabled]]) {
  delete process.env[k]; assert.equal(f(), false)
  process.env[k] = 'true'; assert.equal(f(), false)
  process.env[k] = ' ON '; assert.equal(f(), true)
  delete process.env[k]
}

// G1·G2 고쳐 쓰기 검사
const company = '홈은 월 9,900원 요금을 안내하고 Google Play 다운로드는 50+ 이다.'
const exec = { first_step: '내려받은 사람 10명에게 연락해 보세요', time: '이틀', stop_rule: '10명 중 답 2명 미만이면 멈춤', dont_if: '연락처가 없으면', smallest_test: '5명에게 먼저' }
const good = { diffs: [{ aspect: '규모', case_ctx: '월 매출 1억', our_ctx: '다운로드 50+', breaks_why: 'no', reason: '규모만 다름', basis: 'Google Play 다운로드는 50+' }, { aspect: '채널', case_ctx: '장터', our_ctx: NEED_CHECK, breaks_why: NEED_CHECK, reason: '', basis: '' }], keep_action: true, action: '직접 연락', changed: '규모만', exec }
assert.deepEqual(checkRewrite(good, company), [])
assert.ok(checkRewrite({ ...good, diffs: good.diffs.slice(0, 1) }, company).includes('차이는 2~3개'))
assert.ok(checkRewrite({ ...good, diffs: [good.diffs[0], { ...good.diffs[1], breaks_why: 'no' }] }, company).some((x) => x.includes('근거 없는 차이'))) // 근거 없이 판단하면 실패
assert.ok(checkRewrite({ ...good, diffs: [{ ...good.diffs[0], breaks_why: 'yes' }, good.diffs[1]] }, company).includes('깨는 차이가 있는데 원 행동 유지'))
assert.ok(checkRewrite({ ...good, exec: { ...exec, dont_if: ' ' } }, company).some((x) => x.includes('이런 경우엔 하지 말 것')))
assert.ok(checkRewrite({ ...good, exec: { ...exec, stop_rule: '반응이 없으면' } }, company).includes('그만둘 기준에 숫자 없음'))

// G3 구성: 헉 1장 + 기본기 최대 3 + 먼저 고칠 것(사용자 수 → 이탈 순, 최대 3)
assert.deepEqual(orderFix([{ title: 'a', usersAffected: null, churnLinked: true }, { title: 'b', usersAffected: 30, churnLinked: false }, { title: 'c', usersAffected: 30, churnLinked: true }]).map((x) => x.title), ['c', 'b', 'a'])
const card = (id) => ({ id, title: 't' + id, scene: '장면 ' + id, rewrite: good })
const inp = { company: 'x', huk: card('H'), basics: ['1', '2', '3', '4'].map(card), fixFirst: [{ title: 'f', usersAffected: 5, churnLinked: true }], feedbackBase: 'https://x.test/' }
const tok = newToken(); assert.ok(isToken(tok)); assert.ok(!isToken('ABC'))
const rep = compose(inp, tok, 'report')
assert.equal(rep.basicIds.length, LIMITS.basics)
assert.ok(rep.md.indexOf('먼저 보실 사례') < rep.md.indexOf('꼭 챙길 기본') && rep.md.indexOf('꼭 챙길 기본') < rep.md.indexOf('먼저 고칠 것'))
assert.ok(rep.md.includes(`https://x.test/d/fb/${tok}?c=h&a=unknown`) && rep.md.includes(`?c=b2&a=will_try`) && rep.md.includes(`/d/fb/${tok}?a=result`))
assert.ok(!rep.md.includes('local:') && !rep.md.includes('tH#')) // 카드 id 를 링크·본문에 싣지 않음
for (const k of ['첫 행동', '걸리는 시간', '그만둘 기준', '이런 경우엔 하지 말 것', '가장 작은 실험']) assert.ok(rep.md.includes(k))
const mail = compose(inp, tok, 'mail').md
assert.ok(mail.includes('먼저 보실 사례') && !mail.includes('꼭 챙길 기본') && mail.includes('결론서에 정리'))
assert.ok(!compose({ ...inp, feedbackBase: null }, tok, 'report').md.includes('/d/fb/')) // 링크 주소가 없으면 링크 없음
assert.equal(feedbackLink('https://a/', 'T', '', 'result'), 'https://a/d/fb/T?a=result')
assert.equal(slotOf('H', ['A', 'B'], 'h'), 'H'); assert.equal(slotOf('H', ['A', 'B'], 'b1'), 'B'); assert.equal(slotOf('H', ['A'], 'b5'), null); assert.equal(slotOf(null, [], 'x'), null)

// G4 응답 검사
assert.deepEqual(parseFeedback('tried', 'b0', null), { ok: true, choice: 'tried', slot: 'b0', text: null })
assert.equal(parseFeedback('tried', 'b10', null).ok, false)
assert.equal(parseFeedback('delete', 'h', null).ok, false)
assert.equal(parseFeedback('result', '', '  ').ok, false)
assert.equal(parseFeedback('result', '', 'x'.repeat(2001)).ok, false)
assert.deepEqual(parseFeedback('result', 'h', ' 20명 중 3명 답 '), { ok: true, choice: 'result', slot: '', text: '20명 중 3명 답' })

// G5 고장 지점: 진단 → 풀 → 검색 → 칸 순서
const base = { poolHasSameGoal: true, retrievedSameGoal: true, needKindMatchesCard: true, emptyKeyFields: [] }
assert.equal(classifyFailure({ ...base, needKindMatchesCard: false, poolHasSameGoal: false }), 'wrong_diagnosis')
assert.equal(classifyFailure({ ...base, poolHasSameGoal: false }), 'no_case')
assert.equal(classifyFailure({ ...base, retrievedSameGoal: false, emptyKeyFields: ['why'] }), 'search_miss')
assert.equal(classifyFailure({ ...base, emptyKeyFields: ['why'] }), 'empty_field')

// 마이그: 새 표만, RLS·REVOKE, 롤백 짝
const sql = readFileSync(new URL('../supabase/migrations/20261215000002_v71fd_solution_feedback.sql', import.meta.url), 'utf8')
const code = sql.split('\n').filter((l) => !l.trim().startsWith('--')).join('\n')
assert.ok(!/\b(DROP|TRUNCATE|UPDATE)\b|(?<!ON )DELETE\b/i.test(code), '추가 전용이어야 함')
for (const t of ['solution_sends', 'solution_feedback', 'card_failure_points']) assert.ok(code.includes(`ALTER TABLE public.${t} ENABLE ROW LEVEL SECURITY`))
assert.ok(/REVOKE ALL ON [^;]*solution_feedback[^;]*FROM anon, authenticated/.test(code))
assert.ok(/'no_case','wrong_diagnosis','empty_field','search_miss'/.test(code) && /'unknown','tried','will_try','result'/.test(code))
assert.ok(/security_invoker = true/.test(code))
assert.ok(readFileSync(new URL('../supabase/migrations/20261215000002_v71fd_solution_feedback_rollback.sql', import.meta.url), 'utf8').includes('DROP TABLE IF EXISTS public.solution_sends'))

console.log('v71fd-g selftest ok')
