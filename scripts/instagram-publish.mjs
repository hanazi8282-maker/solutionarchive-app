#!/usr/bin/env node
// Instagram 승인된 예약 발행기 — PC 폴더 큐(세트 폴더 = JPEG 여러 장 + post.json)를 읽어 캐러셀로 게시한다.
// CLAUDE.md §10.1 "승인된 예약 발행"(남헌 2026-10-15)의 단일 예약기다. 토큰을 읽는 파일은 이것 하나뿐이다
// (scripts/instagram-insights.mjs 는 이 파일의 loadCreds 를 빌려 쓴다). 문서: ops/instagram-publish.md
//
//   node scripts/instagram-publish.mjs --dry-run            # 네트워크·파일 이동 없이 보낼 요청만 출력(토큰·URL 가림)
//   node scripts/instagram-publish.mjs --once               # 킬스위치 on 일 때만 실제 게시, 한 세트 처리 후 종료
//   node scripts/instagram-publish.mjs --hash <세트폴더>     # 승인 해시 계산(사람이 post.json 에 approved_hash 로 넣는다)
//   node scripts/instagram-publish.mjs --refresh-token      # 장기 토큰 갱신, .env.local 의 값만 바꾼다(출력은 남은 일수뿐)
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
import { publishCarousel, getPublishingLimit, refreshToken, validateCarousel, childParams, carouselParams, publishParams, IG_API } from '../lib/instagram/publish.ts'
import { renderPending, nextTitle, kstDate } from './notion-status-log.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const REPO = path.resolve(HERE, '..')
export const DEFAULT_QUEUE = 'C:/Users/DCU/Desktop/인스타납품-1024/_publish/queue'
export const PENDING_DIR = path.join(REPO, 'ops', 'state', 'status-log-pending')
const H = 3600_000
export const SPACING_MS = 4 * H
export const WINDOW_MS = 30 * 60_000
export const HARD_DAILY_CAP = 3 // §10.1 조건 3: 첫 주 1건(기본값). 남헌이 env 로 올려도 3 을 넘지 않는다.
const IGNORED = new Set(['post.json', 'thumbs.db', 'desktop.ini'])

export const sha256 = (b) => crypto.createHash('sha256').update(b).digest('hex')
/** 승인 해시 = sha256(caption 원문 + 각 이미지 파일 sha256 hex 를 이름순으로 이어 붙인 것). 구분자 없음. */
export const approvalHash = (caption, imageShas) => sha256(String(caption ?? '') + imageShas.join(''))
export const dailyCap = (env) => Math.max(1, Math.min(HARD_DAILY_CAP, Number(env.INSTAGRAM_DAILY_CAP) || 1))

/** JPEG 판정: FF D8 FF 로 시작 · MPO(APP2 'MPF\0') 아님. ponytail: MPF 표지는 앞 64KB 만 본다 — APP 세그먼트는 앞에 있다. */
export function jpegProblem(name, buf) {
  if (!/\.jpe?g$/i.test(name)) return `${name}: JPEG 아님(확장자) — PNG·HEIC·MPO·JPS 는 받지 않는다`
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) return `${name}: JPEG 아님(매직 바이트 FF D8 FF 없음)`
  if (buf.subarray(0, 65536).includes(Buffer.from('MPF\0', 'latin1'))) return `${name}: MPO(멀티 픽처) JPEG — Instagram 이 받지 않는다`
  return null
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

