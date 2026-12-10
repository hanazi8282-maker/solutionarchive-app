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
