// POST /api/ask — 질문 1건. 응답은 NDJSON 스트림(meta → step… → delta… → done | error).
// proxy 가 로그인을 보고, 여기서 requireConsultUser → getAskGate(허용 목록·설문·하루 상한) 순으로 최종 판정한다. 소유자는 세션 이메일.
import { NextResponse, type NextRequest } from 'next/server'
import { requireConsultUser } from '@/lib/consult/session'
import { capExceeded } from '@/lib/consult/usage'
import { askTurn } from '@/lib/ask/agent'
import { QUESTION_MAX, hourlyLimit } from '@/lib/ask/guard'
import { getAskGate } from '@/lib/ask/gate-server'
import { companyContext } from '@/lib/ask/survey'
import { addMessage, createConversation, getConversation, loadMessages, questionsLastHour } from '@/lib/ask/store'

export const maxDuration = 120

// ponytail: 인스턴스 안에서만 동시 질문 1건. 인스턴스가 여럿이면 상한을 몇 건 넘길 수 있다 — 정확해야 하면 DB 예약 행(스키마 변경).
const inFlight = new Set<string>()
const fail = (status: number, code: string, error: string) => NextResponse.json({ code, error }, { status })

export async function POST(req: NextRequest) {
  const auth = await requireConsultUser()
  if (!auth.ok) return fail(auth.status, 'auth', auth.message)
  // JSON 만 받는다 — 다른 사이트의 폼 POST 는 이 형식을 못 보낸다.
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415, 'input', '요청 형식이 맞지 않습니다.')
  const body = (await req.json().catch(() => null)) as { question?: unknown; conversationId?: unknown } | null
  const question = typeof body?.question === 'string' ? body.question.trim() : ''
  if (question.length < 2 || question.length > QUESTION_MAX) return fail(400, 'input', `질문은 2자 이상 ${QUESTION_MAX}자 이하로 적어 주십시오.`)

  const owner = auth.email
  if (inFlight.has(owner)) return fail(429, 'busy', '앞의 질문에 답하는 중입니다. 답이 끝난 뒤 보내 주십시오.')
  inFlight.add(owner)
  let handedOff = false
  try {
    const gate = await getAskGate(owner, { usage: true })
    if (gate.state === 'blocked') return fail(403, 'not_allowed', '아직 이용 대상이 아닌 계정입니다.')
    if (gate.state === 'needs_profile') return fail(403, 'profile_required', '회사 정보를 먼저 입력해 주세요.')
    if (gate.state === 'capped') return NextResponse.json({ code: 'capped', scope: gate.scope, error: gate.scope === 'user' ? '오늘 질문할 수 있는 횟수를 모두 쓰셨습니다. 내일 다시 이용해 주세요.' : '오늘 준비한 답변 분량이 모두 소진됐습니다. 내일 다시 이용해 주세요.' }, { status: 429 })
    // 'master' 는 위 세 갈래를 지나 여기로 온다. 시간당 한도·비용 상한은 마스터에게도 건다.
    const company = gate.profile ? companyContext(gate.profile.answers) : ''
    const limit = hourlyLimit(process.env.ASK_HOURLY_LIMIT)
    if ((await questionsLastHour(owner)) >= limit) return fail(429, 'limit', `1시간에 ${limit}건까지 질문할 수 있습니다. 잠시 뒤 다시 시도해 주십시오.`)
    if (await capExceeded()) return fail(429, 'cap', '오늘 사용할 수 있는 분량을 모두 썼습니다. 내일 다시 시도해 주십시오.')

    const given = typeof body?.conversationId === 'string' ? body.conversationId : null
    const run = given ? await getConversation(given, owner) : await createConversation(owner, question)
    if (!run) return fail(404, 'input', '대화를 찾을 수 없습니다.')
    const history = given ? await loadMessages(run.id, 6) : []
    await addMessage(run.id, 'user', question)

    const enc = new TextEncoder()
    const stream = new ReadableStream({
      async start(c) {
        // 브라우저가 먼저 끊어도 답은 끝까지 만들어 저장한다.
        const send = (o: object) => { try { c.enqueue(enc.encode(`${JSON.stringify(o)}\n`)) } catch { /* 연결 끊김 */ } }
        try {
          send({ type: 'meta', conversationId: run.id })
          const r = await askTurn({ runId: run.id, owner, question, history, company, onStep: (label) => send({ type: 'step', label }) })
          await addMessage(run.id, 'assistant', r.text, { evidence: r.evidence })
          // 답은 검사를 통과한 뒤에만 나간다 — 그래서 모델 토큰이 아니라 완성된 답을 조각내 흘린다.
          for (const part of r.text.match(/[\s\S]{1,12}/g) ?? []) {
            send({ type: 'delta', text: part })
            await new Promise((ok) => setTimeout(ok, 12))
          }
          send({ type: 'done', evidence: r.evidence })
        } catch (e) {
          console.error('[ask] turn failed:', e instanceof Error ? e.message : e)
          send({ type: 'error', error: '지금 답변을 만들 수 없습니다. 잠시 후 다시 시도해 주세요.' })
        } finally {
          inFlight.delete(owner)
          try { c.close() } catch { /* 이미 닫힘 */ }
        }
      },
    })
    handedOff = true
    return new Response(stream, { headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' } })
  } catch (e) {
    console.error('[ask] request failed:', e instanceof Error ? e.message : e)
    return fail(503, 'server', '지금은 질문을 받을 수 없습니다. 잠시 뒤 다시 시도해 주십시오.')
  } finally {
    if (!handedOff) inFlight.delete(owner)
  }
}
