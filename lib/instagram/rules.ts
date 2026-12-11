// 승인 예약 발행의 판정 규칙 한 벌 — PC 러너(scripts/instagram-publish.mjs)와 클라우드 러너(lib/instagram/cloud.ts)가 같이 쓴다.
// CLAUDE.md §10.1 "승인된 예약 발행". 순수 함수만 둔다(네트워크·파일 없음).
import { createHash } from 'node:crypto'
import { validateCarousel } from './publish.ts'

const H = 3600_000
export const SPACING_MS = 4 * H
export const WINDOW_MS = 30 * 60_000
export const HARD_DAILY_CAP = 3 // §10.1 조건 3: 첫 주 1건(기본값). 남헌이 env 로 올려도 3 을 넘지 않는다.

export type Image = { name: string; buf: Buffer; sha: string }
export type Post = { caption?: string; scheduled_at?: string; approved?: boolean; approved_at?: string | null; approved_hash?: string; is_ai_generated?: boolean }
export type PublishState = { last_published_at?: string | null; log?: { published_at: string }[] }

export const sha256 = (b: Buffer | string) => createHash('sha256').update(b).digest('hex')
/** 승인 해시 = sha256(caption 원문 + 각 이미지 파일 sha256 hex 를 이름순으로 이어 붙인 것). 구분자 없음. */
export const approvalHash = (caption: unknown, imageShas: string[]) => sha256(String(caption ?? '') + imageShas.join(''))
export const dailyCap = (env: Record<string, string | undefined>) => Math.max(1, Math.min(HARD_DAILY_CAP, Number(env.INSTAGRAM_DAILY_CAP) || 1))

/** JPEG 판정: FF D8 FF 로 시작 · MPO(APP2 'MPF\0') 아님. ponytail: MPF 표지는 앞 64KB 만 본다 — APP 세그먼트는 앞에 있다. */
export function jpegProblem(name: string, buf: Buffer): string | null {
  if (!/\.jpe?g$/i.test(name)) return `${name}: JPEG 아님(확장자) — PNG·HEIC·MPO·JPS 는 받지 않는다`
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return `${name}: JPEG 아님(매직 바이트 FF D8 FF 없음)`
  if (buf.subarray(0, 65536).includes(Buffer.from('MPF\0', 'latin1'))) return `${name}: MPO(멀티 픽처) JPEG — Instagram 이 받지 않는다`
  return null
}

/** 세트 하나의 판정: skip(큐에 남김) / expire·reject(failed 로) / publish. */
export function decide(set: { post: Post | null; postError?: string | null; images: Image[] }, state: PublishState, now: Date, env: Record<string, string | undefined>): { action: 'skip' | 'reject' | 'expire' | 'publish'; reason: string } {
  const p = set.post
  if (!p) return { action: 'skip', reason: String(set.postError) }
  if (p.approved !== true) return { action: 'skip', reason: '승인 안 됨(approved !== true)' }
  if (!p.approved_at || Number.isNaN(Date.parse(p.approved_at))) return { action: 'skip', reason: '승인 시각(approved_at) 없음' }
  const want = approvalHash(p.caption, set.images.map((i) => i.sha))
  if (p.approved_hash !== want) return { action: 'skip', reason: '승인 무효 — 승인 뒤 캡션·이미지가 바뀌었거나 approved_hash 없음. 다시 승인 필요' }
  if (!/(Z|[+-]\d\d:\d\d)$/.test(String(p.scheduled_at ?? '')) || Number.isNaN(Date.parse(String(p.scheduled_at)))) return { action: 'reject', reason: `scheduled_at 형식 오류(오프셋 있는 ISO 필요): ${p.scheduled_at}` }
  const due = Date.parse(String(p.scheduled_at))
  if (now.getTime() < due) return { action: 'skip', reason: `예약 전(${p.scheduled_at})` }
  if (now.getTime() > due + WINDOW_MS) return { action: 'expire', reason: `expired — 예약 ${p.scheduled_at} 에서 30분 넘게 지남, 게시하지 않음` }
  const bad = set.images.map((i) => jpegProblem(i.name, i.buf)).filter(Boolean)
  if (bad.length) return { action: 'reject', reason: bad.join(' / ') }
  const v = validateCarousel({ imageUrls: set.images.map(() => 'https://placeholder'), caption: String(p.caption ?? '') })
  if (v) return { action: 'reject', reason: v }
  const last = Date.parse(state.last_published_at ?? '')
  if (!Number.isNaN(last) && now.getTime() - last < SPACING_MS) return { action: 'skip', reason: `직전 게시(${state.last_published_at}) 뒤 4시간 미달` }
  const recent = (state.log ?? []).filter((l) => now.getTime() - Date.parse(l.published_at) < 24 * H).length
  if (recent >= dailyCap(env)) return { action: 'skip', reason: `최근 24시간 ${recent}건 — 일일 상한 ${dailyCap(env)}건` }
  return { action: 'publish', reason: 'ok' }
}
