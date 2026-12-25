#!/usr/bin/env node
// t2-audit-sample(v71fg-5) 셀프테스트 — 네트워크·DB·Notion 없음.
//   node scripts/t2-audit-sample-selftest.mjs
// 지키는 것: (a) 경보 = 게이트와 같은 killSwitch 로 지금·3일 뒤 판정, 미달 시각 = 최신 20번째 채점 + 14일
// (b) 표본 12~20건·소스별 층화·원문 빈 행 제외·재현 가능 (c) Notion 블록 < 100·텍스트 상한·채점 칸 없음
// (d) 스크립트는 DB 에 쓰지 않고 로그에 원문·이유를 찍지 않는다 (e) 문턱 수치를 복사·변경하지 않는다 (f) 워크플로 권한·시크릿이 넓어지지 않는다

import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { KILL } from '../lib/analysis/auto-approval.ts'
import { SAMPLE, buildSampleBlocks, idTag, pickAuditSample, retripInfo } from '../lib/analysis/t2-audit-sample.ts'

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8')
const since = new Date('2026-09-28T12:30:00Z')
const graded = (n, at, extra = {}) => Array.from({ length: n }, (_, i) => ({ input_id: `id-${String(i).padStart(3, '0')}`, human_verdict: 'relevant', human_product_informative: true, human_graded_at: at, ...extra }))

// (a) 12/25 실측 모양: 20건 입력 중 1건 애매(정보 null → 창 밖) = 19건 → 지금 이미 미달.
{
  const a = [...graded(19, '2026-12-25T03:00:00Z'), { input_id: 'x', human_verdict: 'relevant', human_product_informative: null, human_graded_at: '2026-12-25T03:00:00Z' }]
  const r = retripInfo(a, { now: new Date('2026-12-25T04:00:00Z'), since })
  assert.equal(r.current.state, 'unverifiable'); assert.equal(r.current.recent, 19); assert.equal(r.alarm, true); assert.equal(r.dropsBelowAt, null)
}
// 20건이면 지금 열림, 1/8 03:00Z 에 미달 → 1/5 04:00Z(3일 앞)부터 경보, 1/4 에는 경보 없음.
{
  const a = graded(20, '2026-12-25T03:00:00Z')
  const r0 = retripInfo(a, { now: new Date('2027-01-04T04:00:00Z'), since })
  assert.equal(r0.alarm, false, '1/4 는 아직 경보가 아니다')
  assert.equal(r0.dropsBelowAt.toISOString(), '2027-01-08T03:00:00.000Z')
  const r1 = retripInfo(a, { now: new Date('2027-01-05T04:00:00Z'), since })
  assert.equal(r1.current.state === 'ok' || r1.current.state === 'warmup', true)
  assert.equal(r1.ahead.state, 'unverifiable'); assert.equal(r1.alarm, true)
  // 새 채점이 들어오면 경보가 풀린다.
  const r2 = retripInfo([...a, ...graded(20, '2027-01-04T00:00:00Z').map((x, i) => ({ ...x, input_id: `n${i}` }))], { now: new Date('2027-01-05T04:00:00Z'), since })
  assert.equal(r2.alarm, false)
}
// 시행 14일 안(워밍업)은 감사 건수로 끄지 않는다 — 게이트와 같다.
assert.equal(retripInfo([], { now: new Date('2026-10-01T00:00:00Z'), since }).alarm, false)

