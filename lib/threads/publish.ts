// Threads 텍스트 게시 한 벌 — 컨테이너 생성 → 처리 대기 → 발행 → 퍼머링크 조회.
//
// ⛔ 이 모듈의 게시 함수를 부르는 곳은 둘뿐이다:
//    ① app/dashboard/actions.ts publishNow (로그인한 사람이 버튼을 누른 서버 액션)
//    ② scripts/instagram-publish.mjs 의 Threads 미러(남헌 2026-12-11 v71ex) — 남헌이 승인해 인스타에 올라간 세트를 같은 내용으로 올린다.
//    그 밖의 크론·스크립트·서브에이전트에서 import 하지 않는다 — CLAUDE.md §10 "무인 자동 발행 금지".
//
// Meta 문서(developers.facebook.com/docs/threads/posts): POST /{user}/threads(media_type=TEXT) → creation_id,
// 서버 처리 뒤 POST /{user}/threads_publish(creation_id). 텍스트 상한 500자, 24시간 250건.
// fetch·sleep 을 주입받아 selftest 가 네트워크 없이 시나리오를 돈다.

const API = 'https://graph.threads.net/v1.0'
export const THREADS_TEXT_MAX = 500

export type ThreadsCreds = { accessToken: string; userId: string }
export type PublishResult =
  | { ok: true; id: string; permalink: string | null; timestamp: string | null; creationId: string }
  | { ok: false; stage: 'validate' | 'container' | 'status' | 'publish' | 'fetch'; reason: string; creationId?: string }

type FetchLike = (url: string, init?: { method?: string; body?: URLSearchParams }) => Promise<{ ok: boolean; status: number; json: () => Promise<unknown> }>

const asObj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {})
const errText = (j: Record<string, unknown>) => {
  const e = asObj(j.error)
  return String(e.message ?? j.error_message ?? JSON.stringify(j)).slice(0, 300)
}

export async function publishTextPost(
  creds: ThreadsCreds,
  text: string,
  { fetchImpl = fetch as unknown as FetchLike, sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)), pollMs = 3000, maxPolls = 10 } = {},
): Promise<PublishResult> {
  const body = (text ?? '').replace(/\r/g, '').trim()
  if (!body) return { ok: false, stage: 'validate', reason: '본문이 비어 있다' }
  if ([...body].length > THREADS_TEXT_MAX) return { ok: false, stage: 'validate', reason: `본문 ${[...body].length}자 — Threads 상한 ${THREADS_TEXT_MAX}자 초과` }

  // 1) 컨테이너
  const c = await fetchImpl(`${API}/${creds.userId}/threads`, {
    method: 'POST',
    body: new URLSearchParams({ media_type: 'TEXT', text: body, access_token: creds.accessToken }),
  })
  const cj = asObj(await c.json().catch(() => ({})))
  if (!c.ok || typeof cj.id !== 'string') return { ok: false, stage: 'container', reason: `컨테이너 생성 실패 HTTP ${c.status}: ${errText(cj)}` }
  const creationId = cj.id

  // 2) 처리 대기 — FINISHED 가 될 때까지. 텍스트는 보통 즉시 끝나지만 문서가 대기를 권한다.
  for (let i = 0; i < maxPolls; i++) {
    const s = await fetchImpl(`${API}/${creationId}?fields=status,error_message&access_token=${encodeURIComponent(creds.accessToken)}`)
    const sj = asObj(await s.json().catch(() => ({})))
    const status = String(sj.status ?? '')
    if (status === 'FINISHED') break
    if (status === 'ERROR' || status === 'EXPIRED') return { ok: false, stage: 'status', reason: `컨테이너 ${status}: ${errText(sj)}`, creationId }
    if (i === maxPolls - 1) return { ok: false, stage: 'status', reason: `컨테이너가 ${maxPolls}회 확인 뒤에도 FINISHED 가 아니다(${status || '상태 없음'}) — 발행하지 않았다`, creationId }
    await sleep(pollMs)
  }

  // 3) 발행
  const p = await fetchImpl(`${API}/${creds.userId}/threads_publish`, {
    method: 'POST',
    body: new URLSearchParams({ creation_id: creationId, access_token: creds.accessToken }),
  })
  const pj = asObj(await p.json().catch(() => ({})))
  if (!p.ok || typeof pj.id !== 'string') return { ok: false, stage: 'publish', reason: `발행 실패 HTTP ${p.status}: ${errText(pj)}`, creationId }
  const id = pj.id

  // 4) 퍼머링크·시각 — 실패해도 발행은 됐다. 매처 필드 세트(external_id·published_at·permalink)를 채우려는 것뿐이라 null 로 둔다.
  const f = await fetchImpl(`${API}/${id}?fields=permalink,timestamp&access_token=${encodeURIComponent(creds.accessToken)}`)
  const fj = asObj(await f.json().catch(() => ({})))
  return {
    ok: true,
    id,
    creationId,
    permalink: typeof fj.permalink === 'string' ? fj.permalink : null,
    timestamp: typeof fj.timestamp === 'string' ? fj.timestamp : null,
  }
}

