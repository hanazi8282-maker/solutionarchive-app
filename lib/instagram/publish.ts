// Instagram 캐러셀 게시 한 벌 — 자식 컨테이너 → 처리 대기 → 캐러셀 컨테이너 → 처리 대기 → media_publish → 퍼머링크.
//
// ⛔ 이 모듈을 부르는 곳은 scripts/instagram-publish.mjs(승인된 예약 발행기, CLAUDE.md §10.1 "승인된 예약 발행")와
//    scripts/instagram-insights.mjs(읽기 전용 성과 수집) 둘뿐이다. 토큰은 이 모듈이 읽지 않는다 — 호출자가 넘긴다.
//
// 로그인 방식: "Instagram API with Instagram Login"(host graph.instagram.com, Instagram User access token,
//   권한 instagram_business_basic + instagram_business_content_publish). 이유: Facebook 페이지 연결이 필요 없고
//   계정 하나·토큰 하나로 끝난다. Facebook Login 경로는 페이지·비즈니스 관리자 연결이 추가로 필요하다.
//   성과 수집(insights)은 instagram_business_manage_insights 권한이 하나 더 필요하다(Media Insights 문서 2026-09-11).
//
// Meta 문서(Content Publishing, 2026-10-20 갱신):
//   POST /<IG_ID>/media {image_url, is_carousel_item=true} (자식마다) → GET /<container>?fields=status_code 로
//   FINISHED 대기(문서: 1분에 1번, 최대 5분) → POST /<IG_ID>/media {media_type=CAROUSEL, children, caption,
//   is_ai_generated(캐러셀 컨테이너에만)} → 대기 → POST /<IG_ID>/media_publish {creation_id}.
//   status_code: EXPIRED · ERROR · FINISHED · IN_PROGRESS · PUBLISHED. 이미지는 시도 시점에 공개 URL 이어야 하고 JPEG 만.
//   캐러셀 자식 상한은 문서 본문 20, 도식 10 — 여기서는 보수적으로 10.
//   게시 한도는 문서 안에서 100/24h 와 50/24h 가 엇갈려 실행 시 content_publishing_limit 를 읽는다.
//
// 재시도 규칙: 발행(media_publish)이 모호하게 실패(네트워크·5xx)했을 때만, 먼저 "이미 게시됐는지"를 확인한다
//   (컨테이너 status_code=PUBLISHED / 최근 게시물 캡션 일치). 확실히 안 됐을 때(FINISHED)만 한 번 더 누른다.
//   확인이 안 되면 누르지 않는다(mayHavePublished). 4xx 는 재시도하지 않는다.
// fetch·sleep 을 주입받아 셀프테스트가 네트워크 없이 시나리오를 돈다(lib/threads/publish.ts 와 같은 모양).

export const IG_API = 'https://graph.instagram.com/v27.0'
export const IG_CAROUSEL_MIN = 2
export const IG_CAROUSEL_MAX = 10
export const IG_CAPTION_MAX = 2200

export type IgCreds = { accessToken: string; userId: string }
export type IgStage = 'validate' | 'child' | 'status' | 'carousel' | 'publish'
export type IgFailure = {
  ok: false
  stage: IgStage
  reason: string
  httpStatus?: number
  code?: number
  creationId?: string
  childIds?: string[]
  mayHavePublished?: boolean
}
export type IgPublishResult =
  | { ok: true; id: string | null; permalink: string | null; timestamp: string | null; creationId: string; childIds: string[]; retried: boolean }
  | IgFailure

type Res = { ok: boolean; status: number; json: () => Promise<unknown> }
export type FetchLike = (url: string, init?: { method?: string; body?: URLSearchParams }) => Promise<Res>
type Opts = { fetchImpl?: FetchLike; sleep?: (ms: number) => Promise<void>; pollMs?: number; maxPolls?: number }

const asObj = (v: unknown): Record<string, unknown> => (v && typeof v === 'object' ? (v as Record<string, unknown>) : {})
const errOf = (j: Record<string, unknown>) => {
  const e = asObj(j.error)
  return { message: String(e.message ?? JSON.stringify(j)).slice(0, 300), code: typeof e.code === 'number' ? e.code : undefined }
}
const defaults = (o: Opts) => ({
  fetchImpl: o.fetchImpl ?? (fetch as unknown as FetchLike),
  sleep: o.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms))),
  pollMs: o.pollMs ?? 60_000,
  maxPolls: o.maxPolls ?? 5,
})

