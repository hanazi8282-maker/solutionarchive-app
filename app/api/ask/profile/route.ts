// GET/PUT /api/ask/profile — 본인 것만. 이메일은 세션에서만 읽고, 클라이언트가 보낸 이메일·동의 시각은 무시한다.
import { NextResponse, type NextRequest } from 'next/server'
import { requireConsultUser } from '@/lib/consult/session'
import { getAskGate } from '@/lib/ask/gate-server'
import { createProfile, updateProfile } from '@/lib/ask/profile'
import { validateAnswers } from '@/lib/ask/survey'

const fail = (status: number, code: string, error: string, extra: object = {}) => NextResponse.json({ code, error, ...extra }, { status })

export async function GET() {
  const auth = await requireConsultUser()
  if (!auth.ok) return fail(auth.status, 'auth', auth.message)
  try {
    const gate = await getAskGate(auth.email)
    if (gate.state === 'blocked') return fail(403, 'not_allowed', '아직 이용 대상이 아닌 계정입니다.')
    return NextResponse.json({ profile: gate.profile ?? null }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (e) {
    console.error('[ask] profile read failed:', e instanceof Error ? e.message : e)
    return fail(503, 'server', '지금은 회사 정보를 불러올 수 없습니다. 잠시 뒤 다시 시도해 주세요.')
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireConsultUser()
  if (!auth.ok) return fail(auth.status, 'auth', auth.message)
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415, 'input', '요청 형식이 맞지 않습니다.')
  const body = (await req.json().catch(() => null)) as { answers?: unknown; others?: unknown; consent?: unknown; age?: unknown } | null
  const v = validateAnswers(body?.answers, body?.others)
  if (!v.ok) return fail(400, 'input', '입력하신 내용을 확인해 주세요.', { errors: v.errors })
  try {
    const gate = await getAskGate(auth.email)
    if (gate.state === 'blocked') return fail(403, 'not_allowed', '아직 이용 대상이 아닌 계정입니다.')
    if (gate.profile) await updateProfile(auth.email, v.answers)
    else {
      if (body?.consent !== true || body?.age !== true) return fail(400, 'input', '필수 동의 항목을 확인해 주세요.', { errors: { consent: '두 항목에 모두 동의해 주세요.' } })
      await createProfile(auth.email, v.answers)
    }
    return NextResponse.json({ ok: true })
  } catch (e) {
    console.error('[ask] profile save failed:', e instanceof Error ? e.message : e)
    return fail(503, 'server', '저장하지 못했습니다. 잠시 뒤 다시 시도해 주세요.')
  }
}