// ── 이미지 캐러셀(인스타 미러) ─────────────────────────────────────────────
// Meta 문서 posts.md "Carousel posts": 항목 컨테이너(media_type=IMAGE, is_carousel_item) → 캐러셀 컨테이너(children) → threads_publish.
// 2~20장. 캐러셀은 24시간 한도(250)에서 1건으로 센다. 본문 500자, 이모지는 UTF-8 바이트 수로 센다.

export const THREADS_CAROUSEL_MAX = 20

/** Threads 글자 수 — 이모지(국기·키캡 포함)는 UTF-8 바이트, 나머지는 코드포인트. */
export function threadsLength(text: string): number {
  let n = 0
  for (const { segment } of new Intl.Segmenter('ko', { granularity: 'grapheme' }).segment(text)) {
    n += /\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20E3/u.test(segment) ? new TextEncoder().encode(segment).length : [...segment].length
  }
  return n
}

/**
 * 인스타 캡션 → Threads 본문: 해시태그만 있는 줄을 빼고, 상한을 넘으면 마지막 문단부터 통째로 뺀다.
 * 문단이 하나만 남으면 끝 문장부터 뺀다. 문장 중간은 자르지 않는다 — 한 문장이 상한을 넘으면 빈 문자열(게시 안 함).
 */
