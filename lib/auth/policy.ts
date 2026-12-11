// 로그인 판정 규칙 한 벌 — proxy.ts(경로 보호)와 lib/auth/session.ts(서버 액션 가드)가 같이 쓴다.
// import 가 하나도 없다. scripts/auth-selftest.mjs 가 node 로 바로 불러 검사한다.
//
// ponytail: 허용 목록 = 전원 같은 권한. CLAUDE.md §5 의 역할×브랜드 RBAC 는 아직 없다.
//   다음 단계: user_roles(user_id, role, brand_access[]) 테이블 + 세션 클라이언트로 RLS 적용.
//   지금 DB 쿼리는 lib/supabase/server.ts 의 service_role 이라 RLS 를 우회한다 — 로그인은
//   "누가 앱에 들어오나"만 막는다. RBAC 가 붙으면 AUTH_ALLOWED_EMAILS 는 첫 super_admin 부트스트랩용으로만 남긴다.

export type AuthVerdict =
  | { kind: 'allowed'; email: string }
  | { kind: 'anonymous' }
  | { kind: 'forbidden'; email: string }
  | { kind: 'allowlist_unset' }
  | { kind: 'unavailable'; detail: string }

export type GuardResult = { ok: true; email: string } | { ok: false; message: string }

/** supabase.auth.getUser() 응답 중 판정에 쓰는 부분만. */
type UserResult = {
  data: { user: { email?: string | null } | null }
  error: { name?: string; status?: number; message: string } | null
}

/**
 * AUTH_ALLOWED_EMAILS (쉼표 구분) → 소문자 이메일 집합. 비었으면 null.
 * null 은 "아무도 통과 못 함"이다. 코드 기본값을 두지 않는다 — env 누락이 전체 공개가 아니라 전체 잠금으로 나타나야 한다.
 */