/** 세트 하나의 판정: skip(큐에 남김) / expire·reject(failed 로) / publish. */
export function decide(set, state, now, env) {
  const p = set.post
  if (!p) return { action: 'skip', reason: set.postError }
  if (p.approved !== true) return { action: 'skip', reason: '승인 안 됨(approved !== true)' }
  if (!p.approved_at || Number.isNaN(Date.parse(p.approved_at))) return { action: 'skip', reason: '승인 시각(approved_at) 없음' }
  const want = approvalHash(p.caption, set.images.map((i) => i.sha))
  if (p.approved_hash !== want) return { action: 'skip', reason: '승인 무효 — 승인 뒤 캡션·이미지가 바뀌었거나 approved_hash 없음. 다시 승인 필요' }
  if (!/(Z|[+-]\d\d:\d\d)$/.test(String(p.scheduled_at ?? '')) || Number.isNaN(Date.parse(p.scheduled_at))) return { action: 'reject', reason: `scheduled_at 형식 오류(오프셋 있는 ISO 필요): ${p.scheduled_at}` }
  const due = Date.parse(p.scheduled_at)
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

function writePendingLog(dir, now, { setName, kind, needsHuman, reason }) {
  fs.mkdirSync(dir, { recursive: true })
  const base = `${kstDate(now)}-기타`
  const title = nextTitle(base, fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)))
  const entry = {
    date: kstDate(now), track: '기타', needsHuman,
    done: `인스타 예약 발행기: 세트 "${setName}" 게시 안 됨(${kind}). 재시도하지 않았다.`,
    blocked: reason,
    next: needsHuman ? '계정·토큰·API 상태를 사람이 확인. 필요하면 INSTAGRAM_PUBLISH_ENABLED 를 off 로(킬스위치).' : '세트 내용을 고쳐 다시 승인하고 큐에 넣는다.',
    note: `scripts/instagram-publish.mjs · failed/${setName}/reason.txt · 분류 ${kind}`,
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
  const mask = makeMask([env.INSTAGRAM_ACCESS_TOKEN, env.SUPABASE_SERVICE_ROLE_KEY, env.INSTAGRAM_APP_SECRET])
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

  const fail = (set, srcDir, r) => {
    const recentApi = state.failures.filter((f) => f.kind === 'api' && now.getTime() - Date.parse(f.at) < 24 * H).length
    const c = r.stage === 'expire' ? { kind: 'expired', needsHuman: false } : classifyFailure(r, recentApi)
    const reason = mask(r.reason)
    state.failures.push({ set: set.name, kind: c.kind, at: now.toISOString() })
    writeJson(dirs.state, state)
    const dst = moveInto(srcDir, dirs.failed)
    fs.writeFileSync(path.join(dst, 'reason.txt'), `${reason}\nstage=${r.stage} kind=${c.kind} needsHuman=${c.needsHuman} at=${now.toISOString()}\n`, 'utf-8')
    let pend = null
    try { pend = writePendingLog(pendingDir, now, { setName: set.name, kind: c.kind, needsHuman: c.needsHuman, reason }) } catch (e) { out(`상태 로그 파일 실패: ${e.message}`) }
    events.push({ set: set.name, action: 'failed', kind: c.kind, needsHuman: c.needsHuman })
    out(`✗ ${set.name}: ${reason} → failed/ (사람판단필요=${c.needsHuman})${pend ? ` · ${path.relative(REPO, pend)}` : ''}`)
  }

  const names = fs.readdirSync(queueDir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
  for (const name of names) {
    const set = readSet(path.join(queueDir, name))
    const d = decide(set, state, now, env)
    if (d.action === 'skip') { events.push({ set: name, action: 'skip', reason: d.reason }); out(`· ${name}: 건너뜀 — ${d.reason}`); continue }
    if (!live) {
      events.push({ set: name, action: `dry-${d.action}`, reason: d.reason })
      out(`[dry-run] ${name}: ${d.action === 'publish' ? `게시 예정 — 이미지 ${set.images.length}장` : `${d.action} 예정 — ${d.reason}`}`)
      if (d.action === 'publish') planLines(env.INSTAGRAM_USER_ID || '<IG_USER_ID>', set).forEach(out)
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
    const dst = moveInto(work, dirs.done)
    writeJson(path.join(dst, 'result.json'), {
      set: name, media_id: r.id, permalink: r.permalink, published_at: state.last_published_at, creation_id: r.creationId, child_ids: r.childIds,
      retried_after_check: r.retried, scheduled_at: set.post.scheduled_at, approved_at: set.post.approved_at, approved_hash: set.post.approved_hash, runner_at: at,
    })
    events.push({ set: name, action: 'published', mediaId: r.id })
    out(`✓ ${name}: 게시됨 media_id=${r.id} ${r.permalink ?? ''} → done/`)
    if (once) break
  }
  return { code: 0, events }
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
if (isMain()) {
  const { values: v } = parseArgs({ options: { 'dry-run': { type: 'boolean' }, once: { type: 'boolean' }, queue: { type: 'string' }, hash: { type: 'string' }, 'refresh-token': { type: 'boolean' } } })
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
  if (v['refresh-token']) process.exit(await refreshTokenCli({ envFile }))
  const r = await runQueue({ queueDir: v.queue || process.env.INSTAGRAM_QUEUE_DIR || DEFAULT_QUEUE, dryRun: v['dry-run'] === true, once: v.once === true })
  // process.exit 는 Windows 에서 열린 핸들이 있으면 libuv assertion(exit 9)으로 죽는다 — 코드만 정해 두고 이벤트 루프가 스스로 끝나게 한다.
  process.exitCode = r.code
}