export function toThreadsText(caption: string, max = THREADS_TEXT_MAX): string {
  const body = String(caption ?? '').replace(/\r/g, '').split('\n').filter((l) => !/^\s*(#[^\s#]+\s*)+$/.test(l)).join('\n')
  const paras = body.replace(/\n{3,}/g, '\n\n').trim().split('\n\n')
  while (paras.length > 1 && threadsLength(paras.join('\n\n')) > max) paras.pop()
  let text = paras.join('\n\n').trim()
  while (text && threadsLength(text) > max) {
    const units = text.match(/[^.!?。\n]*(?:[.!?。]+(?=\s|$)|\n|$)|[^.!?。\n]*[.!?。]+/g)?.filter(Boolean) ?? []
    units.pop()
    text = units.join('').trim()
  }
  return text
}

type Opts = { fetchImpl?: FetchLike; sleep?: (ms: number) => Promise<void>; pollMs?: number; maxPolls?: number }
export type CarouselResult =
  | { ok: true; id: string; permalink: string | null; timestamp: string | null; creationId: string }
  | { ok: false; stage: 'validate' | 'container' | 'status' | 'publish'; reason: string; mayHavePublished?: boolean }

/** 재시도 없음. 발행 응답이 없거나 5xx 면 mayHavePublished 로 알려 사람이 확인한다. */
export async function publishCarouselPost(
  creds: ThreadsCreds,
  { imageUrls, text, topicTag }: { imageUrls: string[]; text: string; topicTag?: string },
  { fetchImpl = fetch as unknown as FetchLike, sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms)), pollMs = 5000, maxPolls = 24 }: Opts = {},
): Promise<CarouselResult> {
  const body = (text ?? '').trim()
  if (!body) return { ok: false, stage: 'validate', reason: '본문이 비어 있다' }
  if (threadsLength(body) > THREADS_TEXT_MAX) return { ok: false, stage: 'validate', reason: `본문 ${threadsLength(body)}자 — 상한 ${THREADS_TEXT_MAX}자 초과` }
  if (imageUrls.length < 2 || imageUrls.length > THREADS_CAROUSEL_MAX) return { ok: false, stage: 'validate', reason: `이미지 ${imageUrls.length}장 — 2~${THREADS_CAROUSEL_MAX}장만` }

  const post = async (path: string, params: Record<string, string>) => {
    try {
      const r = await fetchImpl(`${API}/${creds.userId}/${path}`, { method: 'POST', body: new URLSearchParams({ ...params, access_token: creds.accessToken }) })
      const j = asObj(await r.json().catch(() => ({})))
      return { status: r.status, id: r.ok && typeof j.id === 'string' ? j.id : null, error: `HTTP ${r.status}: ${errText(j)}` }
    } catch (e) {
      return { status: 0, id: null, error: `네트워크 오류: ${(e as Error).message}` }
    }
  }
  const get = async (path: string) => {
    try {
      const r = await fetchImpl(`${API}/${path}&access_token=${encodeURIComponent(creds.accessToken)}`)
      return asObj(await r.json().catch(() => ({})))
    } catch (e) {
      return { error: { message: (e as Error).message } } as Record<string, unknown>
    }
  }
  const waitFinished = async (id: string): Promise<string | null> => {
    let last = ''
    for (let i = 0; i < maxPolls; i++) {
      const j = await get(`${id}?fields=status,error_message`)
      last = String(j.status ?? '')
      if (last === 'FINISHED') return null
      if (last === 'ERROR' || last === 'EXPIRED') return `컨테이너 ${last}: ${errText(j)}`
      if (i < maxPolls - 1) await sleep(pollMs)
    }
    return `컨테이너가 ${maxPolls}회 확인 뒤에도 FINISHED 가 아니다(${last || '상태 없음'})`
  }

  const children: string[] = []
  for (const [i, url] of imageUrls.entries()) {
    const c = await post('threads', { media_type: 'IMAGE', image_url: url, is_carousel_item: 'true' })
    if (!c.id) return { ok: false, stage: 'container', reason: `이미지 ${i + 1} 컨테이너 실패 ${c.error}` }
    children.push(c.id)
  }
  for (const id of children) {
    const bad = await waitFinished(id)
    if (bad) return { ok: false, stage: 'status', reason: bad }
  }
  const car = await post('threads', { media_type: 'CAROUSEL', children: children.join(','), text: body, ...(topicTag ? { topic_tag: topicTag } : {}) })
  if (!car.id) return { ok: false, stage: 'container', reason: `캐러셀 컨테이너 실패 ${car.error}` }
  const bad = await waitFinished(car.id)
  if (bad) return { ok: false, stage: 'status', reason: bad }

  const p = await post('threads_publish', { creation_id: car.id })
  if (!p.id) return { ok: false, stage: 'publish', reason: `발행 실패 ${p.error}`, mayHavePublished: p.status === 0 || p.status >= 500 }
  const f = await get(`${p.id}?fields=permalink,timestamp`)
  return { ok: true, id: p.id, creationId: car.id, permalink: typeof f.permalink === 'string' ? f.permalink : null, timestamp: typeof f.timestamp === 'string' ? f.timestamp : null }
}

/** 24시간 반응. 못 읽은 지표는 null 이다 — 0 으로 접지 않는다(§7.1). */
export async function fetchPostInsights(creds: ThreadsCreds, mediaId: string, { fetchImpl = fetch as unknown as FetchLike }: Opts = {}) {
  const names = ['views', 'likes', 'replies', 'reposts', 'quotes', 'shares']
  const r = await fetchImpl(`${API}/${mediaId}/insights?metric=${names.join(',')}&access_token=${encodeURIComponent(creds.accessToken)}`)
  const j = asObj(await r.json().catch(() => ({})))
  const rows = r.ok && Array.isArray(j.data) ? j.data.map(asObj) : []
  const metrics: Record<string, number | null> = {}
  for (const n of names) {
    const row = asObj(rows.find((x) => x.name === n))
    const v = asObj(Array.isArray(row.values) ? row.values[0] : null).value ?? asObj(row.total_value).value
    metrics[n] = typeof v === 'number' ? v : null
  }
  return { metrics, error: r.ok ? null : `HTTP ${r.status}: ${errText(j)}` }
}
