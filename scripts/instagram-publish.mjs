#!/usr/bin/env node
// Instagram 승인된 예약 발행기 — PC 폴더 큐(세트 폴더 = JPEG 여러 장 + post.json)를 읽어 캐러셀로 게시한다.
// CLAUDE.md §10.1 "승인된 예약 발행"(남헌 2026-10-15)의 단일 예약기다. 인스타·Threads 토큰을 읽는 파일은 이것 하나뿐이다
// (scripts/instagram-insights.mjs 는 이 파일의 loadCreds 를 빌려 쓴다). 문서: ops/instagram-publish.md
//
//   node scripts/instagram-publish.mjs --dry-run            # 네트워크·파일 이동 없이 보낼 요청만 출력(토큰·URL 가림)
//   node scripts/instagram-publish.mjs --once               # 킬스위치 on 일 때만 실제 게시, 한 세트 처리 후 종료
//   node scripts/instagram-publish.mjs --hash <세트폴더>     # 승인 해시 계산(사람이 post.json 에 approved_hash 로 넣는다)
//   node scripts/instagram-publish.mjs --refresh-token      # 장기 토큰 갱신, .env.local 의 값만 바꾼다(출력은 남은 일수뿐)
//   node scripts/instagram-publish.mjs --threads-preview <세트폴더>   # Threads 변환본을 threads.txt 로 쓴다(네트워크 0)
//
// Threads 미러(남헌 2026-12-11 v71ex): THREADS_MIRROR_ENABLED=on 일 때만, 인스타 게시에 성공한 세트를 1분 뒤 같은 이미지·
// 변환한 캡션으로 Threads 에도 올린다. 승인은 인스타 approved_hash 를 그대로 따른다. 실패해도 재시도 없음.
// 토큰은 api_tokens 의 threads 행(갱신은 Vercel 크론이 한다 — 여기서는 읽기만).
//   옵션: --queue <경로>  (또는 env INSTAGRAM_QUEUE_DIR)
//
// 킬스위치: env INSTAGRAM_PUBLISH_ENABLED 가 정확히 'on' 이 아니면 항상 dry-run 이다(기본 OFF).
// 게시 조건(전부): approved===true · approved_at · approved_hash == sha256(caption + 각 이미지 sha256(이름순)) ·
//   예약 시각 도달 ∧ +30분 이내(늦으면 failed/ 'expired') · 직전 게시 뒤 4시간 · 최근 24시간 게시 < 일일 상한.
// 실패는 재시도하지 않는다(failed/ 로 옮김). 게시 직전에 세트를 processing/ 으로 옮겨 두므로, 중간에 죽어도
// 같은 세트가 다시 집히지 않는다(맹목 재게시 방지). 발행 단계 안의 "확인 뒤 1회" 재시도는 lib/instagram/publish.ts 참고.

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { publishCarousel, getPublishingLimit, refreshToken, validateCarousel, getRecentMediaTimes, childParams, carouselParams, publishParams, IG_API } from '../lib/instagram/publish.ts'
import { sha256, approvalHash, dailyCap, jpegProblem, decide, SPACING_MS, WINDOW_MS, HARD_DAILY_CAP } from '../lib/instagram/rules.ts'
import { publishCarouselPost, toThreadsText, threadsLength } from '../lib/threads/publish.ts'
import { renderPending, nextTitle, kstDate } from './notion-status-log.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '..')
export const DEFAULT_QUEUE = 'C:/Users/DCU/Desktop/인스타납품-1024/_publish/queue'
export const PENDING_DIR = path.join(REPO, 'ops', 'state', 'status-log-pending')
const H = 3600_000
export { sha256, approvalHash, dailyCap, jpegProblem, decide, SPACING_MS, WINDOW_MS, HARD_DAILY_CAP }
const IGNORED = new Set(['post.json', 'cloud.json', 'threads.txt', 'thumbs.db', 'desktop.ini'])
export const THREADS_TOPIC = '창업'
export const THREADS_DELAY_MS = 60_000

