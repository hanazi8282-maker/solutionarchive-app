// 클라우드(Vercel Cron) 승인 예약 발행기 — CC 지시 v71ey(남헌 2026-12-11). 노트북이 꺼져 있어도 게시한다.
// 큐는 public.ig_queue, 이미지는 비공개 버킷. 판정 규칙은 PC 러너와 같은 ./rules.ts 를 쓴다.
// 같은 세트를 두 번 올리지 않는 잠금 = 상태를 조건부 UPDATE 로 바꾸는 claim 하나다(PC 예비 러너도 같은 claim 을 거친다).
// 실패는 재시도하지 않는다. 저장소·fetch 는 주입받는다(셀프테스트가 네트워크 없이 돈다).
import { publishCarousel, getPublishingLimit, getRecentMediaTimes, type IgCreds } from './publish.ts'
import { decide, sha256, WINDOW_MS, type Image } from './rules.ts'
import { publishCarouselPost, toThreadsText, type ThreadsCreds } from '../threads/publish.ts'

export const THREADS_TOPIC = '창업'
const THREADS_DELAY_MS = 60_000
const STALE_MS = 20 * 60_000 // 이보다 오래 processing 이면 중간에 죽은 것 — 게시 여부는 사람이 확인한다.
const URL_TTL_SEC = 600

export type QueueRow = {
  id: string; set_name: string; caption: string; images: { name: string; path: string }[]
  approved_at: string; approved_hash: string; scheduled_at: string; is_ai_generated: boolean
  status: string; runner: string | null; media_id: string | null; permalink: string | null; published_at: string | null
  threads_status: string | null; updated_at: string
}
export type Store = {
  /** 아직 끝나지 않은 행: queued·processing, 그리고 threads_status 가 null 인 done. */
  active(): Promise<QueueRow[]>
  /** where 가 전부 맞을 때만 patch — 바뀐 행이 있으면 true. */
  claim(id: string, where: Record<string, string | null>, patch: Record<string, unknown>): Promise<boolean>
  update(id: string, patch: Record<string, unknown>): Promise<void>
  download(path: string): Promise<Buffer>
  signedUrl(path: string, ttlSec: number): Promise<string>
  remove(paths: string[]): Promise<void>
}
export type Env = Record<string, string | undefined>
type Io = NonNullable<Parameters<typeof publishCarousel>[2]>
type Deps = {
  store: Store; env: Env; now?: Date; dryRun?: boolean
  igCreds: IgCreds | null; threadsCreds: () => Promise<ThreadsCreds>
  notify: (n: { title: string; body: string; needsHuman: boolean }) => Promise<void>
  fetchImpl?: Io['fetchImpl']
  sleep?: Io['sleep']
}

