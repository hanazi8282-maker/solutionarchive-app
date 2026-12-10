// 로그인 코드 발송·확인 횟수 제한. import 없음.
// ponytail: 서버 인스턴스 안에서만 센다(Supabase 자체 한도가 바깥 천장). open 가입으로 바꾸기 전에 DB·KV 로 옮긴다.
const hits = new Map<string, number[]>()

/** window 안에 max 번까지. 넘으면 false(기록하지 않는다). */
export function allow(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs)
  if (recent.length >= max) { hits.set(key, recent); return false }
  recent.push(now)
  hits.set(key, recent)
  if (hits.size > 5000) hits.clear()
  return true
}

const tries = new Map<string, { n: number; until: number }>()
export const MAX_TRIES = 5
export const LOCK_MS = 15 * 60_000

/** 코드 확인 시도 한 번. 연속 MAX_TRIES 번 실패하면 LOCK_MS 동안 false. 성공하면 clearTries 를 부른다.
 *  확인 전에 세므로 동시에 여러 번 보내도 넘지 못한다. */
export function attempt(key: string, now = Date.now()): boolean {
  const t = tries.get(key)
  if (t && t.until > now) return false
  const n = (t && !t.until ? t.n : 0) + 1
  tries.set(key, { n, until: n >= MAX_TRIES ? now + LOCK_MS : 0 })
  if (tries.size > 5000) tries.clear()
  return true
}
export const clearTries = (key: string) => void tries.delete(key)