/** Threads 자격증명 — api_tokens 행을 읽고, /me 로 계정이 맞는지 확인한다. 아니면 throw. */
export async function loadThreadsCreds(env, { fetchImpl = fetch } = {}) {
  const { createClient } = await import('@supabase/supabase-js')
  const db = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } })
  const { data, error } = await db.from('api_tokens').select('access_token, expires_at, user_id').eq('provider', 'threads').maybeSingle()
  if (error) throw new Error(`Threads 토큰 확인 불가: ${error.message}`)
  if (!data?.access_token || !data.user_id) throw new Error('api_tokens 에 threads 토큰 없음 — 재인증 필요')
  if (!(Date.parse(data.expires_at) > Date.now())) throw new Error(`Threads 토큰 만료(${data.expires_at})`)
  const res = await fetchImpl(`https://graph.threads.net/v1.0/me?fields=username&access_token=${encodeURIComponent(data.access_token)}`)
  const me = await res.json().catch(() => ({}))
  const want = env.THREADS_MIRROR_USERNAME || 'solution_arch_'
  if (me.username !== want) throw new Error(`Threads 계정 불일치 또는 확인 불가(HTTP ${res.status}, @${me.username ?? '?'} ≠ @${want})`)
  return { accessToken: data.access_token, userId: data.user_id }
}

/** 세트 캡션 → Threads 본문을 만들고 dir/threads.txt 로 남긴다. */
export function writeThreadsText(dir, caption) {
  const text = toThreadsText(caption)
  fs.writeFileSync(path.join(dir, 'threads.txt'), text + '\n', 'utf-8')
  return text
}

/** 세트 폴더 읽기 — 이미지는 이름순. 결정은 하지 않는다. */
export function readSet(dir) {
  const name = path.basename(dir)
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith('.') && !IGNORED.has(f.toLowerCase())).sort()
  const images = files.map((f) => { const buf = fs.readFileSync(path.join(dir, f)); return { name: f, buf, sha: sha256(buf) } })
  let post = null, postError = null
  try { post = JSON.parse(fs.readFileSync(path.join(dir, 'post.json'), 'utf-8').replace(/^\uFEFF/, '')) }
  catch (e) { postError = fs.existsSync(path.join(dir, 'post.json')) ? `post.json 파싱 실패: ${e.message}` : 'post.json 없음' }
  return { name, dir, post, postError, images }
}

/** 실패 분류 → 사람판단필요. 계정 경고·인증·확인 불가·API 오류 급증만 true(§10.1 조건 4). 콘텐츠 오류는 false. */
export function classifyFailure(r, recentApiFailures = 0) {
  const msg = String(r.reason ?? '')
  let kind = 'content'
  if (r.mayHavePublished) kind = 'unknown'
  else if (/restrict|block|spam|suspend|checkpoint|violat|제한|정지/i.test(msg)) kind = 'account'
  else if (r.httpStatus === 401 || r.httpStatus === 403 || [190, 10, 200].includes(r.code) || /OAuth|permission|access token/i.test(msg)) kind = 'auth'
  else if (r.httpStatus === 0 || r.httpStatus === 429 || r.httpStatus >= 500 || [1, 2, 4, 9, 17, 32, 613].includes(r.code)) kind = 'api'
  else if (r.stage === 'storage') kind = 'infra'
  const needsHuman = kind === 'account' || kind === 'auth' || kind === 'unknown' || (kind === 'api' && recentApiFailures + 1 >= 2)
  return { kind, needsHuman }
}

/** 출력·파일에 들어가는 모든 문자열에서 비밀값을 가린다. */
export function makeMask(secrets) {
  const s = secrets.filter((x) => typeof x === 'string' && x.length >= 6)
  return (text) => {
    let t = String(text)
    for (const x of s) t = t.split(x).join('***')
    return t.replace(/([?&](?:token|access_token)=)[^&\s"']+/g, '$1***')
  }
}

export function loadCreds(env = process.env) {
  const accessToken = env.INSTAGRAM_ACCESS_TOKEN, userId = env.INSTAGRAM_USER_ID
  return accessToken && userId ? { accessToken, userId } : null
}

export const publishDirs = (queueDir) => {
  const base = path.dirname(path.resolve(queueDir))
  return { base, processing: path.join(base, 'processing'), done: path.join(base, 'done'), failed: path.join(base, 'failed'), state: path.join(base, 'state.json'), insightsLog: path.join(base, 'insights-log.jsonl') }
}
const readState = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf-8')) } catch { return { last_published_at: null, log: [], failures: [] } } }
const writeJson = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 2) + '\n', 'utf-8')
function moveInto(src, parent) {
  fs.mkdirSync(parent, { recursive: true })
  let dst = path.join(parent, path.basename(src))
  if (fs.existsSync(dst)) dst = `${dst}-${Date.now()}`
  fs.renameSync(src, dst)
  return dst
}

