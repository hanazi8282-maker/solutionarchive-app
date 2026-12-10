// POST /auth/code/verify — 메일의 코드를 세션 쿠키로 바꾼다.
import { NextResponse, type NextRequest } from 'next/server'
import { createSessionClient } from '@/lib/auth/session'
import { allow } from '@/lib/ask/send-limit'

const fail = (status: number) => NextResponse.json({ error: '코드가 맞지 않거나 시간이 지났습니다. 다시 확인해 주세요.' }, { status })

export async function POST(req: NextRequest) {
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415)
  const body = (await req.json().catch(() => null)) as { email?: unknown; token?: unknown } | null
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  const token = typeof body?.token === 'string' ? body.token.replace(/\s/g, '') : ''
  if (!email || !/^\d{6,10}$/.test(token)) return fail(400)
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (!allow(`verify-ip:${ip}`, 30, 3600_000) || !allow(`verify:${email}`, 10, 600_000)) return fail(429)
  const sb = await createSessionClient()
  if (!sb) return fail(503)
  const { error } = await sb.auth.verifyOtp({ email, token, type: 'email' })
  if (error) { console.error(`[ask-auth] verifyOtp failed: ${error.status ?? '-'} ${error.code ?? error.name}`); return fail(401) }
  return NextResponse.json({ ok: true })
}