export async function runCloud(d: Deps) {
  const now = d.now ?? new Date()
  const at = now.toISOString()
  const live = d.env.INSTAGRAM_CLOUD_PUBLISH_ENABLED === 'on' && !d.dryRun
  const mirrorOn = d.env.THREADS_MIRROR_ENABLED === 'on'
  const io = { fetchImpl: d.fetchImpl, sleep: d.sleep, pollMs: 5000, maxPolls: 24 } // 함수 실행 상한 300초 안에 끝나게
  const events: string[] = []
  const say = (s: string) => { events.push(s) }
  const alert = async (title: string, body: string, needsHuman: boolean) => {
    try { await d.notify({ title, body, needsHuman }) } catch (e) { say(`알림 실패: ${(e as Error).message}`) }
  }
  const drop = async (row: QueueRow) => {
    try { await d.store.remove(row.images.map((i) => i.path)) } catch (e) { say(`경고: ${row.set_name} 이미지 삭제 실패 — ${(e as Error).message}`) }
  }
  const rows = await d.store.active()

  // 1) 중간에 죽은 행
  for (const r of rows.filter((x) => x.status === 'processing' && now.getTime() - Date.parse(x.updated_at) > STALE_MS)) {
    say(`${r.set_name}: processing ${STALE_MS / 60_000}분 초과 — 게시 여부 확인 필요`)
    if (!live) continue
    if (await d.store.claim(r.id, { status: 'processing' }, { status: 'failed', reason: '게시 중 중단 — 올라갔는지 확인 필요', updated_at: at })) {
      await alert(`인스타 클라우드 게시 중단: ${r.set_name}`, '게시 도중 실행이 끊겼다. 계정에 올라갔는지 확인한다. 재시도하지 않는다.', true)
    }
  }

  // 2) Threads 미러 — 인스타 게시 1분 뒤의 다음 실행에서
  for (const r of rows.filter((x) => x.status === 'done' && !x.threads_status)) {
    if (!mirrorOn) continue
    if (now.getTime() - Date.parse(r.published_at ?? r.updated_at) < THREADS_DELAY_MS) continue
    if (!live) { say(`${r.set_name}: Threads 미러 예정`); continue }
    if (!(await d.store.claim(r.id, { threads_status: null }, { threads_status: 'attempting', updated_at: at }))) continue
    let result
    try {
      const urls: string[] = []
      for (const i of r.images) urls.push(await d.store.signedUrl(i.path, URL_TTL_SEC))
      result = await publishCarouselPost(await d.threadsCreds(), { imageUrls: urls, text: toThreadsText(r.caption), topicTag: THREADS_TOPIC }, io)
    } catch (e) {
      result = { ok: false as const, stage: 'prepare', reason: (e as Error).message, mayHavePublished: false }
    }
    if (result.ok) {
      await d.store.update(r.id, { threads_status: 'published', threads_media_id: result.id, threads_permalink: result.permalink, updated_at: at })
      say(`${r.set_name}: Threads 게시 ${result.permalink ?? result.id}`)
    } else {
      await d.store.update(r.id, { threads_status: result.mayHavePublished ? 'unknown' : 'failed', reason: `threads ${result.stage}: ${result.reason}`, updated_at: at })
      say(`${r.set_name}: Threads 실패 — ${result.stage}: ${result.reason}`)
      await alert(`Threads 미러 실패: ${r.set_name}`, `인스타는 게시됨. ${result.stage}: ${result.reason}. 재시도하지 않는다.`, true)
    }
    await drop(r)
  }

  // 3) 인스타 게시 — 한 실행에 한 건
  const queued = rows.filter((x) => x.status === 'queued').sort((a, b) => Date.parse(a.scheduled_at) - Date.parse(b.scheduled_at))
  for (const r of queued) {
    const due = Date.parse(r.scheduled_at)
    if (now.getTime() < due) { say(`${r.set_name}: 예약 전(${r.scheduled_at})`); continue }
    /** queued 행을 먼저 잠그고 마감한다 — 다른 러너가 가져갔으면 아무것도 안 한다. */
    const close = async (status: 'failed' | 'expired', reason: string, from: string, needsHuman: boolean) => {
      say(`${r.set_name}: ${status} — ${reason}`)
      if (!live) return
      if (!(await d.store.claim(r.id, { status: from }, { status, reason, updated_at: at }))) return
      await drop(r)
      await alert(`인스타 클라우드 게시 ${status === 'expired' ? '만료' : '실패'}: ${r.set_name}`, reason, needsHuman)
    }
    if (now.getTime() > due + WINDOW_MS) { await close('expired', `예약 ${r.scheduled_at} 에서 30분 넘게 지남, 게시하지 않음`, 'queued', false); continue }
    if (!d.igCreds) { say('INSTAGRAM 토큰·사용자 ID 없음 — 게시하지 않는다'); break }

    const images: Image[] = []
    try {
      for (const i of r.images) { const buf = await d.store.download(i.path); images.push({ name: i.name, buf, sha: sha256(buf) }) }
    } catch (e) { await close('failed', `이미지를 읽지 못했다: ${(e as Error).message}`, 'queued', true); continue }
    // 간격·상한은 계정의 실제 게시물로 센다 — PC 예비 러너·손 게시까지 포함된다.
    const recent = await getRecentMediaTimes(d.igCreds, io)
    if (!recent.ok) { say(`최근 게시물 확인 불가 — 이번 실행은 게시하지 않는다: ${recent.reason}`); break }
    const state = { last_published_at: [...recent.times].sort().at(-1) ?? null, log: recent.times.map((t) => ({ published_at: t })) }
    const post = { caption: r.caption, scheduled_at: r.scheduled_at, approved: true, approved_at: r.approved_at, approved_hash: r.approved_hash }
    const v = decide({ post, images }, state, now, d.env)
    if (v.action === 'skip') {
      // 해시 불일치는 시간이 지나도 안 풀린다.
      if (/승인 무효/.test(v.reason)) await close('failed', v.reason, 'queued', true)
      else say(`${r.set_name}: 건너뜀 — ${v.reason}`)
      continue
    }
    if (v.action === 'reject' || v.action === 'expire') { await close('failed', v.reason, 'queued', false); continue }
    if (!live) { say(`${r.set_name}: [dry-run] 게시 예정 — 이미지 ${images.length}장`); break }

    const lim = await getPublishingLimit(d.igCreds, io)
    if (!lim.ok) { say(lim.reason); await alert('인스타 게시 한도 확인 불가', lim.reason, true); break }
    if (lim.quotaUsage >= lim.quotaTotal) { say('Meta 24시간 한도 소진'); break }
    if (!(await d.store.claim(r.id, { status: 'queued' }, { status: 'processing', runner: 'cloud', updated_at: at }))) { say(`${r.set_name}: 다른 러너가 가져감`); continue }

    let res
    try {
      const urls: string[] = []
      for (const i of r.images) urls.push(await d.store.signedUrl(i.path, URL_TTL_SEC))
      res = await publishCarousel(d.igCreds, { imageUrls: urls, caption: r.caption, isAiGenerated: r.is_ai_generated }, io)
    } catch (e) {
      res = { ok: false as const, stage: 'storage', reason: (e as Error).message }
    }
    if (!res.ok) { await close('failed', `${res.stage}: ${res.reason}`, 'processing', true); break }
    await d.store.update(r.id, { status: 'done', media_id: res.id, permalink: res.permalink, published_at: res.timestamp ? new Date(res.timestamp).toISOString() : at, updated_at: at })
    say(`${r.set_name}: 게시됨 ${res.permalink ?? res.id}`)
    if (!mirrorOn) await drop(r)
    break
  }
  return { live, events }
}