function writePendingLog(dir, now, { setName, kind, needsHuman, reason, done, next, note }) {
  fs.mkdirSync(dir, { recursive: true })
  const base = `${kstDate(now)}-기타`
  const title = nextTitle(base, fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)))
  const entry = {
    date: kstDate(now), track: '기타', needsHuman,
    done: done ?? `인스타 예약 발행기: 세트 "${setName}" 게시 안 됨(${kind}). 재시도하지 않았다.`,
    blocked: reason,
    next: next ?? (needsHuman ? '계정·토큰·API 상태를 사람이 확인. 필요하면 INSTAGRAM_PUBLISH_ENABLED 를 off 로(킬스위치).' : '세트 내용을 고쳐 다시 승인하고 큐에 넣는다.'),
    note: note ?? `scripts/instagram-publish.mjs · failed/${setName}/reason.txt · 분류 ${kind}`,
  }
  const f = path.join(dir, `${title}.md`)
  fs.writeFileSync(f, renderPending(entry, title, '인스타 예약 발행기(로컬 PC — Notion 토큰 없음)가 남김'), { encoding: 'utf-8', flag: 'wx' })
  return f
}

/** dry-run 출력 — 실제 호출과 같은 파라미터 빌더를 쓴다. 토큰·서명 URL 은 가린다. */
function planLines(userId, set) {
  const q = (o) => Object.entries(o).map(([k, v]) => `${k}=${k === 'caption' ? JSON.stringify(v) : v}`).join(' ')
  const p = set.post
  const kids = set.images.map((_, i) => `<child-${i + 1}>`)
  return [
    `  GET  ${IG_API}/${userId}/content_publishing_limit?fields=config,quota_usage&access_token=***`,
    ...set.images.map((im, i) => `  storage upload ${im.name} → 비공개 버킷, 서명 URL(<signed-url-${i + 1}:masked>)`),
    ...set.images.map((_, i) => `  POST ${IG_API}/${userId}/media ${q(childParams(`<signed-url-${i + 1}:masked>`))} access_token=***`),
    `  GET  ${IG_API}/<child-n>?fields=status_code,status&access_token=***   (FINISHED 까지, 1분 간격 최대 5회)`,
    `  POST ${IG_API}/${userId}/media ${q(carouselParams(kids, String(p.caption).replace(/\r/g, '').trim(), p.is_ai_generated))} access_token=***`,
    `  GET  ${IG_API}/<carousel>?fields=status_code,status&access_token=***`,
    `  POST ${IG_API}/${userId}/media_publish ${q(publishParams('<carousel>'))} access_token=***`,
    `  storage remove ${set.images.length}건`,
  ]
}

/**
 * 큐 한 바퀴. 반환 { code, events }. deps 는 셀프테스트용 주입점(fetchImpl·sleep·storage·pendingDir·poll).
 */
