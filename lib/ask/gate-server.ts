// 서버 전용 — 세션 이메일 + env + 프로필을 읽어 gate.ts 에 넘긴다. 읽기 실패는 던진다(조용히 열거나 닫지 않는다).
import { parseAllowlist } from '@/lib/auth/policy'
import { DEFAULT_GLOBAL_DAILY_CAP, DEFAULT_USER_DAILY_CAP, dailyCap, decideGate, mayUse, signupMode, type AskGate } from './gate'
import { getProfile, type Profile } from './profile'
import { questionsSince } from './store'

export async function getAskGate(email: string, opts: { usage?: boolean } = {}): Promise<AskGate & { profile?: Profile }> {
  const mode = signupMode(process.env.ASK_SIGNUP_MODE)
  const allow = parseAllowlist(process.env.AUTH_ALLOWED_EMAILS)
  const profile = mayUse(email.toLowerCase(), mode, allow) ? await getProfile(email) : null
  let usage
  if (opts.usage && profile) {
    const since = Date.now() - 24 * 3600_000 // ponytail: "하루" = 최근 24시간. 자정 초기화가 필요하면 KST 0시로 바꾼다.
    const [user, global] = await Promise.all([questionsSince(since, email), questionsSince(since)])
    usage = {
      user, global,
      userCap: dailyCap(process.env.ASK_USER_DAILY_CAP, DEFAULT_USER_DAILY_CAP),
      globalCap: dailyCap(process.env.ASK_GLOBAL_DAILY_CAP, DEFAULT_GLOBAL_DAILY_CAP),
    }
  }
  return { ...decideGate({ email, mode, allow, hasProfile: !!profile, usage }), profile: profile ?? undefined }
}
