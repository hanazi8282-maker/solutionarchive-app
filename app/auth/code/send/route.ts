// POST /auth/code/send — /ask 로그인 메일(코드 + 링크) 발송. 응답 문구로 계정 존재 여부를 알려 주지 않는다.
import { NextResponse, type NextRequest } from 'next/server'
import { createSessionClient } from '@/lib/auth/session'
import { parseAllowlist } from '@/lib/auth/policy'
import { isMasterEmail, mayUse, signupMode } from '@/lib/ask/gate'
import { allow } from '@/lib/ask/send-limit'

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/
const FAILED = '코드를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.'
const fail = (status: number) => NextResponse.json({ error: FAILED }, { status })

export async function POST(req: NextRequest) {
  if (!req.headers.get('content-type')?.startsWith('application/json')) return fail(415)
  const body = (await req.json().catch(() => null)) as { email?: unknown } | null
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!EMAIL.test(email) || email.length > 254) return NextResponse.json({ error: '이메일 주소를 확인해 주세요.' }, { status: 400 })
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown'
  if (!allow(`ip:${ip}`, 20, 3600_000) || !allow(`min:${email}`, 1, 60_000) || !allow(`hour:${email}`, 5, 3600_000)) return fail(429)
  // 허용 목록 밖이면 보내지 않고 같은 응답을 준다. 마스터는 목록과 무관하게 보낸다.
  if (!isMasterEmail(email, process.env.ASK_MASTER_EMAILS) && !mayUse(email, signupMode(process.env.ASK_SIGNUP_MODE), parseAllowlist(process.env.AUTH_ALLOWED_EMAILS))) return NextResponse.json({ ok: true })
  const sb = await createSessionClient()
  if (!sb) { console.error('[ask-auth] send failed: no supabase env'); return fail(503) }
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { shouldCreateUser: true, emailRedirectTo: `${req.nextUrl.origin}/auth/callback?next=/ask` },
  })
  if (error) { console.error(`[ask-auth] signInWithOtp failed: ${error.status ?? '-'} ${error.code ?? error.name}`); return fail(502) }
  return NextResponse.json({ ok: true })
}