/** 네트워크 예외를 status 0 응답으로 접는다 — 호출부가 "모호한 실패"로 다룬다. */
async function call(f: FetchLike, url: string, init?: { method?: string; body?: URLSearchParams }) {
  try {
    const r = await f(url, init)
    return { status: r.status, ok: r.ok, json: asObj(await r.json().catch(() => ({}))) }
  } catch (e) {
    return { status: 0, ok: false, json: { error: { message: `network: ${(e as Error).message}` } } as Record<string, unknown> }
  }
}

// 요청 모양 한 벌 — 실제 호출과 dry-run 출력이 같은 함수를 쓴다.
export const childParams = (imageUrl: string) => ({ image_url: imageUrl, is_carousel_item: 'true' })
export const carouselParams = (childIds: string[], caption: string, isAiGenerated?: boolean) => ({
  media_type: 'CAROUSEL',
  children: childIds.join(','),
  caption,
  ...(isAiGenerated === true ? { is_ai_generated: 'true' } : {}),
})
export const publishParams = (creationId: string) => ({ creation_id: creationId })

export function validateCarousel(input: { imageUrls: string[]; caption: string }): string | null {
  const n = input.imageUrls?.length ?? 0
  if (n < IG_CAROUSEL_MIN) return `이미지 ${n}장 — 캐러셀은 ${IG_CAROUSEL_MIN}장 이상(단일 이미지 경로는 없다)`
  if (n > IG_CAROUSEL_MAX) return `이미지 ${n}장 — 상한 ${IG_CAROUSEL_MAX}장 초과`
  if (input.imageUrls.some((u) => !/^https:\/\//.test(u))) return '이미지 URL 은 https 공개 URL 이어야 한다'
  const cap = String(input.caption ?? '')
  if ([...cap].length > IG_CAPTION_MAX) return `캡션 ${[...cap].length}자 — 상한 ${IG_CAPTION_MAX}자 초과`
  return null
}

/** 컨테이너가 FINISHED 가 될 때까지 기다린다. null = 성공, 아니면 실패 사유. */
async function waitFinished(id: string, creds: IgCreds, o: ReturnType<typeof defaults>): Promise<string | null> {
  for (let i = 0; i < o.maxPolls; i++) {
    const s = await call(o.fetchImpl, `${IG_API}/${id}?fields=status_code,status&access_token=${encodeURIComponent(creds.accessToken)}`)
    const code = String(s.json.status_code ?? '')
    if (code === 'FINISHED') return null
    if (code === 'ERROR' || code === 'EXPIRED') return `컨테이너 ${id} ${code}: ${String(s.json.status ?? '')}`.slice(0, 300)
    if (i === o.maxPolls - 1) return `컨테이너 ${id} 가 ${o.maxPolls}회 확인 뒤에도 FINISHED 가 아니다(${code || `HTTP ${s.status}`}) — 발행하지 않았다`
    await o.sleep(o.pollMs)
  }
  return '대기 횟수 0'
}

/** 발행 여부 확인: published(id 있을 수도) / not_published / unknown. 추측하지 않는다(§7.1). */
async function checkPublished(creds: IgCreds, creationId: string, caption: string, startedAt: number, o: ReturnType<typeof defaults>) {
  const tok = encodeURIComponent(creds.accessToken)
  const s = await call(o.fetchImpl, `${IG_API}/${creationId}?fields=status_code&access_token=${tok}`)
  const code = s.ok ? String(s.json.status_code ?? '') : ''
  if (code === 'FINISHED') return { state: 'not_published' as const }
  const m = await call(o.fetchImpl, `${IG_API}/${creds.userId}/media?fields=id,caption,timestamp,permalink&limit=5&access_token=${tok}`)
  const rows = m.ok && Array.isArray(m.json.data) ? (m.json.data as Record<string, unknown>[]) : null
  const hit = rows?.find((r) => String(r.caption ?? '').trim() === caption.trim() && Date.parse(String(r.timestamp ?? '')) >= startedAt - 120_000)
  if (hit && typeof hit.id === 'string') return { state: 'published' as const, id: hit.id }
  if (code === 'PUBLISHED') return { state: 'published' as const, id: null }
  return { state: 'unknown' as const }
}

export async function publishCarousel(
  creds: IgCreds,
  input: { imageUrls: string[]; caption: string; isAiGenerated?: boolean },
  opts: Opts = {},
): Promise<IgPublishResult> {
  const o = defaults(opts)
  const caption = String(input.caption ?? '').replace(/\r/g, '').trim()
  const bad = validateCarousel({ imageUrls: input.imageUrls, caption })
  if (bad) return { ok: false, stage: 'validate', reason: bad }
  const tok = creds.accessToken
  const post = (path: string, params: Record<string, string>) =>
    call(o.fetchImpl, `${IG_API}/${path}`, { method: 'POST', body: new URLSearchParams({ ...params, access_token: tok }) })

  // 1) 자식 컨테이너 — 전부 먼저 만든다(서명 URL 수명 안에 Meta 가 받아 가도록).
  const childIds: string[] = []
  for (const url of input.imageUrls) {
    const c = await post(`${creds.userId}/media`, childParams(url))
    if (!c.ok || typeof c.json.id !== 'string') {
      const e = errOf(c.json)
      return { ok: false, stage: 'child', reason: `자식 컨테이너 ${childIds.length + 1}번 실패 HTTP ${c.status}: ${e.message}`, httpStatus: c.status, code: e.code, childIds }
    }
    childIds.push(c.json.id)
  }
  // 2) 자식 처리 대기
  for (const id of childIds) {
    const why = await waitFinished(id, creds, o)
    if (why) return { ok: false, stage: 'status', reason: why, childIds }
  }
  // 3) 캐러셀 컨테이너 + 대기
  const k = await post(`${creds.userId}/media`, carouselParams(childIds, caption, input.isAiGenerated))
  if (!k.ok || typeof k.json.id !== 'string') {
    const e = errOf(k.json)
    return { ok: false, stage: 'carousel', reason: `캐러셀 컨테이너 실패 HTTP ${k.status}: ${e.message}`, httpStatus: k.status, code: e.code, childIds }
  }
  const creationId = k.json.id
  const kwhy = await waitFinished(creationId, creds, o)
  if (kwhy) return { ok: false, stage: 'status', reason: kwhy, creationId, childIds }

  // 4) 발행 — 모호한 실패만 "확인 뒤 1회" 재시도
  const startedAt = Date.now()
  let retried = false
  let p = await post(`${creds.userId}/media_publish`, publishParams(creationId))
  let mediaId: string | null = typeof p.json.id === 'string' ? p.json.id : null
  if (!(p.ok && mediaId)) {
    const e = errOf(p.json)
    const fail = (reason: string, extra: Partial<IgFailure> = {}): IgFailure => ({ ok: false, stage: 'publish', reason, httpStatus: p.status, code: e.code, creationId, childIds, ...extra })
    if (p.status !== 0 && p.status < 500) return fail(`발행 실패 HTTP ${p.status}: ${e.message} — 재시도 안 함`)
    const chk = await checkPublished(creds, creationId, caption, startedAt, o)
    if (chk.state === 'unknown') return fail(`발행 응답 모호(HTTP ${p.status}: ${e.message}) · 게시 여부 확인 불가 — 재시도 안 함, 사람이 계정에서 확인`, { mayHavePublished: true })
    if (chk.state === 'published') mediaId = chk.id
    else {
      retried = true
      p = await post(`${creds.userId}/media_publish`, publishParams(creationId))
      mediaId = typeof p.json.id === 'string' ? p.json.id : null
      if (!(p.ok && mediaId)) {
        const e2 = errOf(p.json)
        return fail(`확인(미게시) 뒤 1회 재시도도 실패 HTTP ${p.status}: ${e2.message} — 더 재시도 안 함`, { mayHavePublished: p.status === 0 || p.status >= 500, code: e2.code })
      }
    }
  }

  // 5) 퍼머링크·시각 — 실패해도 게시는 됐다. null 로 둔다.
  let permalink: string | null = null
  let timestamp: string | null = null
  if (mediaId) {
    const f = await call(o.fetchImpl, `${IG_API}/${mediaId}?fields=permalink,timestamp&access_token=${encodeURIComponent(tok)}`)
    permalink = typeof f.json.permalink === 'string' ? f.json.permalink : null
    timestamp = typeof f.json.timestamp === 'string' ? f.json.timestamp : null
  }
  return { ok: true, id: mediaId, permalink, timestamp, creationId, childIds, retried }
}

/** 24시간 게시 한도. 못 읽으면 ok:false — 호출자는 "한도 여유"로 접지 않는다(§7.1). */
export async function getPublishingLimit(creds: IgCreds, opts: Opts = {}) {
  const o = defaults(opts)
  const r = await call(o.fetchImpl, `${IG_API}/${creds.userId}/content_publishing_limit?fields=config,quota_usage&access_token=${encodeURIComponent(creds.accessToken)}`)
  const row = Array.isArray(r.json.data) ? asObj(r.json.data[0]) : {}
  const usage = row.quota_usage
  const total = asObj(row.config).quota_total
  if (!r.ok || typeof usage !== 'number' || typeof total !== 'number') {
    const e = errOf(r.json)
    return { ok: false as const, reason: `게시 한도 확인 불가 HTTP ${r.status}: ${e.message}`, httpStatus: r.status, code: e.code }
  }
  return { ok: true as const, quotaUsage: usage, quotaTotal: total }
}

// FEED(게시물) 에서 읽는 지표. 문서상 캐러셀 앨범의 개별 자식에는 insights 가 없다 — 캐러셀 미디어 id 로 읽는다.
export const IG_INSIGHT_METRICS = ['reach', 'saved', 'comments', 'profile_visits', 'total_interactions'] as const

/** 지표마다 따로 부른다(한 지표가 막히면 묶음 전체가 실패하므로). 못 읽은 지표는 null + errors 에 사유. */
export async function fetchInsights24h(creds: IgCreds, mediaId: string, opts: Opts = {}) {
  const o = defaults(opts)
  const tok = encodeURIComponent(creds.accessToken)
  const metrics: Record<string, number | null> = {}
  const errors: Record<string, string> = {}
  for (const m of IG_INSIGHT_METRICS) {
    const r = await call(o.fetchImpl, `${IG_API}/${mediaId}/insights?metric=${m}&access_token=${tok}`)
    const row = Array.isArray(r.json.data) ? asObj(r.json.data[0]) : {}
    const v = asObj(Array.isArray(row.values) ? row.values[0] : null).value ?? asObj(row.total_value).value
    if (r.ok && typeof v === 'number') metrics[m] = v
    else {
      metrics[m] = null
      errors[m] = r.ok ? '빈 응답(데이터 없음 — 0 아님)' : `HTTP ${r.status}: ${errOf(r.json).message}`
    }
  }
  const f = await call(o.fetchImpl, `${IG_API}/${mediaId}?fields=comments_count,like_count,permalink&access_token=${tok}`)
  for (const k of ['comments_count', 'like_count'] as const) {
    metrics[k] = typeof f.json[k] === 'number' ? (f.json[k] as number) : null
    if (metrics[k] === null) errors[k] = `HTTP ${f.status}: ${errOf(f.json).message}`
  }
  return { metrics, errors }
}

/** 장기 토큰 갱신(발급 24시간 뒤부터, 60일 유효). 새 토큰을 돌려줄 뿐 출력하지 않는다. */
export async function refreshToken(accessToken: string, opts: Opts = {}) {
  const o = defaults(opts)
  const r = await call(o.fetchImpl, `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(accessToken)}`)
  if (!r.ok || typeof r.json.access_token !== 'string') return { ok: false as const, reason: `갱신 실패 HTTP ${r.status}: ${errOf(r.json).message}` }
  const expiresIn = typeof r.json.expires_in === 'number' ? r.json.expires_in : 60 * 24 * 3600
  return { ok: true as const, accessToken: r.json.access_token, expiresAt: new Date(Date.now() + expiresIn * 1000).toISOString() }
}

/** 계정의 최근 게시 시각(ISO). 못 읽으면 ok:false — 간격·상한을 확인 못 한 채 게시하지 않는다. */
export async function getRecentMediaTimes(creds: IgCreds, opts: Opts = {}) {
  const o = defaults(opts)
  const r = await call(o.fetchImpl, `${IG_API}/${creds.userId}/media?fields=timestamp&limit=10&access_token=${encodeURIComponent(creds.accessToken)}`)
  if (!r.ok || !Array.isArray(r.json.data)) return { ok: false as const, reason: `HTTP ${r.status}: ${errOf(r.json).message}` }
  return { ok: true as const, times: r.json.data.map((m) => new Date(String(asObj(m).timestamp)).toISOString()) }
}