// (b) 표본
{
  const mk = (src, n, text = '충분히 긴 리뷰 원문입니다'.repeat(5)) => Array.from({ length: n }, (_, i) => ({ input_id: `${src}-${String(i).padStart(4, '0')}`, source_key: src, text, project: 'p', verdict: 'relevant', reason: '이유', product_informative: true, second_verdict: 'relevant', second_product_informative: true, auto_approved_at: '2026-11-24T00:00:00Z' }))
  const rows = [...mk('appstore', 300), ...mk('googleplay', 120), ...mk('reddit', 3), ...mk('empty', 50, '  ')]
  const p = pickAuditSample(rows, 16, 20261228)
  assert.equal(p.length, 16)
  const by = p.reduce((m, r) => ({ ...m, [r.source_key]: (m[r.source_key] ?? 0) + 1 }), {})
  assert.ok(by.appstore > by.googleplay && by.reddit >= 1, JSON.stringify(by))
  assert.equal(by.empty, undefined, '원문 빈 행은 뽑지 않는다')
  assert.deepEqual(pickAuditSample(rows, 16, 20261228).map((r) => r.input_id), p.map((r) => r.input_id), '같은 seed = 같은 표본')
  assert.equal(pickAuditSample(rows, 5).length, SAMPLE.min); assert.equal(pickAuditSample(rows, 99).length, SAMPLE.max)

  // (c) 블록
  const big = pickAuditSample(rows.map((r) => ({ ...r, text: '가'.repeat(5000), reason: '나'.repeat(5000) })), 20)
  const blocks = buildSampleBlocks(big, { kstDate: '2026-12-28', poolSize: 423, bySource: by, retrip: 'x' })
  assert.ok(blocks.length < 100, `블록 ${blocks.length}`)
  const texts = blocks.flatMap((b) => Object.values(b).flatMap((v) => v?.rich_text ?? []).map((t) => t.text.content))
  assert.ok(texts.every((t) => t.length <= 2000))
  assert.ok(texts.filter((t) => t.startsWith('원문 요지')).every((t) => !t.includes('가'.repeat(SAMPLE.textCut + 1))), '원문은 앞 400자만')
  assert.ok(!texts.some((t) => /☐|human_verdict:|정답/.test(t)), '채점 칸·정답을 싣지 않는다')
  assert.match(idTag('abc'), /^[0-9a-f]{8}$/)
}

// (d) 스크립트 정적 검사
{
  const s = read('scripts/t2-audit-sample.mjs')
  assert.ok(!/\.(update|insert|upsert|delete)\(/.test(s), 'DB 쓰기 없음')
  const logs = [...s.matchAll(/\blog\(`([^`]*)`\)/g)].map((m) => m[1]).join('\n')
  assert.ok(!/\br\.(text|reason|second_reason)\b|raw_text|input_id\}/.test(logs), '로그에 원문·이유·id 원본 없음')
  assert.ok(/idTag\(r\.input_id\)/.test(s), '로그 id 는 해시')
  assert.ok(/loadGuardedAuditWindow\(sb\)/.test(s), '게이트와 같은 감사 창')
  assert.ok(/needsHuman: true/.test(s))
}
// (e) 문턱은 auto-approval.ts 한 곳 — 이 모듈은 복사하지 않는다.
{
  const l = read('lib/analysis/t2-audit-sample.ts')
  assert.ok(!/minRecentAudits\s*:|warmupDays\s*:/.test(l), '문턱 복사 금지')
  assert.ok(/killSwitch\(audits/.test(l))
  assert.equal(KILL.minRecentAudits, 20); assert.equal(KILL.warmupDays, 14)
}
// (f) 워크플로
{
  const w = read('.github/workflows/t2-audit-sample.yml')
  assert.match(w, /permissions:\s*\n\s*contents: read\s*\n/)
  const secrets = [...new Set([...w.matchAll(/secrets\.([A-Z_]+)/g)].map((m) => m[1]))].sort()
  assert.deepEqual(secrets, ['NEXT_PUBLIC_SUPABASE_URL', 'NOTION_API_TOKEN', 'SUPABASE_SERVICE_ROLE_KEY'])
  assert.match(w, /- cron: '\d+ \d+ \* \* \*'/, '일일 크론(cron-watchdog 가 읽는 모양)')
}
console.log('✓ t2-audit-sample selftest 통과')
