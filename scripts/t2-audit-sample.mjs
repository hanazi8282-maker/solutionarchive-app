#!/usr/bin/env node
// T2 자동 승인(rr-v2) 감사 표본 공급 + 14일 감사 규칙 재걸림 경보(v71fg-5 B안·3번). .github/workflows/t2-audit-sample.yml 이 매일 부른다.
//
//   node --env-file=.env.local scripts/t2-audit-sample.mjs --dry           (DB 읽기만 — Notion 쓰기 0, 건수·id 해시만 출력)
//   node scripts/t2-audit-sample.mjs [--force] [--n 16]                    (--force: 3일 주기 생성일이 아니어도 표본을 올린다)
//
// 하는 것 (읽기 전용 DB):
//   1) 경보 — 승인 스크립트와 같은 감사 창(loadGuardedAuditWindow)·같은 killSwitch 로 지금과 3일 뒤를 판정한다.
//      어느 쪽이든 'unverifiable'(최근 14일 감사 < 20)이면 일일 상태 로그에 사람판단필요=true(§10.2 예외 8번 — 감사 채점은 사람 입력).
//   2) 표본 — 3일 주기 생성일(isSheetDay)에 rr-v2 승인 ∧ human_verdict 없음 ∧ 감사 창 가드 통과(채점하면 창에 들어가는 행)에서
//      소스별 층화 16건을 Notion "감사 표본" 페이지 아래 날짜 하위 페이지로 올린다. 같은 날 하위 페이지가 있으면 건너뛴다.
// 안 하는 것: DB 쓰기 0(판정·승인·채점·문턱 불변) · 채점 · 로그에 원문/이유/id 원본 출력(건수·소스 분포·sha256 앞 8자만).
//
// "감사 표본" 페이지 위치: 리포 변수 AUDIT_SAMPLE_NOTION_PAGE_ID 가 있으면 그 페이지. 없으면 연동이 볼 수 있는 페이지 중 제목이
//   정확히 "감사 표본"인 것, 그것도 없으면 제목이 "CC 지시함"인 페이지/DB 아래에 만든다. 셋 다 안 되면 실패(§7.1 — 조용히 넘기지 않는다).
// 종료코드: 0 정상(경보 포함) · 2 설정/조회 실패 · 3 Notion 쓰기 실패

import { createClient } from '../lib/supabase/server.ts'
import { parseSince } from '../lib/analysis/auto-approval.ts'
import { AUDIT_WINDOW_EXCLUDE, applyApprovalGuard, countBySource, loadGuardedAuditWindow } from '../lib/analysis/gradual-release.ts'
import { isSheetDay } from '../lib/analysis/audit-sheet.ts'
import { SAMPLE, buildSampleBlocks, idTag, pickAuditSample, retripInfo, seedOf } from '../lib/analysis/t2-audit-sample.ts'
import { notionRequest } from './notion-api.mjs'
import { kstDate, recordStatusLog } from './notion-status-log.mjs'

const args = process.argv.slice(2)
const dry = args.includes('--dry')
const force = args.includes('--force')
const nArg = args.includes('--n') ? Number(args[args.indexOf('--n') + 1]) : SAMPLE.n
const log = (m) => console.log(`[${new Date().toISOString()}] ${m}`)
const now = new Date()
const today = kstDate(now)
const token = process.env.NOTION_API_TOKEN
const runUrl = process.env.GITHUB_RUN_ID ? `https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}` : 'local'

if (!Number.isFinite(nArg)) { console.error('--n 은 숫자'); process.exit(2) }
const since = parseSince(process.env.AUTO_APPROVAL_SINCE)
if (!since) { console.error('✗ AUTO_APPROVAL_SINCE 가 없거나 날짜가 아니다 — 킬스위치 창을 계산할 수 없다'); process.exit(2) }
if (!dry && !token) { console.error('✗ NOTION_API_TOKEN 없음 — 표본·경보를 올릴 수 없다(--dry 로만 돈다)'); process.exit(2) }
const sb = await createClient()
if (!sb) { console.error('✗ DB 연결 실패 — NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY'); process.exit(2) }

