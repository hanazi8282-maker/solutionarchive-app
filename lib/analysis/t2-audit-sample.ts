// T2 자동 승인(rr-v2) 감사 표본 공급(v71fg-5 B안) — 순수 함수만. DB·Notion 은 scripts/t2-audit-sample.mjs 가 한다.
//
// 왜 있나: 킬스위치(auto-approval.ts killSwitch)는 "최근 14일 감사 ≥ 20건"을 요구한다(§10.1 조건 3). 감사 시트가
// 아티팩트로만 나가 아무도 채점하지 않아 12/25 에 0건 → 게이트 닫힘이 됐다. 표본을 Notion 에 올려 채점자(남헌·제1참모)가
// 보게 하고, 창이 다시 비기 전에 경보를 낸다.
//
// ⛔ 채점하지 않는다. 문턱(KILL)을 읽기만 하고 바꾸지 않는다 — 판정은 killSwitch 를 그대로 부른다(복사본 없음).

import { createHash } from 'node:crypto'
import { KILL, killSwitch, scoreApproval } from './auto-approval.ts'
import type { AuditRow, KillResult } from './auto-approval.ts'
import { stratifiedSample } from './gradual-release.ts'

const DAY_MS = 86_400_000

/** 표본 크기(지시 12~20건)·주기(일). 3일마다 16건 = 14일에 약 64건 공급 — 절반만 채점돼도 20건을 넘는다. */
export const SAMPLE = { n: 16, min: 12, max: 20, everyDays: 3, leadDays: 3, textCut: 400, reasonCut: 300 } as const

export interface RetripInfo {
  current: KillResult
  /** leadDays 뒤 시각으로 같은 killSwitch 를 돌린 결과 — 새 채점이 없다는 가정. */
  ahead: KillResult
  /** 최근 감사가 minRecentAudits 아래로 떨어지는 시각(= 최신순 20번째 채점 + 14일). 채점이 20건 미만이면 null(이미 미달). */
  dropsBelowAt: Date | null
  alarm: boolean
  reason: string
}

/** 14일 감사 규칙이 다시 걸리는지(또는 이미 걸렸는지). 게이트와 같은 함수(killSwitch)·같은 수치(KILL)로 계산한다. */
export function retripInfo(audits: readonly AuditRow[], opts: { now: Date; since: Date; leadDays?: number }): RetripInfo {
  const lead = opts.leadDays ?? SAMPLE.leadDays
  const current = killSwitch(audits, { now: opts.now, since: opts.since })
  const ahead = killSwitch(audits, { now: new Date(opts.now.getTime() + lead * DAY_MS), since: opts.since })
  const ats = audits.filter((a) => scoreApproval(a) !== null).map((a) => Date.parse(a.human_graded_at as string)).sort((a, b) => b - a)
  const k = KILL.minRecentAudits
  const dropsBelowAt = ats.length >= k ? new Date(ats[k - 1] + KILL.warmupDays * DAY_MS) : null
  const alarm = current.state === 'unverifiable' || ahead.state === 'unverifiable'
  const when = dropsBelowAt ? dropsBelowAt.toISOString() : '이미 미달'
  const reason = current.state === 'unverifiable'
    ? `지금 이미 최근 ${KILL.warmupDays}일 감사 ${current.recent}건(필요 ${k}) — 게이트 닫힘`
    : ahead.state === 'unverifiable'
      ? `${lead}일 안에 최근 ${KILL.warmupDays}일 감사가 ${k}건 아래로 떨어진다(지금 ${current.recent}건, 미달 시각 ${when})`
      : `최근 ${KILL.warmupDays}일 감사 ${current.recent}건 — ${lead}일 뒤에도 ${ahead.recent}건(미달 시각 ${when})`
  return { current, ahead, dropsBelowAt, alarm, reason }
}

export interface SampleRow {
  input_id: string
  source_key: string
  text: string
  project: string
  verdict: string | null
  reason: string | null
  product_informative: boolean | null
  second_verdict: string | null
  second_product_informative: boolean | null
  second_reason?: string | null
  auto_approved_at: string | null
}

/** 소스별 층화(비례·소스당 최소 1) — 점진 해제 표본과 같은 stratifiedSample. 원문이 빈 행은 채점할 게 없어 뺀다. */
export function pickAuditSample<T extends SampleRow>(rows: readonly T[], n: number = SAMPLE.n, seed = 42): T[] {
  const size = Math.max(SAMPLE.min, Math.min(SAMPLE.max, Math.floor(n)))
  return stratifiedSample(rows.filter((r) => r.text.trim().length > 0), size, seed)
}

/** 공개 로그에 남기는 id 표지(원문·id 원본 대신). */
export const idTag = (id: string): string => createHash('sha256').update(id).digest('hex').slice(0, 8)

/** KST 날짜 문자열을 seed 로(같은 날 재실행은 같은 표본). */
export const seedOf = (kstDate: string): number => Number(kstDate.replace(/-/g, '')) || 42

const cut = (s: unknown, n: number): string => { const t = String(s ?? '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n)}…` : t }
const yn = (b: boolean | null | undefined): string => (b === true ? '있음' : b === false ? '없음' : '—')
const rt = (content: string) => [{ type: 'text', text: { content: content.slice(0, 2000) } }]
const para = (content: string) => ({ object: 'block', type: 'paragraph', paragraph: { rich_text: rt(content) } })

/**
 * 표본 페이지 본문(Notion blocks). 항목마다 제목 1 + 본문 1 = 2블록, 머리 3블록 → 20건이어도 43블록(< 100 요청 상한).
 * 원문 요지·승인 이유(1·2차 verdict·정보 판정·이유)만 싣는다. 채점 칸·정답·사람 판정은 싣지 않는다.
 */
export function buildSampleBlocks(items: readonly SampleRow[], meta: { kstDate: string; poolSize: number; bySource: Record<string, number>; retrip: string }): object[] {
  const src = Object.entries(meta.bySource).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ')
  const head = [
    para(`${meta.kstDate} KST · rr-v2 자동 승인 ∧ 사람 채점 없음 ${meta.poolSize}건(감사 창 가드 통과분)에서 소스별 층화 ${items.length}건 — ${src}`),
    para(`감사 창 상태: ${meta.retrip}`),
    para('채점은 이 페이지에 적지 않는다(채점자 남헌·제1참모). 키(input_id)로 review_relevance_verdicts 의 human_verdict·human_product_informative·human_graded_at 에 넣는다 — 그래야 킬스위치 창에 들어간다. 원문은 앞 400자만.'),
  ]
  const body = items.flatMap((r, i) => [
    { object: 'block', type: 'heading_3', heading_3: { rich_text: rt(`${i + 1}. ${r.source_key} · ${cut(r.project, 40)} · 키 ${r.input_id}`) } },
    para([
      `원문 요지: ${cut(r.text, SAMPLE.textCut)}`,
      `1차 ${r.verdict ?? '—'} · 정보 ${yn(r.product_informative)} — ${cut(r.reason, SAMPLE.reasonCut) || '(이유 없음)'}`,
      `2차 ${r.second_verdict ?? '—'} · 정보 ${yn(r.second_product_informative)}${r.second_reason ? ` — ${cut(r.second_reason, SAMPLE.reasonCut)}` : ''}`,
      `승인 ${r.auto_approved_at ?? '—'}`,
    ].join('\n')),
  ])
  return [...head, ...body]
}