export async function runQueue({ queueDir, env = process.env, now = new Date(), dryRun = false, once = false, log = console.log, deps = {} }) {
  const secrets = [env.INSTAGRAM_ACCESS_TOKEN, env.SUPABASE_SERVICE_ROLE_KEY, env.INSTAGRAM_APP_SECRET, env.THREADS_ACCESS_TOKEN]
  const mask = (s) => makeMask(secrets)(s)
  const mirrorOn = env.THREADS_MIRROR_ENABLED === 'on'
  const out = (s) => log(mask(s))
  const events = []
  if (!queueDir || !fs.existsSync(queueDir)) { out(`queue missing: ${queueDir} — 큐 폴더는 자동으로 만들지 않는다`); return { code: 2, events } }
  const live = env.INSTAGRAM_PUBLISH_ENABLED === 'on' && !dryRun
  const dirs = publishDirs(queueDir)
  const pendingDir = deps.pendingDir ?? PENDING_DIR
  out(live ? '모드: LIVE (INSTAGRAM_PUBLISH_ENABLED=on)' : `모드: DRY-RUN (${dryRun ? '--dry-run' : '킬스위치 OFF'}) — 네트워크·업로드·파일 이동 없음`)
  const creds = loadCreds(env)
  if (live && !creds) { out('INSTAGRAM_USER_ID / INSTAGRAM_ACCESS_TOKEN 없음 — 게시하지 않는다'); return { code: 1, events } }
  const state = readState(dirs.state)
  state.log ??= []; state.failures ??= []
  const ioOpts = { fetchImpl: deps.fetchImpl, sleep: deps.sleep, pollMs: deps.pollMs, maxPolls: deps.maxPolls }

  // PC 가 예비로 처리한 세트의 클라우드 행을 닫는다. 실패해도 행은 processing 으로 남아 클라우드가 다시 집지 않는다.
  const settled = []
  const settleCloud = (dir, patch) => {
    const f = path.join(dir, 'cloud.json')
    if (!cloud || !fs.existsSync(f)) return
    // threads_status 를 채워 클라우드가 미러하지 않게 한다 — Threads 는 PC 러너가 올린다.
    settled.push(cloud.settle(JSON.parse(fs.readFileSync(f, 'utf-8')).id, { ...patch, threads_status: 'attempting' }).catch((e) => out(`경고: 클라우드 행 갱신 실패 — ${mask(e.message)}`)))
  }
  const fail = (set, srcDir, r) => {
    const recentApi = state.failures.filter((f) => f.kind === 'api' && now.getTime() - Date.parse(f.at) < 24 * H).length
    const c = r.stage === 'expire' ? { kind: 'expired', needsHuman: false } : classifyFailure(r, recentApi)
    const reason = mask(r.reason)
    settleCloud(srcDir, { status: r.stage === 'expire' ? 'expired' : 'failed', reason })
    state.failures.push({ set: set.name, kind: c.kind, at: now.toISOString() })
    writeJson(dirs.state, state)
    const dst = moveInto(srcDir, dirs.failed)
    fs.writeFileSync(path.join(dst, 'reason.txt'), `${reason}\nstage=${r.stage} kind=${c.kind} needsHuman=${c.needsHuman} at=${now.toISOString()}\n`, 'utf-8')
    let pend = null
    try { pend = writePendingLog(pendingDir, now, { setName: set.name, kind: c.kind, needsHuman: c.needsHuman, reason }) } catch (e) { out(`상태 로그 파일 실패: ${e.message}`) }
    events.push({ set: set.name, action: 'failed', kind: c.kind, needsHuman: c.needsHuman })
    out(`✗ ${set.name}: ${reason} → failed/ (사람판단필요=${c.needsHuman})${pend ? ` · ${path.relative(REPO, pend)}` : ''}`)
  }

  // 인스타 게시에 성공한 세트만 들어온다. 여기서 무슨 일이 나도 인스타 결과는 바뀌지 않는다.
  const mirror = async (set, dst) => {
    const file = path.join(dst, 'threads.json')
    const record = { set: set.name, at: now.toISOString() }
    let storage, paths = []
    let r
    try {
      const text = writeThreadsText(dst, set.post.caption)
      writeJson(file, { ...record, status: 'attempting' })
      await (deps.sleep ?? ((ms) => new Promise((res) => setTimeout(res, ms))))(THREADS_DELAY_MS)
      const tc = deps.threadsCreds ?? (await loadThreadsCreds(env))
      secrets.push(tc.accessToken)
      storage = deps.storage ?? (await makeStorage(env))
      const prefix = `th/${crypto.randomUUID()}`
      const urls = []
      for (let i = 0; i < set.images.length; i++) {
        const p = `${prefix}/${String(i + 1).padStart(2, '0')}.jpg`
        const u = await storage.upload(p, set.images[i].buf, { contentType: 'image/jpeg', upsert: false })
        if (u.error) throw new Error(`업로드 실패: ${u.error.message}`)
        paths.push(p)
        const s = await storage.createSignedUrl(p, Number(env.INSTAGRAM_SIGNED_URL_TTL_SEC) || 600)
        if (s.error || !s.data?.signedUrl) throw new Error(`서명 URL 실패: ${s.error?.message ?? '빈 응답'}`)
        urls.push(s.data.signedUrl)
      }
      r = await publishCarouselPost(tc, { imageUrls: urls, text, topicTag: THREADS_TOPIC }, ioOpts)
    } catch (e) {
      r = { ok: false, stage: 'prepare', reason: e.message }
    } finally {
      if (paths.length) {
        const rm = await storage.remove(paths).catch((e) => ({ error: e }))
        if (rm?.error) out(`경고: Threads 임시 이미지 삭제 실패(${paths.length}건) — 버킷에서 손으로 지운다`)
      }
    }
    const result = r.ok
      ? { ...record, status: 'published', media_id: r.id, permalink: r.permalink, published_at: r.timestamp ? new Date(r.timestamp).toISOString() : record.at }
      : { ...record, status: r.mayHavePublished ? 'unknown' : 'failed', reason: mask(`${r.stage}: ${r.reason}`) }
    ;(state.threads ??= []).push(result)
    writeJson(dirs.state, state)
    writeJson(file, result)
    events.push({ set: set.name, action: r.ok ? 'mirrored' : 'mirror-failed', mediaId: r.id })
    if (r.ok) { out(`✓ ${set.name}: Threads 게시됨 media_id=${r.id} ${r.permalink ?? ''}`); return }
    out(`✗ ${set.name}: Threads 실패(재시도 없음) — ${result.reason}`)
    try {
      writePendingLog(pendingDir, now, {
        setName: set.name, kind: 'threads', needsHuman: true, reason: result.reason,
        done: `인스타는 게시됨. Threads 미러만 실패: 세트 "${set.name}". 재시도하지 않았다.`,
        next: r.mayHavePublished ? 'Threads 계정에서 이미 올라갔는지 확인.' : '원인 확인 뒤 필요하면 사람이 Threads 에 직접 올린다. 멈추려면 THREADS_MIRROR_ENABLED 를 off 로.',
        note: `scripts/instagram-publish.mjs · done/${set.name}/threads.json`,
      })
    } catch (e) { out(`상태 로그 파일 실패: ${e.message}`) }
  }

  // 클라우드에 올린 세트(cloud.json 있음)는 PC 가 게시하지 않는다. 예외 = 예비: 예약 +10분이 지나도 클라우드가 안 집었으면
  // 같은 DB 잠금(queued→processing)을 먼저 잡은 경우에만 PC 가 올린다. 둘이 동시에 올리는 길은 없다.
  const cloudOn = env.INSTAGRAM_CLOUD_UPLOAD === 'on'
  let cloud = deps.cloud
  const cloudApi = async () => (cloud ??= await makeCloud(env))

  const names = fs.readdirSync(queueDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
  for (const name of names) {
    const set = readSet(path.join(queueDir, name))
    const markFile = path.join(set.dir, 'cloud.json')
    const mark = fs.existsSync(markFile) ? JSON.parse(fs.readFileSync(markFile, 'utf-8')) : null
    let d = decide(set, state, now, env)
    // 클라우드와 같이 쓰는 동안에는 로컬 state 만으로 간격·상한을 알 수 없다 — 계정의 실제 게시물을 합친다. 못 읽으면 게시 안 함.
    if (live && (cloudOn || mark) && d.action === 'publish') {
      const recent = creds ? await getRecentMediaTimes(creds, ioOpts) : { ok: false, reason: '자격증명 없음' }
      if (!recent.ok) d = { action: 'skip', reason: `계정의 최근 게시물 확인 불가 — ${mask(recent.reason)}` }
      else {
        const last = [state.last_published_at, ...recent.times].filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b)).at(-1) ?? null
        d = decide(set, { last_published_at: last, log: recent.times.map((t) => ({ published_at: t })) }, now, env)
      }
    }
    if (mark) {
      const due = Date.parse(set.post?.scheduled_at ?? '')
      if (!live || !(now.getTime() >= due + PC_BACKUP_AFTER_MS)) { events.push({ set: name, action: 'skip', reason: 'cloud' }); out(`· ${name}: 클라우드 담당`); continue }
      try {
        const api = await cloudApi()
        const row = await api.find(mark.id, set.post?.approved_hash)
        // 행이 확실히 없으면(업로드가 중간에 끊김) 표시를 지운다 — 다음 실행부터 PC 가 보통처럼 판정한다.
        if (!row) { fs.rmSync(markFile); out(`· ${name}: 클라우드 행 없음 — cloud.json 지움`); continue }
        mark.id = row.id
        if (['done', 'failed', 'expired', 'cancelled'].includes(row.status)) {
          moveInto(set.dir, row.status === 'done' ? dirs.done : dirs.failed); out(`· ${name}: 클라우드에서 ${row.status} — 큐에서 치움`); continue
        }
        if (row.status !== 'queued') { out(`· ${name}: 클라우드 처리 중`); continue }
        if (d.action !== 'publish') { out(`· ${name}: PC 예비 대상 아님 — ${d.reason}`); continue }
        if (!(await api.claim(mark.id))) { out(`· ${name}: 클라우드가 먼저 가져감`); continue }
        out(`! ${name}: 클라우드가 10분째 안 집음 — PC 예비 게시`)
      } catch (e) { out(`· ${name}: 클라우드 상태 확인 불가 — 게시하지 않는다: ${mask(e.message)}`); continue }
    } else if (cloudOn && live && set.post?.approved === true && d.action === 'skip' && String(d.reason).startsWith('예약 전')) {
      // 표시를 먼저 쓴다 — 삽입은 됐는데 응답을 못 받아도 PC 가 잠금 없이 올리는 길이 없다.
      const id = crypto.randomUUID()
      try {
        const api = await cloudApi()
        writeJson(markFile, { id, uploaded_at: now.toISOString() })
        try {
          await api.upload(set, id)
          events.push({ set: name, action: 'uploaded' }); out(`↑ ${name}: 클라우드 큐에 올림`)
        } catch (e) {
          out(`✗ ${name}: 클라우드 업로드 실패: ${mask(e.message)}`)
          const row = await api.find(id, set.post.approved_hash)
          if (!row) fs.rmSync(markFile) // 행이 없다고 확인됨 — PC 가 게시한다
          else writeJson(markFile, { id: row.id, uploaded_at: now.toISOString() })
        }
      } catch (e) { out(`✗ ${name}: 클라우드 상태 확인 불가: ${mask(e.message)}`) }
      continue
    }
    if (d.action === 'skip') { events.push({ set: name, action: 'skip', reason: d.reason }); out(`· ${name}: 건너뜀 — ${d.reason}`); continue }
    if (!live) {
      events.push({ set: name, action: `dry-${d.action}`, reason: d.reason })
      out(`[dry-run] ${name}: ${d.action === 'publish' ? `게시 예정 — 이미지 ${set.images.length}장` : `${d.action} 예정 — ${d.reason}`}`)
      if (d.action === 'publish') planLines(env.INSTAGRAM_USER_ID || '<IG_USER_ID>', set).forEach(out)
      if (d.action === 'publish' && mirrorOn) out(`  Threads 미러 예정(1분 뒤): 이미지 ${set.images.length}장 · 본문 ${threadsLength(toThreadsText(set.post.caption))}자 · 주제 태그 ${THREADS_TOPIC}`)
      if (once) break
      continue
    }
    if (d.action === 'expire' || d.action === 'reject') { fail(set, set.dir, { stage: d.action === 'expire' ? 'expire' : 'validate', reason: d.reason }); if (once) break; continue }

    // LIVE 게시
    const lim = await getPublishingLimit(creds, ioOpts)
    if (!lim.ok) {
      const c = classifyFailure({ ...lim, stage: 'limit' })
      out(`게시 한도 확인 불가 — 이번 실행은 게시하지 않는다(세트는 큐에 남김): ${mask(lim.reason)}`)
      if (c.needsHuman) writePendingLog(pendingDir, now, { setName: name, kind: c.kind, needsHuman: true, reason: mask(lim.reason) })
      return { code: 1, events }
    }
    if (lim.quotaUsage >= lim.quotaTotal) { out(`· ${name}: Meta 24시간 한도 소진(${lim.quotaUsage}/${lim.quotaTotal})`); continue }

    let storage
    try { storage = deps.storage ?? (await makeStorage(env)) }
    catch (e) { out(`스토리지 준비 실패 — 게시하지 않는다(세트는 큐에 남김): ${mask(e.message)}`); return { code: 1, events } }
    const work = moveInto(set.dir, dirs.processing) // 이 순간부터 이 세트는 큐에서 다시 집히지 않는다.
    const prefix = `ig/${crypto.randomUUID()}`
    const paths = set.images.map((_, i) => `${prefix}/${String(i + 1).padStart(2, '0')}.jpg`)
    let r
    try {
      const urls = []
      for (let i = 0; i < paths.length; i++) {
        const u = await storage.upload(paths[i], set.images[i].buf, { contentType: 'image/jpeg', upsert: false })
        if (u.error) throw Object.assign(new Error(`업로드 실패: ${u.error.message}`), { stage: 'storage' })
        const s = await storage.createSignedUrl(paths[i], Number(env.INSTAGRAM_SIGNED_URL_TTL_SEC) || 600)
        if (s.error || !s.data?.signedUrl) throw Object.assign(new Error(`서명 URL 실패: ${s.error?.message ?? '빈 응답'}`), { stage: 'storage' })
        urls.push(s.data.signedUrl)
      }
      r = await publishCarousel(creds, { imageUrls: urls, caption: set.post.caption, isAiGenerated: set.post.is_ai_generated === true }, ioOpts)
    } catch (e) {
      r = { ok: false, stage: e.stage ?? 'storage', reason: e.message }
    } finally {
      const rm = await storage.remove(paths).catch((e) => ({ error: e }))
      if (rm?.error) out(`경고: 임시 이미지 삭제 실패(${paths.length}건, ${prefix}) — 버킷에서 손으로 지운다`)
    }
    if (!r.ok) { fail(set, work, r); if (once) break; continue }

    const at = now.toISOString()
    state.last_published_at = r.timestamp ? new Date(r.timestamp).toISOString() : at
    state.log.push({ set: name, media_id: r.id, published_at: state.last_published_at })
    writeJson(dirs.state, state)
    settleCloud(work, { status: 'done', media_id: r.id, permalink: r.permalink, published_at: state.last_published_at })
    const dst = moveInto(work, dirs.done)
    writeJson(path.join(dst, 'result.json'), {
      set: name, media_id: r.id, permalink: r.permalink, published_at: state.last_published_at, creation_id: r.creationId, child_ids: r.childIds,
      retried_after_check: r.retried, scheduled_at: set.post.scheduled_at, approved_at: set.post.approved_at, approved_hash: set.post.approved_hash, runner_at: at,
    })
    events.push({ set: name, action: 'published', mediaId: r.id })
    out(`✓ ${name}: 게시됨 media_id=${r.id} ${r.permalink ?? ''} → done/`)
    if (mirrorOn) await mirror(set, dst).catch((e) => out(`✗ ${name}: Threads 기록 실패 — ${e.message}`))
    if (once) break
  }
  await Promise.all(settled)
  return { code: 0, events }
}

