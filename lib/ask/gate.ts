// /ask 이용 상태 판정(v71ex §4-8) — 순수 함수 한 곳. DB·env 읽기는 gate-server.ts. import 없음(셀프테스트가 node 로 부른다).

export const DEFAULT_USER_DAILY_CAP = 30
export const DEFAULT_GLOBAL_DAILY_CAP = 300

export type SignupMode = 'open' | 'allowlist'
/** 'open' 이라고 정확히 적었을 때만 연다. 미설정·오타는 허용 목록(로그인 메일이 Supabase 기본 서버라 §0-A-5). */
export const signupMode = (raw: string | undefined): SignupMode => ((raw ?? '').trim().toLowerCase() === 'open' ? 'open' : 'allowlist')

export function dailyCap(raw: string | undefined, fallback: number): number {
  const n = Number(raw)
  return raw?.trim() && Number.isInteger(n) && n >= 0 ? n : fallback
}

/** 이 이메일이 가입·이용 대상인가. 허용 목록 모드에서 목록이 비면 아무도 아니다. */
export const mayUse = (email: string, mode: SignupMode, allow: Set<string> | null) => mode === 'open' || !!allow?.has(email)

/** ASK_MASTER_EMAILS(쉼표 구분)와 정확히 일치. 비어 있으면 아무도 아니다. 별칭(점·플러스) 정규화는 하지 않는다. */
export const isMasterEmail = (email: string, raw: string | undefined) =>
  !!email && (raw ?? '').split(',').some((v) => v.trim().toLowerCase() === email)

/** 마스터(v71ey): 서버가 확인한 세션 사용자의 인증 완료 이메일이 ASK_MASTER_EMAILS 에 있을 때만.
 *  user 는 auth.getUser() 결과여야 한다 — 클라이언트가 보낸 값을 넘기지 않는다. */
export function isMaster(email: string, user: { email?: string | null; email_confirmed_at?: string | null } | null | undefined, raw: string | undefined): boolean {
  const e = email.trim().toLowerCase()
  return !!user?.email_confirmed_at && user.email?.trim().toLowerCase() === e && isMasterEmail(e, raw)
}

export type AskGate =
  | { state: 'anonymous' }
  | { state: 'master'; email: string }
  | { state: 'blocked'; email: string }
  | { state: 'needs_profile'; email: string }
  | { state: 'capped'; email: string; scope: 'user' | 'global' }
  | { state: 'ready'; email: string }

export function decideGate(i: {
  email: string | null
  mode: SignupMode
  allow: Set<string> | null
  hasProfile: boolean
  /** isMaster() 결과. 허용 목록·설문·하루 상한을 건너뛴다. */
  master?: boolean
  usage?: { user: number; global: number; userCap: number; globalCap: number }
}): AskGate {
  const email = i.email?.trim().toLowerCase()
  if (!email) return { state: 'anonymous' }
  if (i.master) return { state: 'master', email }
  if (!mayUse(email, i.mode, i.allow)) return { state: 'blocked', email }
  if (!i.hasProfile) return { state: 'needs_profile', email }
  if (i.usage && i.usage.user >= i.usage.userCap) return { state: 'capped', email, scope: 'user' }
  if (i.usage && i.usage.global >= i.usage.globalCap) return { state: 'capped', email, scope: 'global' }
  return { state: 'ready', email }
}