// ── 1) 경보: 게이트와 같은 창·같은 함수.
const aw = await loadGuardedAuditWindow(sb)
if (!aw.ok) { console.error(`✗ ${aw.error}`); process.exit(2) }
const rt = retripInfo(aw.audits, { now, since })
log(`감사 창 ${aw.audits.length}건 · 지금 ${rt.current.state}(최근 14일 ${rt.current.recent}건) · ${SAMPLE.leadDays}일 뒤 ${rt.ahead.state}(${rt.ahead.recent}건) · 20건 미달 시각 ${rt.dropsBelowAt?.toISOString() ?? '이미 미달'}`)
let exit = 0
if (rt.alarm) {
  log(`⚠️ 경보 — ${rt.reason}`)
  if (!dry) {
    const w = await recordStatusLog({
      date: today, track: 'CTO',
      done: `T2 감사 창 경보 — ${rt.reason}`,
      blocked: `킬스위치 14일 감사 규칙(필요 20건)이${rt.current.state === 'unverifiable' ? '이미 걸려 자동 승인이 닫혀 있다' : `${SAMPLE.leadDays}일 안에 다시 걸린다`}`,
      next: 'Notion "감사 표본" 페이지의 최신 표본을 채점(human_verdict·human_product_informative·human_graded_at)해 최근 14일 감사를 20건 이상으로 채운다',
      needsHuman: true, // v19 §10.2 예외 8번: 감사 채점은 남헌(또는 지정된 채점자)만 줄 수 있는 입력
      note: `t2-audit-sample · ${runUrl}`,
    })
    log(w.ok ? `Notion 경보 기록: ${w.title}` : `Notion 경보 기록 실패 — ${w.stage}: ${w.error}`)
    if (!w.ok) exit = 3
  }
}

// ── 2) 표본.
if (!force && !isSheetDay(today, SAMPLE.everyDays)) { log(`${today} 는 ${SAMPLE.everyDays}일 주기 생성일이 아니다 — 표본 건너뜀(실패 아님)`); process.exit(exit) }

const pool = []
for (let from = 0; ; from += 1000) {
  const { data, error } = await sb.from('review_relevance_verdicts').select('*')
    .eq('auto_approval_rule', 'rr-v2').not('auto_approved_at', 'is', null).is('human_verdict', null)
    .order('input_id').range(from, from + 999)
  if (error) { console.error(`✗ 승인 행 조회 실패: ${error.code ?? ''} ${error.message}`); process.exit(2) }
  pool.push(...(data ?? []))
  if ((data ?? []).length < 1000) break
}
// 채점해도 창에 안 들어가는 행(가드 밖)은 사람 시간을 헛쓴다 — 창과 같은 AUDIT_WINDOW_EXCLUDE 로 뺀다.
const g = await applyApprovalGuard(sb, pool.map((r) => r.input_id))
if (!g.ok) { console.error(`✗ ${g.error}`); process.exit(2) }
const kept = pool.filter((r) => !AUDIT_WINDOW_EXCLUDE.has(g.reasonOf.get(r.input_id)))
const inputs = new Map()
for (let i = 0; i < kept.length; i += 200) {
  const { data, error } = await sb.from('analysis_inputs').select('id, source_key, raw_text').in('id', kept.slice(i, i + 200).map((r) => r.input_id))
  if (error) { console.error(`✗ 원문 조회 실패: ${error.message}`); process.exit(2) }
  for (const x of data ?? []) inputs.set(x.id, x)
}
const { data: projects, error: pErr } = await sb.from('analysis_projects').select('id, product_elevator_pitch')
if (pErr) { console.error(`✗ 프로젝트 조회 실패: ${pErr.message}`); process.exit(2) }
const pitch = new Map((projects ?? []).map((p) => [p.id, p.product_elevator_pitch ?? '(소개 없음)']))
const rows = kept.map((r) => ({
  input_id: r.input_id, source_key: String(inputs.get(r.input_id)?.source_key ?? '(소스 미상)'), text: inputs.get(r.input_id)?.raw_text ?? '',
  project: pitch.get(r.project_id) ?? '(프로젝트 미상)', verdict: r.verdict, reason: r.reason ?? null,
  product_informative: r.product_informative ?? null, second_verdict: r.second_verdict ?? null,
  second_product_informative: r.second_product_informative ?? null, second_reason: r.second_reason ?? null, auto_approved_at: r.auto_approved_at,
}))
const picked = pickAuditSample(rows, nArg, seedOf(today))
const bySource = countBySource(picked)
log(`표본 모집단: 승인·미채점 ${pool.length}건 − 창 가드 밖 ${pool.length - kept.length}건 = ${rows.length}건 → 층화 ${picked.length}건 ${JSON.stringify(bySource)}`)
log(`표본 id 해시: ${picked.map((r) => idTag(r.input_id)).join(' ')}`)
if (picked.length === 0) { log('표본 0건 — 올릴 것이 없다(실패 아님). 승인이 닫혀 있으면 새 승인 행이 늘지 않는다.'); process.exit(exit) }

