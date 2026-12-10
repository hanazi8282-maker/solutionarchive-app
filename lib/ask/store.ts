// /ask 대화 저장 — 새 표 없이 consult_runs(kind='idea', scenario='ask') + consult_messages 를 쓴다. INSERT 와 SELECT 만.
// 모든 조회는 owner_email 로 거른다. 읽기·쓰기 실패는 던진다(빈 목록·0건으로 접지 않는다).
import { createRun, db, getRun, type Run } from '../consult/runs.ts'
import { emptyEvidence, type Evidence } from './guard.ts'

export const ASK_SCENARIO = 'ask'
export type Conversation = { id: string; title: string }
export type Message = { role: 'user' | 'assistant'; content: string; evidence?: Evidence }

export async function listConversations(owner: string): Promise<Conversation[]> {
  const { data, error } = await (await db())
    .from('consult_runs').select('id,one_liner')
    .eq('owner_email', owner).eq('scenario', ASK_SCENARIO)
    .order('created_at', { ascending: false }).limit(30)
  if (error) throw new Error(`대화 목록 조회 실패: ${error.message}`)
  return (data ?? []).map((r) => ({ id: r.id as string, title: (r.one_liner as string) || '제목 없음' }))
}

/** 내 /ask 대화만. 남의 것·진단 run 은 null. */
export async function getConversation(id: string, owner: string): Promise<Run | null> {
  const run = await getRun(id, owner)
  return run?.scenario === ASK_SCENARIO ? run : null
}

export const createConversation = (owner: string, question: string) =>
  createRun(owner, { kind: 'idea', name: null, url: null, oneLiner: question.slice(0, 80), scenario: ASK_SCENARIO })

/** getConversation 으로 소유를 확인한 run 에만 부른다. */
export async function loadMessages(runId: string, limit = 100): Promise<Message[]> {
  const { data, error } = await (await db())
    .from('consult_messages').select('role,content,tool')
    .eq('run_id', runId).in('role', ['user', 'assistant'])
    .order('id', { ascending: false }).limit(limit)
  if (error) throw new Error(`대화 조회 실패: ${error.message}`)
  return (data ?? []).reverse().map((m) => ({
    role: m.role as Message['role'],
    content: m.content as string,
    ...(m.role === 'assistant' ? { evidence: (m.tool as { evidence?: Evidence } | null)?.evidence ?? emptyEvidence() } : {}),
  }))
}

export async function addMessage(runId: string, role: Message['role'], content: string, tool: unknown = null): Promise<void> {
  const { error } = await (await db()).from('consult_messages').insert({ run_id: runId, role, content, tool })
  if (error) throw new Error(`대화 저장 실패: ${error.message}`)
}

/** since 이후 /ask 질문 수. owner 를 빼면 전체. 못 세면 던진다. */
export async function questionsSince(since: number, owner?: string): Promise<number> {
  let q = (await db())
    .from('consult_messages').select('id, consult_runs!inner(owner_email, scenario)', { count: 'exact' })
    .eq('role', 'user').eq('consult_runs.scenario', ASK_SCENARIO)
    .gte('created_at', new Date(since).toISOString())
  if (owner) q = q.eq('consult_runs.owner_email', owner)
  const { count, error } = await q.limit(1)
  if (error || count == null) throw new Error(`질문 수 확인 실패: ${error?.message ?? 'count 없음'}`)
  return count
}

/** 최근 1시간 이 사용자의 /ask 질문 수. 못 세면 던진다(상한이 조용히 열리면 안 된다). */
export async function questionsLastHour(owner: string, now = Date.now()): Promise<number> {
  const { count, error } = await (await db())
    .from('consult_messages').select('id, consult_runs!inner(owner_email, scenario)', { count: 'exact' })
    .eq('role', 'user').eq('consult_runs.owner_email', owner).eq('consult_runs.scenario', ASK_SCENARIO)
    .gte('created_at', new Date(now - 3600_000).toISOString()).limit(1)
  if (error || count == null) throw new Error(`질문 수 확인 실패: ${error?.message ?? 'count 없음'}`)
  return count
}