export function parseAllowlist(raw: string | null | undefined): Set<string> | null {
  const emails = (raw ?? '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean)
  return emails.length > 0 ? new Set(emails) : null
}

/**
 * 로그인 없이 통과하는 경로. 여기 없는 경로는 전부 보호된다(새 화면·API 는 기본 잠김).
 * 근거는 scripts/auth-selftest.mjs 가 코드에서 다시 뽑아 대조한다.
 */
const PUBLIC_PREFIXES = [
  '/login', //            로그인 화면
  '/auth', //             OAuth 시작·콜백·로그아웃. 막으면 아무도 로그인 못 한다
  '/onboarding', //       익명 온보딩 퀴즈(localStorage session_id, AppNav 도 숨김)
  '/api/onboarding', //   그 퀴즈의 API·공유 이미지
  '/api/threads', //      Vercel Cron·수동 트리거 — 전부 requireCronAuth(Bearer CRON_SECRET)
  '/api/instagram/cron', // Vercel Cron — 승인 예약 발행(v71ey)·토큰 갱신. 둘 다 requireCronAuth
  '/api/insight', //      capture=requireCronAuth, kakao-webhook=카카오 서버가 부름(KAKAO_ALLOWED_USER_IDS)
  // 승인된 칼럼 공개 읽기 + 그 OG 이미지. **읽기 전용**이고 approved 행만 나온다.
  // 검수 화면 `/columns` 는 under() 가 `${p}/` 로 이어 붙여 비교하므로 여기에 걸리지 않는다
  // — 그 경계를 auth-selftest 음성 3건(`/columns`·`/columns/decide`·`/columns/readx`)이 지킨다.
  // 남헌 2026-09-23 명시 승인(기능 5 "사이트에 칼럼을 기재하는 장소").
  '/columns/read',
  // 공개 케이스 라이브러리(그리드 `/library` + 상세 `/library/<slug>`). **읽기 전용**, approved 만.
  // 검수 화면은 `/cases/*` 에 그대로 남는다 — 남헌 2026-09-23 확정("공개 그리드는 /library 신규
  // 라우트, /cases 는 검수 유지"). auth-selftest 양성 2·음성 2(`/libraryx`, `/cases/<slug>`)가 경계를 지킨다.
  '/library',
  // 컨설팅 결론서 공개 읽기 전용 출구(v71ci R11) — /r/<32자리 hex 토큰>. 콜드메일 수신자가 로그인 없이 본다. 토큰을 아는 사람만, 읽기 전용, 색인 금지.
  //   `/r` 접두사만 열린다(`/report`·`/rx` 는 닫힘 — under() 가 `${p}/` 로 비교). auth-selftest 가 경계를 지킨다.
  '/r',
  // 무료 초안 신청·비공개 열람·완성본 입력(v71co 개정 §2-2~4, 남헌 2026-11-17 지시) — /d/new(접수 POST) · /d/<32자리 hex 토큰>(열람)과 그 하위(generate·event·complete·numbers).
  //   토큰을 아는 사람만 본다(추측 불가·색인 금지). 접수에는 하루 상한·IP 상한·비용 상한이 걸려 있다. `/dashboard` 는 `${p}/` 비교라 걸리지 않는다(auth-selftest 음성이 지킨다).
  '/d',
]

/**
 * **정확일치로만** 공개하는 경로. ⚠️ `/` 를 위 접두사 목록에 넣지 마라. 그 목록의 뜻은
 * "이 아래는 전부 공개"이고, `/` 아래는 앱 전체다. 지금의 `under()` 는 `${p}/` 로 이어 붙여
 * 비교하므로 우연히 막고 있지만(`'/dashboard'.startsWith('//')` 가 false), 그 한 글자에
 * 기대는 건 방어가 아니다 — `startsWith(p)` 로 한 번만 단순화하면 전 경로가 열린다.
 *  - `/`                랜딩(로그인 전 첫 화면). 로그인돼 있으면 페이지가 /dashboard 로 보낸다.
 *  - `/privacy` `/unsubscribe` 개인정보 처리 안내·수신 거부(v71cq §2-9, 남헌 2026-11-17 지시) — 정확일치. 수신 거부 접수 POST 는 `/d/optout`(공개 `/d` 접두사 안).
 *  - `/opengraph-image` 그 랜딩의 OG 이미지(app/opengraph-image.tsx). 링크 미리보기 크롤러는
 *                       익명이라 막으면 이미지가 영영 안 뜬다. DB 를 읽지 않는 정적 문구 이미지다.
 *  - `/voc`        VOC 라이브 피드(2026-10-01 `/signals` 에서 개명 — 옛 경로는 next.config 301)(관련 판정 리뷰 발췌, 읽기 전용). 남헌 2026-09-25 위임 B항.
 *  - `/voc/community` 같은 행을 겪는 문제·원하는 것·안 쓰는 이유 3열로(읽기 전용). 같은 위임.
 *  - `/voc/card`   리뷰 1건 페인 카드. id 는 질의(?id=)라 경로 공개가 정확일치 하나로 끝난다. 같은 위임.
 *                       **접두사가 아니라 정확일치다** — `/voc/*` 아래 새 화면은 자동으로 열리지 않는다.
 *  - `/cases/report`   아이디어 매칭 리포트 체험판(읽기 전용). 남헌 2026-09-25 결정 2 (§10.2 예외 3 승인).
 *                       아이디어 원문은 2026-10-12 부터 URL 이 아니라 30분 쿠키로 온다(lib/cases/idea-handoff.ts).
 *                       정확일치라 검수 `/cases`·`/cases/search`·`/cases/<slug>` 는 계속 잠겨 있다.
 *  - `/ask`        질문 화면 껍데기(v71ex, 남헌 2026-12-10). 정확일치 — `/ask/onboarding`·`/ask/profile`·`/api/ask` 는 로그인 필수.
 *  - `/intro`      기존 랜딩을 옮긴 자리(같은 지시).
 */
const PUBLIC_EXACT = ['/', '/ask', '/intro', '/privacy', '/unsubscribe', '/opengraph-image', '/voc', '/voc/community', '/voc/card', '/cases/report']


/**
 * 컨설팅 MVP(v71ci R0, 남헌 2026-11-11) — **외부 사용자용 영역**. 내부 허용 목록과 별개의 경계다.
 *  - 열림(로그인 없이): `/consult` 랜딩, `/consult/login`, `/consult/auth/*`(이메일 OTP 시작).
 *  - 로그인한 누구나(허용 목록 불필요): `/consult/*` 나머지, `/api/consult/*`. 세션 이메일이 있으면 통과, 데이터는 서버가 owner_email 로 거른다.
 *  - **허용 목록 필요**: `/consult/admin`(입금 확인·구독 활성화) — 아래 두 함수에 안 걸리므로 기존 판정으로 떨어진다.
 *  경계 근거는 scripts/auth-selftest.mjs 의 consult 케이스가 지킨다.
 */
const CONSULT_OPEN = ['/consult', '/consult/login', '/consult/denied']
const CONSULT_OPEN_PREFIX = ['/consult/auth']
const CONSULT_ADMIN = '/consult/admin'

export function isConsultOpen(pathname: string): boolean {
  return CONSULT_OPEN.includes(pathname) || CONSULT_OPEN_PREFIX.some((p) => pathname === p || pathname.startsWith(`${p}/`))
}

/** 로그인만 하면 되는 컨설팅 경로(열린 경로·관리자 경로 제외). */
export function isConsultUserPath(pathname: string): boolean {
  const under = (p: string) => pathname === p || pathname.startsWith(`${p}/`)
  if (under(CONSULT_ADMIN) || isConsultOpen(pathname)) return false
  // /ask 계열(v71ex)도 "로그인만" — 허용 목록·설문·상한은 화면과 API 가 getAskGate 로 판정한다.
  return under('/consult') || under('/api/consult') || under('/api/ask') || pathname === '/ask/onboarding' || pathname === '/ask/profile'
}

/**
 * 컨설팅 로그인 일시 우회(2026-11-13 남헌 승인, Notion "운영 로그인 일시 해제" 지시서 §1) —
 * 운영 로그인 벽 안쪽 화면을 CC 가 로그인 없이 점검하기 위한 한시적 스위치. **환경변수 두 개가
 * 전부 올바르게 설정돼 있지 않으면 절대 활성화되지 않는다(fail-closed)** — 호출부가 값을 안 넘기면
 * (`bypass` 인자 생략) 당연히 꺼져 있다.
 *  - CONSULT_AUTH_DISABLED === '1' 이어야 한다(다른 값·미설정은 전부 꺼짐).
 *  - CONSULT_AUTH_DISABLED_UNTIL 은 파싱되는 미래 시각이어야 하고, 지금부터 그 시각까지가
 *    CONSULT_AUTH_BYPASS_MAX_MINUTES(180분, 2026-11-13 지시서 §1-1 개정 — 최초 90분에서 상향) 을
 *    넘으면 꺼진다 — 만료 시각이 길게 잡혀도 180분을 못 넘는다.
 *  - 만료 시각이 지나면 복구를 깜어도 자동으로 다시 로그인이 필요해진다(지시서 §1-5).
 * /consult/admin 은 이 우회가 닿지 않는다 — isConsultUserPath 가 그 경로를 원천적으로 제외해
 * resolveConsultUser 자체가 호출되지 않는다(proxy.ts, lib/consult/session.ts 공통).
 */
export const CONSULT_BYPASS_TEST_EMAIL = 'test_consult_bypass@solutionarch.internal'
export const CONSULT_AUTH_BYPASS_MAX_MINUTES = 180

export function consultAuthBypassActive(
  disabledRaw: string | null | undefined,
  untilRaw: string | null | undefined,
  now = new Date(),
): boolean {
  if (disabledRaw !== '1') return false
  if (!untilRaw) return false
  const until = new Date(untilRaw)
  if (Number.isNaN(until.getTime())) return false
  const minutesLeft = (until.getTime() - now.getTime()) / 60000
  return minutesLeft > 0 && minutesLeft <= CONSULT_AUTH_BYPASS_MAX_MINUTES
}

/** 컨설팅 사용자 판정 — 허용 목록 없이 "세션 이메일이 있나"만 본다. 3상태를 접지 않는다. */
export async function resolveConsultUser(
  getUser: (() => Promise<UserResult>) | null,
  bypass?: { disabledRaw: string | null | undefined; untilRaw: string | null | undefined },
): Promise<{ kind: 'ok'; email: string } | { kind: 'anonymous' } | { kind: 'unavailable'; detail: string }> {
  if (bypass && consultAuthBypassActive(bypass.disabledRaw, bypass.untilRaw)) return { kind: 'ok', email: CONSULT_BYPASS_TEST_EMAIL }
  if (!getUser) return { kind: 'unavailable', detail: 'NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY 미설정' }
  let res: UserResult
  try { res = await getUser() } catch (e) { return { kind: 'unavailable', detail: e instanceof Error ? e.message : String(e) } }
  if (res.error) {
    const s = res.error.status
    const outage = res.error.name === 'AuthRetryableFetchError' || !s || s === 429 || s >= 500
    return outage ? { kind: 'unavailable', detail: `${res.error.name ?? 'AuthError'}(${s ?? '-'}): ${res.error.message}` } : { kind: 'anonymous' }
  }
  const email = res.data.user?.email?.trim().toLowerCase() ?? ''
  return email ? { kind: 'ok', email } : { kind: 'anonymous' }
}

/** 위 공개 접두사 안이지만 사람만 부르는 경로. */
/**
 * 공개 정적 이미지 — `public/case-art/<slug>.jpg` 하나뿐. 로고를 구할 수 없는 폐업 케이스의 카드 썸네일
 * (Pexels 스톡, 남헌 2026-09-25 승인). 공개 `/library` 가 `<img>` 로 부르는데 proxy 가 `/login` 으로 보내면
 * 비로그인 화면에 깨진 이미지가 뜬다(2026-09-25 프로덕션 실측 307).
 * ⚠️ **이미지 파일 하나의 꼴로만** 연다 — 디렉터리·credits.json·다른 확장자·다른 접두사는 그대로 보호.
 *    `public/` 전체를 여는 게 아니다. 새 정적 자산을 공개하려면 여기 정규식을 넓히고 auth-selftest 에 양성·음성을 추가한다.
 */
const PUBLIC_STATIC_IMAGE = /^\/case-art\/[a-z0-9-]+\.(jpe?g|png|webp)$/

const PROTECTED_EXCEPTIONS = [
  // Meta OAuth 콜백. 크론 인증이 없고 state 검사도 없이 api_tokens 에 토큰을 쓴다 — 공개로 두면
  // 남의 Threads 계정 인가 코드로 우리 토큰을 덮어쓸 수 있다. 부르는 건 사람 브라우저뿐이다.
  '/api/threads/callback',
]

export function isPublicPath(pathname: string): boolean {
  const under = (p: string) => pathname === p || pathname.startsWith(`${p}/`)
  if (PROTECTED_EXCEPTIONS.some(under)) return false
  if (PUBLIC_STATIC_IMAGE.test(pathname)) return true
  if (PUBLIC_EXACT.includes(pathname)) return true
  return PUBLIC_PREFIXES.some(under)
}

/**
 * 세션 + 허용 목록 판정. 3상태를 접지 않는다(CLAUDE.md §7.1):
 * "로그인 안 됨"(anonymous)과 "확인 못 함"(unavailable)은 다른 결과이고, 둘 다 통과시키지 않는다.
 * 허용 목록이 비면 Supabase 에 묻지도 않고 잠근다.
 */
export async function resolveAuth(
  allowRaw: string | null | undefined,
  getUser: (() => Promise<UserResult>) | null,
): Promise<AuthVerdict> {
  const allow = parseAllowlist(allowRaw)
  if (!allow) return { kind: 'allowlist_unset' }
  if (!getUser) return { kind: 'unavailable', detail: 'NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY 미설정' }

  let res: UserResult
  try {
    res = await getUser()
  } catch (e) {
    return { kind: 'unavailable', detail: e instanceof Error ? e.message : String(e) }
  }

  if (res.error) {
    const s = res.error.status
    // 세션 없음(AuthSessionMissingError 400)·만료/무효 토큰(4xx) = 로그인 안 됨.
    // 네트워크 실패(AuthRetryableFetchError, status 0)·5xx·429·상태 없는 오류 = 확인 불가.
    const outage = res.error.name === 'AuthRetryableFetchError' || !s || s === 429 || s >= 500
    return outage
      ? { kind: 'unavailable', detail: `${res.error.name ?? 'AuthError'}(${s ?? '-'}): ${res.error.message}` }
      : { kind: 'anonymous' }
  }

  const user = res.data.user
  if (!user) return { kind: 'anonymous' }
  const email = user.email?.trim().toLowerCase() ?? ''
  return email && allow.has(email) ? { kind: 'allowed', email } : { kind: 'forbidden', email: email || '(이메일 없음)' }
}

/** 사용자에게 보일 거절 사유(한국어). */
export function verdictMessage(v: AuthVerdict): string {
  switch (v.kind) {
    case 'allowed': return ''
    case 'anonymous': return '로그인이 필요합니다.'
    case 'forbidden': return `허용 목록에 없는 계정입니다 (${v.email}).`
    case 'allowlist_unset': return '허용 목록(AUTH_ALLOWED_EMAILS)이 설정되지 않아 아무도 들어올 수 없습니다.'
    case 'unavailable': return `인증 확인 불가 — 로그인 상태를 확인하지 못했습니다 (${v.detail}).`
  }
}

/** API·비GET 요청 거절 시 HTTP 상태. 설정 누락·장애는 401 이 아니다 — 자격을 뒤지게 만든다. */
export function denyStatus(v: AuthVerdict): number {
  return v.kind === 'anonymous' ? 401 : v.kind === 'forbidden' ? 403 : v.kind === 'allowed' ? 200 : 503
}

/** 서버 액션 가드의 판정부. 허용된 경우만 통과, 나머지는 쓰지 않고 사유를 돌려준다. */
export function guardFromVerdict(v: AuthVerdict): GuardResult {
  return v.kind === 'allowed' ? { ok: true, email: v.email } : { ok: false, message: `${verdictMessage(v)} 저장하지 않았습니다.` }
}

/** 로그인 후 돌아갈 경로. 같은 사이트 상대경로만 — 외부 URL·프로토콜 상대(//) 는 버린다. */
export function safeNext(raw: string | null | undefined): string {
  return raw && raw.startsWith('/') && !raw.startsWith('//') && !raw.startsWith('/\\') ? raw : '/dashboard'
}