// ── Notion
const titleOf = (o) => Object.values(o?.properties ?? {}).find((p) => p?.type === 'title')?.title?.map((t) => t.plain_text ?? '').join('')
  ?? (o?.title ?? []).map((t) => t.plain_text ?? '').join('')
async function findByTitle(q, filterPage) {
  const res = await notionRequest(token, 'POST', '/search', { query: q, page_size: 50, ...(filterPage ? { filter: { property: 'object', value: 'page' } } : {}) })
  if (!res.ok) return { ok: false, error: res.error }
  return { ok: true, hit: (res.data?.results ?? []).find((o) => !o.archived && !o.in_trash && titleOf(o)?.trim() === q) ?? null }
}
async function resolveSamplePage() {
  if (process.env.AUDIT_SAMPLE_NOTION_PAGE_ID) return { ok: true, id: process.env.AUDIT_SAMPLE_NOTION_PAGE_ID, how: '변수 AUDIT_SAMPLE_NOTION_PAGE_ID' }
  const s = await findByTitle('감사 표본', true)
  if (!s.ok) return s
  if (s.hit) return { ok: true, id: s.hit.id, how: '제목 검색' }
  const p = await findByTitle('CC 지시함', false)
  if (!p.ok) return p
  if (!p.hit) return { ok: false, error: '연동이 볼 수 있는 "감사 표본"·"CC 지시함"이 없다 — 페이지를 연동에 공유하거나 AUDIT_SAMPLE_NOTION_PAGE_ID 를 넣어라' }
  if (dry) return { ok: true, id: null, how: `"CC 지시함"(${p.hit.object}) 아래에 새로 만들 예정` }
  let body
  if (p.hit.object === 'database') {
    const titleProp = Object.entries(p.hit.properties ?? {}).find(([, v]) => v?.type === 'title')?.[0]
    if (!titleProp) return { ok: false, error: '"CC 지시함" DB 의 제목 속성을 못 찾았다' }
    body = { parent: { database_id: p.hit.id }, properties: { [titleProp]: { title: [{ text: { content: '감사 표본' } }] } } }
  } else {
    body = { parent: { page_id: p.hit.id }, properties: { title: { title: [{ text: { content: '감사 표본' } }] } } }
  }
  const c = await notionRequest(token, 'POST', '/pages', body)
  return c.ok ? { ok: true, id: c.data.id, how: `"CC 지시함" 아래 새로 만듦` } : { ok: false, error: `"감사 표본" 생성 실패 — ${c.error}` }
}

const page = await resolveSamplePage()
if (!page.ok) { console.error(`✗ Notion 위치 확인 실패: ${page.error}`); process.exit(dry ? 2 : 3) }
log(`"감사 표본" 위치: ${page.how}`)
const batchTitle = `감사 표본 ${today} (${picked.length}건)`
if (dry) { log(`--dry: Notion 에 쓰지 않는다 — 올릴 하위 페이지 "${batchTitle}" ${buildSampleBlocks(picked, { kstDate: today, poolSize: rows.length, bySource, retrip: rt.reason }).length}블록`); process.exit(exit) }

// 같은 날 하위 페이지가 이미 있으면(재실행) 다시 올리지 않는다.
for (let cursor; ;) {
  const ch = await notionRequest(token, 'GET', `/blocks/${page.id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ''}`)
  if (!ch.ok) { console.error(`✗ 하위 페이지 조회 실패 — ${ch.error}`); process.exit(3) }
  if ((ch.data.results ?? []).some((b) => b.type === 'child_page' && String(b.child_page?.title ?? '').startsWith(`감사 표본 ${today}`))) { log(`오늘 표본이 이미 있다 — 건너뜀`); process.exit(exit) }
  if (!ch.data.has_more) break
  cursor = ch.data.next_cursor
}
const created = await notionRequest(token, 'POST', '/pages', {
  parent: { page_id: page.id },
  properties: { title: { title: [{ text: { content: batchTitle } }] } },
  children: buildSampleBlocks(picked, { kstDate: today, poolSize: rows.length, bySource, retrip: rt.reason }),
})
if (!created.ok) { console.error(`✗ 표본 페이지 생성 실패 — ${created.error}`); process.exit(3) }
// 재확인(§7.1): 다시 읽어 부모가 맞는지 본다.
const back = await notionRequest(token, 'GET', `/pages/${created.data.id}`)
const parentOk = back.ok && String(back.data?.parent?.page_id ?? '').replace(/-/g, '') === String(page.id).replace(/-/g, '')
log(parentOk ? `표본 페이지 생성·재확인: "${batchTitle}"` : `✗ 표본 페이지 재확인 실패 — ${back.ok ? '부모 불일치' : back.error}`)
process.exit(parentOk ? exit : 3)
