// ig_queue + 비공개 버킷 어댑터, 클라우드 자격증명, 알림(Notion 일일 상태 로그 + 메일).
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import type { Env, QueueRow, Store } from './cloud.ts'
import { refreshToken, type IgCreds } from './publish.ts'
import type { ThreadsCreds } from '../threads/publish.ts'

export const BUCKET = 'ig-staging'

export function serviceClient(env: Env) {
  const url = env.NEXT_PUBLIC_SUPABASE_URL, key = env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 없음')
  return createClient(url, key, { auth: { persistSession: false } })
}

function must<T>(r: { data: T; error: { message: string } | null }, what: string): T {
  if (r.error) throw new Error(`${what}: ${r.error.message}`)
  return r.data
}

export function supabaseStore(db: SupabaseClient, bucket = BUCKET): Store {
  const b = () => db.storage.from(bucket)
  return {
    async active() {
      return must(await db.from('ig_queue').select('*').or('status.in.(queued,processing),and(status.eq.done,threads_status.is.null)'), 'ig_queue 조회') as QueueRow[]
    },
    async claim(id, where, patch) {
      let q = db.from('ig_queue').update(patch).eq('id', id)
      for (const [k, v] of Object.entries(where)) q = v === null ? q.is(k, null) : q.eq(k, v)
      return (must(await q.select('id'), 'ig_queue 잠금') ?? []).length > 0
    },
    async update(id, patch) { must(await db.from('ig_queue').update(patch).eq('id', id), 'ig_queue 갱신') },
    async download(path) {
      const blob = must(await b().download(path), `다운로드 ${path}`)
      return Buffer.from(await (blob as Blob).arrayBuffer())
    },
    async signedUrl(path, ttl) { return must(await b().createSignedUrl(path, ttl), '서명 URL')!.signedUrl },
    async remove(paths) { must(await b().remove(paths), '삭제') },
  }
}

/** 토큰 = api_tokens 의 instagram 행(갱신 크론이 씀) 우선, 없거나 만료면 env(남헌이 넣은 것). */
export async function loadIgCreds(db: SupabaseClient, env: Env): Promise<IgCreds | null> {
  const userId = env.INSTAGRAM_USER_ID
  const row = must(await db.from('api_tokens').select('access_token, expires_at').eq('provider', 'instagram').maybeSingle(), 'api_tokens 조회')
  const accessToken = row && Date.parse(row.expires_at) > Date.now() ? row.access_token : env.INSTAGRAM_ACCESS_TOKEN
  return accessToken && userId ? { accessToken, userId } : null
}

export async function refreshIgToken(db: SupabaseClient, env: Env) {
  const creds = await loadIgCreds(db, env)
  if (!creds) return { ok: false as const, reason: 'INSTAGRAM_ACCESS_TOKEN / INSTAGRAM_USER_ID 없음' }
  const r = await refreshToken(creds.accessToken)
  if (!r.ok) return { ok: false as const, reason: r.reason }
  must(await db.from('api_tokens').upsert({ provider: 'instagram', access_token: r.accessToken, expires_at: r.expiresAt, user_id: creds.userId, updated_at: new Date().toISOString() }, { onConflict: 'provider' }), 'api_tokens 저장')
  return { ok: true as const, expiresAt: r.expiresAt }
}

/** Threads 토큰은 기존 크론이 갱신한다. 여기서는 읽고 계정만 확인한다. */
export async function loadThreadsCreds(db: SupabaseClient, env: Env, fetchImpl: typeof fetch = fetch): Promise<ThreadsCreds> {
  const row = must(await db.from('api_tokens').select('access_token, expires_at, user_id').eq('provider', 'threads').maybeSingle(), 'Threads 토큰 확인 불가')
  if (!row?.access_token || !row.user_id || !(Date.parse(row.expires_at) > Date.now())) throw new Error('Threads 토큰 없음·만료 — 재인증 필요')
  const res = await fetchImpl(`https://graph.threads.net/v1.0/me?fields=username&access_token=${encodeURIComponent(row.access_token)}`)
  const me = await res.json().catch(() => ({}))
  const want = env.THREADS_MIRROR_USERNAME || 'solution_arch_'
  if (me.username !== want) throw new Error(`Threads 계정 불일치 또는 확인 불가(HTTP ${res.status}, @${me.username ?? '?'} ≠ @${want})`)
  return { accessToken: row.access_token, userId: row.user_id }
}

/** Notion 일일 상태 로그 행 + 메일. 설정 안 된 통로는 조용히 넘기지 않고 오류로 남긴다. */
export function notifier(env: Env, fetchImpl: typeof fetch = fetch) {
  return async ({ title, body, needsHuman }: { title: string; body: string; needsHuman: boolean }) => {
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Seoul' }).format(new Date())
    const failed: string[] = []
    const send = async (what: string, ready: boolean, run: () => Promise<Response>) => {
      if (!ready) { failed.push(`${what} 설정 없음`); return }
      try { const r = await run(); if (!r.ok) failed.push(`${what} HTTP ${r.status}`) } catch (e) { failed.push(`${what} ${(e as Error).message}`) }
    }
    const rt = (s: string) => ({ rich_text: [{ text: { content: s.slice(0, 1900) } }] })
    await send('Notion', !!env.NOTION_API_TOKEN, () => fetchImpl('https://api.notion.com/v1/pages', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.NOTION_API_TOKEN}`, 'Notion-Version': '2022-06-28', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        parent: { database_id: env.NOTION_DATABASE_ID || 'f57ae10b-4cc0-433b-9db6-20785216aebe' },
        properties: {
          제목: { title: [{ text: { content: `${day}-기타 ${title}`.slice(0, 200) } }] }, 날짜: { date: { start: day } }, 트랙: { select: { name: '기타' } },
          한일: rt(title), 막힌것: rt(body), 다음할일: rt('ig_queue 의 reason 확인'), 사람판단필요: { checkbox: needsHuman }, 비고: rt('lib/instagram/cloud.ts'),
        },
      }),
    }))
    await send('메일', !!(env.RESEND_API_KEY && env.ALERT_EMAIL_TO), () => fetchImpl('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.ALERT_EMAIL_FROM || 'onboarding@resend.dev', to: [env.ALERT_EMAIL_TO], subject: `[인스타 게시] ${title}`, text: body }),
    }))
    if (failed.length) throw new Error(failed.join(', '))
  }
}