export const PC_BACKUP_AFTER_MS = 10 * 60_000

/** 클라우드 큐 접근(업로드·잠금·마감). */
async function makeCloud(env) {
  const { serviceClient, supabaseStore, BUCKET } = await import('../lib/instagram/cloud-store.ts')
  const db = serviceClient(env)
  const store = supabaseStore(db)
  const check = (r) => { if (r.error) throw new Error(r.error.message); return r.data }
  return {
    /** id 로, 없으면 같은 승인 해시의 살아 있는 행으로 찾는다. null = 확실히 없음, 오류는 throw. */
    async find(id, hash) {
      const byId = check(await db.from('ig_queue').select('id, status').eq('id', id).maybeSingle())
      if (byId) return byId
      return check(await db.from('ig_queue').select('id, status').eq('approved_hash', hash ?? '').in('status', ['queued', 'processing', 'done']).maybeSingle())
    },
    claim: (id) => store.claim(id, { status: 'queued' }, { status: 'processing', runner: 'pc', updated_at: new Date().toISOString() }),
    settle: (id, patch) => store.update(id, { ...patch, updated_at: new Date().toISOString() }),
    async upload(set, id) {
      const prefix = `queue/${crypto.randomUUID()}`
      const images = []
      for (let i = 0; i < set.images.length; i++) {
        const p = `${prefix}/${String(i + 1).padStart(2, '0')}.jpg`
        check(await db.storage.from(BUCKET).upload(p, set.images[i].buf, { contentType: 'image/jpeg', upsert: false }))
        images.push({ name: set.images[i].name, path: p })
      }
      const p = set.post
      const r = await db.from('ig_queue').insert({ id, set_name: set.name, caption: p.caption, images, approved_at: p.approved_at, approved_hash: p.approved_hash, scheduled_at: p.scheduled_at, is_ai_generated: p.is_ai_generated === true }).select('id').single()
      if (r.error) throw new Error(r.error.message) // 이미지는 지우지 않는다 — 행이 들어갔을 수 있다
      return r.data.id
    },
  }
}

