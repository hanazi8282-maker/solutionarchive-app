// Next 16 의 proxy(구 middleware). 사람 화면·API 를 로그인 + 허용 목록으로 막는다.
//
// 기본은 잠김이다: lib/auth/policy.ts 의 공개 경로(로그인·콜백·익명 퀴즈·크론/웹훅) 말고는 전부 검사한다.
// 공개 경로는 Supabase 를 부르기 전에 통과시킨다 — 크론이 인증 서버 장애에 끌려가지 않게.
//
// 이게 유일한 방어가 아니다. DB 에 쓰는 서버 액션은 lib/auth/session.ts requireAllowedUser 를 따로 부른다.

import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { consultAuthBypassActive, denyStatus, isConsultOpen, isConsultUserPath, isPublicPath, resolveAuth, resolveConsultUser, verdictMessage } from './lib/auth/policy'

// 2026-11-13 로그인 우회 창 동안 /consult 전체에 noindex(지시서 §1-4) — 우회가 꺼져 있으면 아무 영향 없다.
function withConsultNoIndex(res: NextResponse, pathname: string): NextResponse {
  if (pathname.startsWith('/consult') && consultAuthBypassActive(process.env.CONSULT_AUTH_DISABLED, process.env.CONSULT_AUTH_DISABLED_UNTIL)) {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return res
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  // 질문 화면은 공개지만 로그인한 사람의 만료 토큰은 여기서 갱신해야 한다(서버 컴포넌트는 쿠키를 못 쓴다).
  const askScreen = pathname === '/ask' || (pathname === '/' && process.env.ASK_AS_HOME === '1')
  if (askScreen && req.cookies.getAll().some((c) => c.name.startsWith('sb-'))) return refreshSession(req)
  if (isPublicPath(pathname) || isConsultOpen(pathname)) return withConsultNoIndex(NextResponse.next(), pathname)

  // @supabase/ssr 규약: 토큰이 갱신되면 요청과 응답 양쪽에 새 쿠키를 쓴다.
  let res = NextResponse.next({ request: req })
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const sb = url && key
    ? createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list, headers) => {
          list.forEach(({ name, value }) => req.cookies.set(name, value))
          res = NextResponse.next({ request: req })
          list.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
          Object.entries(headers ?? {}).forEach(([k, v]) => res.headers.set(k, v))
        },
      },
    })
    : null

  // 컨설팅 사용자 영역(v71ci R0) — 허용 목록 없이 로그인만 본다. /consult/admin 은 여기 안 걸려 아래 허용 목록 판정으로 간다.
  if (isConsultUserPath(pathname)) {
    const cu = await resolveConsultUser(sb && (() => sb.auth.getUser()), {
      disabledRaw: process.env.CONSULT_AUTH_DISABLED,
      untilRaw: process.env.CONSULT_AUTH_DISABLED_UNTIL,
    })
    if (cu.kind === 'ok') return withConsultNoIndex(res, pathname)
    if (cu.kind === 'unavailable') console.error(`[auth] consult session check unavailable: ${cu.detail}`)
    const page = !pathname.startsWith('/api/') && (req.method === 'GET' || req.method === 'HEAD')
    const d = page
      ? NextResponse.redirect(new URL(pathname.startsWith('/ask') ? '/ask' : `/consult/login?next=${encodeURIComponent(pathname + search)}`, req.url))
      : NextResponse.json({ error: cu.kind === 'anonymous' ? '로그인이 필요합니다.' : '인증 확인 불가' }, { status: cu.kind === 'anonymous' ? 401 : 503 })
    res.cookies.getAll().forEach((c) => d.cookies.set(c))
    return d
  }

  // ponytail: 요청마다 Supabase Auth 에 getUser 1회(네트워크). 내부 도구 트래픽이라 둔다 —
  //   느려지면 비대칭 JWT 서명키 + getClaims()(로컬 검증)로 바꾼다.
  const verdict = await resolveAuth(process.env.AUTH_ALLOWED_EMAILS, sb && (() => sb.auth.getUser()))
  if (verdict.kind === 'allowed') return res
  if (verdict.kind === 'unavailable') console.error(`[auth] proxy session check unavailable: ${verdict.detail}`)

  // 화면 이동은 /login 으로 보낸다. 로그인 화면이 같은 판정을 다시 해서 사유(로그인 필요 /
  // 허용 목록 밖 / 목록 미설정 / 확인 불가)를 그대로 보여준다. API·폼 POST 는 리디렉트 대신 상태 코드.
  const isPageView = !pathname.startsWith('/api/') && (req.method === 'GET' || req.method === 'HEAD')
  // 컨설팅 운영진 화면은 내부 로그인이 아니라 컨설팅 전용 안내로 보낸다(v71ck 6).
  const consultAdmin = pathname === '/consult/admin' || pathname.startsWith('/consult/admin/')
  const deny = isPageView
    ? NextResponse.redirect(new URL(consultAdmin ? '/consult/denied' : `/login?next=${encodeURIComponent(pathname + search)}`, req.url))
    : NextResponse.json({ error: verdictMessage(verdict) }, { status: denyStatus(verdict) })
  res.cookies.getAll().forEach((c) => deny.cookies.set(c))
  return deny
}

/** 통과는 시키되 세션 쿠키만 갱신한다. */
async function refreshSession(req: NextRequest) {
  let res = NextResponse.next({ request: req })
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return res
  const sb = createServerClient(url, key, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list, headers) => {
        list.forEach(({ name, value }) => req.cookies.set(name, value))
        res = NextResponse.next({ request: req })
        list.forEach(({ name, value, options }) => res.cookies.set(name, value, options))
        Object.entries(headers ?? {}).forEach(([k, v]) => res.headers.set(k, v as string)) // CDN 캐시 금지 헤더
      },
    },
  })
  await sb.auth.getUser().catch(() => null)
  return res
}

export const config = {
  // 정적 자산만 뺀다. 경로별 공개 여부는 matcher 가 아니라 isPublicPath 가 정한다(셀프테스트 대상).
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
