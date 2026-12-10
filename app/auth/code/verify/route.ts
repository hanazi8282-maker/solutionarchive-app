// POST /auth/code/verify — 메일의 코드를 세션 쿠키로 바꾼다.
import { NextResponse, type NextRequest } from 'next/server'
import { createSessionClient } from '@/lib/auth/session'
import { allow, attempt, clearTries } from '@/lib/ask/send-limit'
import { isCode } from '@/lib/ask/code'

const fail = (status: number) => NextResponse.json({ error: "코드가 맞지 않거나 시간이 지났습니다. 6자리 숫자를 다시 확인하거나 '다시 보내기'를 눌러 주세요." }, { status })
const LOCKED = '코드를 여러 번 잘못 입력하셨습니다. 15분 뒤에 다시 시도해 주세요.'

export async function POST(req: NextRequest) {
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415)
  const body = (await req.json().catch(() => null)) as { email?: unknown; token?: unknown } | null
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const token = typeof body?.token === 'string' ? body.token.replace(/\s/g, '') : ''
  if (!email || !isCode(token)) return fail(400)
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (!allow(`verify-ip:${ip}`, 30, 3600_000) || !allow(`verify:${email}`, 10, 600_000)) return fail(429)
  const sb = await createSessionClient()
  if (!sb) return fail(503)
  if (!attempt(email)) return NextResponse.json({ error: LOCKED }, { status: 429 })
  // 신규 가입 확인 코드와 기존 로그인 코드 둘 다 type 'email' 로 확인된다(v71ez 실측).
  const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' })
  if (error) { console.error(`[ask-auth] verifyOtp failed: ${error.status ?? '-'} ${error.code ?? error.name}`); return fail(401) }
  clearTries(email)
  return NextResponse.json({ ok: true })
}