async function makeStorage(env) {
  const { createClient } = await import('@supabase/supabase-js')
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.SUPABASE_SERVICE_ROLE_KEY) throw new Error('NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY 없음')
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } }).storage.from(env.INSTAGRAM_STAGING_BUCKET || 'ig-staging')
}

/** .env 텍스트의 KEY=값 줄을 바꾸거나 덧붙인다. 줄바꿈 종류는 원문을 따른다. */
export function replaceEnvLines(text, kv) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n'
  const lines = text.split(/\r?\n/)
  for (const [k, v] of Object.entries(kv)) {
    const i = lines.findIndex((l) => l.startsWith(`${k}=`))
    if (i >= 0) lines[i] = `${k}=${v}`
    else lines.splice(lines.at(-1) === '' ? lines.length - 1 : lines.length, 0, `${k}=${v}`)
  }
  return lines.join(eol)
}

export async function refreshTokenCli({ env = process.env, envFile, now = new Date(), log = console.log, fetchImpl } = {}) {
  const creds = loadCreds(env)
  if (!creds) { log('INSTAGRAM_ACCESS_TOKEN 없음 — 갱신 불가'); return 1 }
  const last = Date.parse(env.INSTAGRAM_TOKEN_REFRESHED_AT ?? '')
  if (!Number.isNaN(last) && now.getTime() - last < 24 * H) { log('토큰이 24시간 미만 — Meta 가 갱신을 받지 않는다, 건너뜀'); return 0 }
  const r = await refreshToken(creds.accessToken, { fetchImpl })
  if (!r.ok) { log(makeMask([creds.accessToken])(`갱신 실패: ${r.reason}`)); return 1 }
  if (!envFile || !fs.existsSync(envFile)) { log(`갱신은 됐으나 저장할 env 파일이 없다(${envFile}) — 새 토큰을 버린다, 기존 토큰은 아직 유효`); return 1 }
  fs.writeFileSync(envFile, replaceEnvLines(fs.readFileSync(envFile, 'utf-8'), {
    INSTAGRAM_ACCESS_TOKEN: r.accessToken, INSTAGRAM_TOKEN_REFRESHED_AT: now.toISOString(), INSTAGRAM_TOKEN_EXPIRES_AT: r.expiresAt,
  }), 'utf-8')
  log(`refreshed ok / ${((Date.parse(r.expiresAt) - now.getTime()) / (24 * H)).toFixed(1)} days left`)
  return 0
}

function isMain() {
  try { return !!process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url)) } catch { return false }
}
async function main() {
  const { values: v } = parseArgs({ options: { 'dry-run': { type: 'boolean' }, once: { type: 'boolean' }, queue: { type: 'string' }, hash: { type: 'string' }, 'refresh-token': { type: 'boolean' }, 'threads-preview': { type: 'string' } } })
  const envFile = process.env.INSTAGRAM_ENV_FILE || path.join(REPO, '.env.local')
  if (fs.existsSync(envFile)) process.loadEnvFile(envFile)
  if (v.hash) {
    const s = readSet(v.hash)
    if (!s.post) { console.error(s.postError); process.exit(1) }
    const bad = s.images.map((i) => jpegProblem(i.name, i.buf)).filter(Boolean)
    if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
    console.log(`이미지 ${s.images.length}장: ${s.images.map((i) => i.name).join(', ')}`)
    console.log(approvalHash(s.post.caption, s.images.map((i) => i.sha)))
    process.exit(0)
  }
  // process.exit 는 Windows 에서 열린 핸들이 있으면 libuv assertion(exit 9)으로 죽는다 — 코드만 정해 두고 이벤트 루프가 스스로 끝나게 한다.
  if (v['threads-preview']) {
    const s = readSet(v['threads-preview'])
    if (!s.post) { console.error(s.postError); process.exitCode = 1 }
    else {
      const text = writeThreadsText(s.dir, s.post.caption)
      console.log(`${s.name}: 이미지 ${s.images.length}장 · 본문 ${threadsLength(text)}자(원문 ${[...String(s.post.caption)].length}자) → threads.txt`)
    }
  } else if (v['refresh-token']) process.exitCode = await refreshTokenCli({ envFile })
  else {
    const queueDir = v.queue || process.env.INSTAGRAM_QUEUE_DIR || DEFAULT_QUEUE
    const r = await runQueue({ queueDir, dryRun: v['dry-run'] === true, once: v.once === true })
    process.exitCode = r.code
    // 24시간 지난 게시물의 반응 수집(읽기 전용). 대상이 없으면 네트워크를 쓰지 않는다. 실패해도 게시 결과에 영향 없다.
    if (v['dry-run'] !== true && process.env.INSTAGRAM_PUBLISH_ENABLED === 'on') {
      try { const { runInsights } = await import('./instagram-insights.mjs'); await runInsights({ queueDir }) }
      catch (e) { console.log(`성과 수집 실패: ${makeMask([process.env.INSTAGRAM_ACCESS_TOKEN])(e.message)}`) }
    }
  }
}
// 최상위에서 await 하면 안 된다: instagram-insights.mjs 가 이 파일을 다시 import 해 순환 대기가 되고 성과 수집이 한 번도 안 돈다.
if (isMain()) main().catch((e) => { console.error(e.message); process.exitCode = 1 })
