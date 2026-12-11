// Instagram 승인된 예약 발행기 셀프테스트 — 가짜 fetch·가짜 스토리지·임시 폴더. 네트워크·DB 없음.
//   node scripts/instagram-publish-selftest.mjs
// 잠그는 것(CLAUDE.md §10.1 승인된 예약 발행 1~7): 승인 해시 없으면 fetch 0회 · 승인 뒤 변경은 무효 · ±30분 밖은 만료 ·
// 4시간 간격·일일 상한 · 킬스위치 off 면 dry-run 뿐 · JPEG 만 · 2장 이상 · 재시도는 "게시 여부 확인" 뒤에만 ·
// 출력·파일 어디에도 토큰이 없다.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { publishCarousel, fetchInsights24h, IG_CAROUSEL_MAX } from '../lib/instagram/publish.ts'
import { runQueue, approvalHash, sha256, decide, classifyFailure, replaceEnvLines, refreshTokenCli, jpegProblem, dailyCap, readSet } from './instagram-publish.mjs'
import { toThreadsText, threadsLength } from '../lib/threads/publish.ts'
import { runInsights } from './instagram-insights.mjs'

let pass = 0, fail = 0
const t = (name, got, want) => { const g = JSON.stringify(got), w = JSON.stringify(want); if (g === w) pass++; else { fail++; console.log(`FAIL  ${name}\n      got=${g}\n      want=${w}`) } }
const TOKEN = 'FAKE_TOKEN_SECRET_1234567890'
const SRK = 'FAKE_SERVICE_ROLE_KEY_abcdef'
const creds = { accessToken: TOKEN, userId: 'IGU1' }
const res = (status, body) => ({ ok: status < 400, status, json: async () => body })
const noSleep = async () => {}
const logs = []
const log = (s) => logs.push(String(s))

/** URL 종류별 응답 큐. 비면 정상 기본값. 호출 순서·본문을 기록한다. */
function fakeFetch(script = {}) {
  const calls = [], bodies = []
  let n = 0
  const f = async (url, init) => {
    const body = init?.body ? Object.fromEntries(init.body) : null
    const kind = url.includes('/media_publish') ? 'publish'
      : url.includes('refresh_access_token') ? 'refresh'
        : url.includes('content_publishing_limit') ? 'limit'
          : url.includes('/insights') ? 'insights'
            : url.includes('/media?fields') ? 'recent'
              : url.endsWith('/media') ? (body?.is_carousel_item ? 'child' : 'carousel')
                : url.includes('fields=status_code') ? 'status' : 'fetch'
    calls.push(kind); bodies.push({ kind, body })
    const q = script[kind] ?? []
    if (q.length) { const r = q.shift(); if (r instanceof Error) throw r; return r }
    if (kind === 'child') return res(200, { id: `c${++n}` })
    if (kind === 'carousel') return res(200, { id: 'K1' })
    if (kind === 'status') return res(200, { status_code: 'FINISHED' })
    if (kind === 'publish') return res(200, { id: 'M1' })
    if (kind === 'limit') return res(200, { data: [{ quota_usage: 0, config: { quota_total: 100 } }] })
    return res(200, { permalink: 'https://www.instagram.com/p/X/', timestamp: '2026-12-06T03:00:00+0000' })
  }
  return { f, calls, bodies }
}
const URLS = ['https://s/a.jpg?token=sig1', 'https://s/b.jpg?token=sig2']

// ── lib: 정상 경로
{
  const g = fakeFetch()
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: '캡션', isAiGenerated: true }, { fetchImpl: g.f, sleep: noSleep })
  t('정상: ok·id·permalink', [r.ok, r.id, r.permalink], [true, 'M1', 'https://www.instagram.com/p/X/'])
  t('정상: 순서 child×2 → status×2 → carousel → status → publish → fetch', g.calls, ['child', 'child', 'status', 'status', 'carousel', 'status', 'publish', 'fetch'])
  t('is_ai_generated 는 캐러셀 컨테이너에만', g.bodies.filter((b) => b.body?.is_ai_generated).map((b) => b.kind), ['carousel'])
  t('children 은 자식 id 를 쉼표로', g.bodies.find((b) => b.kind === 'carousel').body.children, 'c1,c2')
}
// ── lib: 검증 — 네트워크 0회
{
  const g = fakeFetch()
  t('1장 → validate(캐러셀 2장 이상)', (await publishCarousel(creds, { imageUrls: [URLS[0]], caption: 'x' }, { fetchImpl: g.f })).stage, 'validate')
  t(`${IG_CAROUSEL_MAX + 1}장 → validate`, (await publishCarousel(creds, { imageUrls: Array(IG_CAROUSEL_MAX + 1).fill(URLS[0]), caption: 'x' }, { fetchImpl: g.f })).stage, 'validate')
  t('검증 실패 시 fetch 0회', g.calls.length, 0)
}
// ── lib: 자식 ERROR → 캐러셀·발행 없음
{
  const g = fakeFetch({ status: [res(200, { status_code: 'ERROR', status: 'bad image' })] })
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: 'x' }, { fetchImpl: g.f, sleep: noSleep })
  t('자식 ERROR → stage=status, publish 없음', [r.stage, g.calls.includes('carousel'), g.calls.includes('publish')], ['status', false, false])
}
// ── 재시도는 확인 뒤에만
{
  const g = fakeFetch({ publish: [res(500, { error: { message: 'boom' } })], status: [res(200, { status_code: 'FINISHED' }), res(200, { status_code: 'FINISHED' }), res(200, { status_code: 'FINISHED' }), res(200, { status_code: 'FINISHED' })] })
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: 'x' }, { fetchImpl: g.f, sleep: noSleep })
  t('500 → 컨테이너 FINISHED(미게시) 확인 → 1회 재시도 성공', [r.ok, r.retried, g.calls.filter((c) => c === 'publish').length], [true, true, 2])
}
{
  const fin = () => res(200, { status_code: 'FINISHED' })
  const g = fakeFetch({ publish: [res(502, {})], status: [fin(), fin(), fin(), res(200, { status_code: 'PUBLISHED' })], recent: [res(200, { data: [{ id: 'M9', caption: 'x', timestamp: new Date().toISOString() }] })] })
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: 'x' }, { fetchImpl: g.f, sleep: noSleep })
  t('502 → 확인 결과 이미 게시됨 → 재게시 안 함, 최근 게시물 id', [r.ok, r.id, r.retried, g.calls.filter((c) => c === 'publish').length], [true, 'M9', false, 1])
}
{
  const fin = () => res(200, { status_code: 'FINISHED' })
  const g = fakeFetch({ publish: [new Error('socket hang up')], status: [fin(), fin(), fin(), res(500, {})], recent: [res(500, {})] })
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: 'x' }, { fetchImpl: g.f, sleep: noSleep })
  t('네트워크 오류 + 확인 불가 → 재시도 안 함, mayHavePublished', [r.ok, r.stage, r.mayHavePublished, g.calls.filter((c) => c === 'publish').length], [false, 'publish', true, 1])
}
{
  const g = fakeFetch({ publish: [res(400, { error: { message: 'bad', code: 100 } })] })
  const r = await publishCarousel(creds, { imageUrls: URLS, caption: 'x' }, { fetchImpl: g.f, sleep: noSleep })
  t('4xx → 확인·재시도 없음', [r.ok, g.calls.filter((c) => c === 'publish').length, g.calls.includes('recent')], [false, 1, false])
}

// ── 러너: 임시 큐
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ig-selftest-'))
const pendingDir = path.join(tmp, 'pending')
const jpeg = (tag) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from(`jpeg-${tag}`)])
const NOW = new Date('2026-12-06T03:05:00Z')
function mkQueue(name) {
  const q = path.join(tmp, name, '_publish', 'queue')
  fs.mkdirSync(q, { recursive: true })
  return q
}
function mkSet(q, set, { caption = '오늘의 카드', images = { '01.jpg': jpeg('a'), '02.jpg': jpeg('b') }, approve = true, scheduled = '2026-12-06T12:00:00+09:00', post = {} } = {}) {
  const d = path.join(q, set)
  fs.mkdirSync(d, { recursive: true })
  for (const [n, b] of Object.entries(images)) fs.writeFileSync(path.join(d, n), b)
  const shas = Object.keys(images).sort().map((n) => sha256(images[n]))
  fs.writeFileSync(path.join(d, 'post.json'), JSON.stringify({ caption, scheduled_at: scheduled, approved: approve, approved_at: approve ? '2026-12-05T10:00:00+09:00' : null, approved_hash: approve ? approvalHash(caption, shas) : undefined, ...post }))
  return d
}
function fakeStorage() {
  const s = { uploaded: [], removed: [] }
  s.upload = async (p) => { s.uploaded.push(p); return { error: null } }
  s.createSignedUrl = async (p, ttl) => ({ data: { signedUrl: `https://proj.supabase.co/storage/v1/object/sign/ig-staging/${p}?token=SIGNED_${ttl}` }, error: null })
  s.remove = async (ps) => { s.removed.push(...ps); return { error: null } }
  return s
}
const LIVE = { INSTAGRAM_PUBLISH_ENABLED: 'on', INSTAGRAM_ACCESS_TOKEN: TOKEN, INSTAGRAM_USER_ID: 'IGU1', SUPABASE_SERVICE_ROLE_KEY: SRK }
const run = (q, extra = {}) => runQueue({ queueDir: q, env: LIVE, now: NOW, log, ...extra, deps: { pendingDir, sleep: noSleep, ...(extra.deps ?? {}) } })

// 정상 게시
{
  const q = mkQueue('happy'); mkSet(q, 'set-a')
  const g = fakeFetch(); const st = fakeStorage()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: st } })
  const base = path.dirname(q)
  const result = JSON.parse(fs.readFileSync(path.join(base, 'done', 'set-a', 'result.json'), 'utf-8'))
  t('러너 정상: published · done/ 이동 · 큐 비움', [r.events.at(-1).action, fs.existsSync(path.join(q, 'set-a'))], ['published', false])
  t('result.json: media id·permalink', [result.media_id, result.permalink], ['M1', 'https://www.instagram.com/p/X/'])
  t('스토리지: 2장 올리고 2장 지움', [st.uploaded.length, st.removed.length], [2, 2])
  t('게시 전 한도 확인', g.calls[0], 'limit')
  t('state.json 기록', JSON.parse(fs.readFileSync(path.join(base, 'state.json'), 'utf-8')).log.length, 1)
}
// 승인 없음 → fetch 0회
{
  const q = mkQueue('noapprove'); mkSet(q, 's', { approve: false })
  const g = fakeFetch(); const st = fakeStorage()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: st } })
  t('승인 없음 → 건너뜀, fetch 0회, 업로드 0', [r.events[0].action, g.calls.length, st.uploaded.length], ['skip', 0, 0])
  const d = path.join(q, 's'); const p = JSON.parse(fs.readFileSync(path.join(d, 'post.json'), 'utf-8'))
  fs.writeFileSync(path.join(d, 'post.json'), JSON.stringify({ ...p, approved: true, approved_hash: 'x' }))
  const r2 = await run(q, { deps: { fetchImpl: g.f, storage: st } })
  t('approved=true 인데 approved_at 없음 → 건너뜀, fetch 0회', [r2.events[0].action, /approved_at/.test(r2.events[0].reason), g.calls.length], ['skip', true, 0])
}
// 승인 뒤 캡션·이미지 변경 → 무효
{
  const q = mkQueue('void'); const d1 = mkSet(q, 'cap'); const d2 = mkSet(q, 'img')
  const p = JSON.parse(fs.readFileSync(path.join(d1, 'post.json'), 'utf-8'))
  fs.writeFileSync(path.join(d1, 'post.json'), JSON.stringify({ ...p, caption: p.caption + '!' }))
  fs.writeFileSync(path.join(d2, '02.jpg'), jpeg('changed'))
  const g = fakeFetch()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: fakeStorage() } })
  t('캡션 변경·이미지 변경 → 둘 다 승인 무효로 건너뜀, fetch 0회', [r.events.map((e) => e.action), r.events.every((e) => /승인 무효/.test(e.reason)), g.calls.length], [['skip', 'skip'], true, 0])
  fs.writeFileSync(path.join(d2, '03.jpg'), jpeg('added'))
  t('이미지 추가도 무효', decide((await import('./instagram-publish.mjs')).readSet(d2), {}, NOW, LIVE).reason.includes('승인 무효'), true)
}
// 예약 시각
{
  const q = mkQueue('sched')
  mkSet(q, 'early', { scheduled: '2026-12-06T12:30:00+09:00' })
  mkSet(q, 'late', { scheduled: '2026-12-06T11:30:00+09:00' })
  const g = fakeFetch()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: fakeStorage() } })
  const ev = Object.fromEntries(r.events.map((e) => [e.set, e]))
  t('예약 전 → 건너뜀 / 35분 늦음 → failed expired', [ev.early.action, ev.late.action, ev.late.kind], ['skip', 'failed', 'expired'])
  const reason = fs.readFileSync(path.join(path.dirname(q), 'failed', 'late', 'reason.txt'), 'utf-8')
  t('만료 reason.txt + fetch 0회', [/^expired/.test(reason), g.calls.length], [true, 0])
  const pend = fs.readdirSync(pendingDir).map((f) => fs.readFileSync(path.join(pendingDir, f), 'utf-8')).find((s) => s.includes('"late"'))
  t('만료 → 상태 로그 대기 파일, 사람판단필요 false', /- 사람판단필요: false/.test(pend ?? ''), true)
  t('오프셋 없는 scheduled_at → reject', decide({ post: { approved: true, approved_at: '2026-12-05T00:00:00Z', approved_hash: approvalHash('c', []), caption: 'c', scheduled_at: '2026-12-06T12:00:00' }, images: [] }, {}, NOW, LIVE).action, 'reject')
}
// 간격·일일 상한
{
  const q = mkQueue('cap'); const d = mkSet(q, 's')
  const set = (await import('./instagram-publish.mjs')).readSet(d)
  const ago = (h) => new Date(NOW.getTime() - h * 3600_000).toISOString()
  t('직전 게시 1시간 전 → 4시간 간격 미달', decide(set, { last_published_at: ago(1), log: [{ published_at: ago(1) }] }, NOW, LIVE).reason.includes('4시간'), true)
  t('5시간 전 1건, 상한 기본 1 → 상한', decide(set, { last_published_at: ago(5), log: [{ published_at: ago(5) }] }, NOW, LIVE).reason.includes('상한 1'), true)
  t('상한 env 9 → 3 으로 고정', dailyCap({ INSTAGRAM_DAILY_CAP: '9' }), 3)
  t('상한 3, 24시간 내 2건 → 게시 가능', decide(set, { last_published_at: ago(5), log: [{ published_at: ago(5) }, { published_at: ago(10) }] }, NOW, { INSTAGRAM_DAILY_CAP: '3' }).action, 'publish')
  t('상한 3, 24시간 내 3건 → 상한', decide(set, { last_published_at: ago(5), log: [ago(5), ago(10), ago(20)].map((p) => ({ published_at: p })) }, NOW, { INSTAGRAM_DAILY_CAP: '3' }).action, 'skip')
}
// 킬스위치 off → dry-run 만
{
  const q = mkQueue('kill'); mkSet(q, 's', { post: { is_ai_generated: true } })
  const g = fakeFetch(); const st = fakeStorage()
  const before = logs.length
  const r = await run(q, { env: { ...LIVE, INSTAGRAM_PUBLISH_ENABLED: 'ON' }, deps: { fetchImpl: g.f, storage: st } })
  const out = logs.slice(before).join('\n')
  t("킬스위치 'ON'(정확히 on 아님) → dry-publish, fetch 0·업로드 0·세트 그대로", [r.events[0].action, g.calls.length, st.uploaded.length, fs.existsSync(path.join(q, 's'))], ['dry-publish', 0, 0, true])
  t('dry-run 출력에 media_publish·CAROUSEL·is_ai_generated·가린 토큰', [/media_publish/.test(out), /media_type=CAROUSEL/.test(out), /is_ai_generated=true/.test(out), /access_token=\*\*\*/.test(out)], [true, true, true, true])
  const r2 = await run(q, { dryRun: true, deps: { fetchImpl: g.f, storage: st } })
  t('--dry-run 은 on 이어도 네트워크 0', [r2.events[0].action, g.calls.length], ['dry-publish', 0])
}
// JPEG 판정
{
  t('PNG 확장자 → 거부', !!jpegProblem('a.png', jpeg('x')), true)
  t('.jpg 인데 매직 바이트 아님 → 거부', !!jpegProblem('a.jpg', Buffer.from('\x89PNG')), true)
  t('MPO → 거부', !!jpegProblem('a.jpg', Buffer.concat([jpeg('x'), Buffer.from('MPF\0', 'latin1')])), true)
  t('JPS 확장자 → 거부', !!jpegProblem('a.jps', jpeg('x')), true)
  t('정상 JPEG → 통과', jpegProblem('a.JPG', jpeg('x')), null)
  const q = mkQueue('png'); mkSet(q, 's', { images: { '01.jpg': jpeg('a'), '02.png': Buffer.from([0x89, 0x50, 0x4e, 0x47]) } })
  const g = fakeFetch()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: fakeStorage() } })
  t('승인됐어도 PNG 섞인 세트 → failed(content), fetch 0', [r.events[0].action, r.events[0].kind, r.events[0].needsHuman, g.calls.length], ['failed', 'content', false, 0])
  const q2 = mkQueue('one'); mkSet(q2, 's', { images: { '01.jpg': jpeg('a') } })
  const r2 = await run(q2, { deps: { fetchImpl: g.f, storage: fakeStorage() } })
  t('1장 세트 → failed(2장 이상 필요)', [r2.events[0].action, g.calls.length], ['failed', 0])
}
// 큐 폴더 없음 → 만들지 않는다
{
  const missing = path.join(tmp, 'nope', '_publish', 'queue')
  const r = await runQueue({ queueDir: missing, env: LIVE, now: NOW, log })
  t('queue missing → code 2, 폴더 안 만듦', [r.code, fs.existsSync(missing)], [2, false])
}
// 발행 실패: 인증 → 사람판단필요 true, 재시도 없음, 임시 이미지 삭제
{
  const q = mkQueue('authfail'); mkSet(q, 's')
  const g = fakeFetch({ child: [res(401, { error: { message: 'Invalid OAuth access token', code: 190 } })] })
  const st = fakeStorage()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: st } })
  t('토큰 오류 → failed auth, 사람판단필요 true', [r.events[0].action, r.events[0].kind, r.events[0].needsHuman], ['failed', 'auth', true])
  t('실패해도 임시 이미지 삭제', st.removed.length, 2)
  t('콘텐츠 오류는 사람판단필요 false', classifyFailure({ stage: 'child', httpStatus: 400, code: 9004, reason: 'image aspect ratio' }).needsHuman, false)
  t('API 5xx 한 번은 false, 24h 내 두 번째는 true(급증)', [classifyFailure({ httpStatus: 503, reason: 'x' }, 0).needsHuman, classifyFailure({ httpStatus: 503, reason: 'x' }, 1).needsHuman], [false, true])
  t('게시 여부 확인 불가 → true', classifyFailure({ mayHavePublished: true, reason: 'x' }).needsHuman, true)
}
// 한도 확인 불가 → 게시 안 함, 세트는 큐에 남김
{
  const q = mkQueue('limit'); mkSet(q, 's')
  const g = fakeFetch({ limit: [res(500, {})] }); const st = fakeStorage()
  const r = await run(q, { deps: { fetchImpl: g.f, storage: st } })
  t('한도 못 읽음 → code 1, 업로드 0, 세트 남음', [r.code, st.uploaded.length, fs.existsSync(path.join(q, 's'))], [1, 0, true])
}
// 토큰 갱신·env 치환
{
  t('replaceEnvLines: 바꾸고 덧붙이고 CRLF 유지', replaceEnvLines('A=1\r\nINSTAGRAM_ACCESS_TOKEN=old\r\n', { INSTAGRAM_ACCESS_TOKEN: 'new', B: '2' }), 'A=1\r\nINSTAGRAM_ACCESS_TOKEN=new\r\nB=2\r\n')
  const envFile = path.join(tmp, '.env.local'); fs.writeFileSync(envFile, `INSTAGRAM_USER_ID=IGU1\nINSTAGRAM_ACCESS_TOKEN=${TOKEN}\n`)
  const NEWTOK = 'FAKE_NEW_TOKEN_0987654321'
  const g = fakeFetch({ refresh: [res(200, { access_token: NEWTOK, expires_in: 5184000 })] })
  const before = logs.length
  const code = await refreshTokenCli({ env: { INSTAGRAM_ACCESS_TOKEN: TOKEN, INSTAGRAM_USER_ID: 'IGU1' }, envFile, now: NOW, log, fetchImpl: g.f })
  const out = logs.slice(before).join('\n')
  t('갱신: code 0 · "refreshed ok / N days left" · 새 토큰 출력 없음', [code, /^refreshed ok \/ \d+\.\d days left$/m.test(out), out.includes(NEWTOK)], [0, true, false])
  t('갱신: env 파일에 새 토큰 저장', fs.readFileSync(envFile, 'utf-8').includes(`INSTAGRAM_ACCESS_TOKEN=${NEWTOK}`), true)
  const g2 = fakeFetch()
  t('24시간 미만이면 갱신 시도 안 함', [await refreshTokenCli({ env: { INSTAGRAM_ACCESS_TOKEN: TOKEN, INSTAGRAM_USER_ID: 'u', INSTAGRAM_TOKEN_REFRESHED_AT: NOW.toISOString() }, envFile, now: NOW, log, fetchImpl: g2.f }), g2.calls.length], [0, 0])
}
// 24시간 성과
{
  const g = fakeFetch({ insights: [res(200, { data: [{ name: 'reach', values: [{ value: 120 }] }] }), res(200, { data: [{ name: 'saved', values: [{ value: 7 }] }] }), res(200, { data: [] }), res(400, { error: { message: 'unsupported metric' } }), res(200, { data: [{ values: [{ value: 30 }] }] })], fetch: [res(200, { comments_count: 3, like_count: 20 })] })
  const r = await fetchInsights24h(creds, 'M1', { fetchImpl: g.f })
  t('insights: 숫자 · 빈 응답 null · 오류 null(0 아님)', [r.metrics.reach, r.metrics.saved, r.metrics.comments, r.metrics.profile_visits, r.metrics.comments_count], [120, 7, null, null, 3])
  const q = path.join(tmp, 'happy', '_publish', 'queue')
  const g2 = fakeFetch()
  const early = await runInsights({ queueDir: q, env: LIVE, now: new Date(NOW.getTime() + 3600_000), log, deps: { fetchImpl: g2.f } })
  t('insights: 24시간 전엔 안 읽음', [early.written.length, g2.calls.length], [0, 0])
  const later = await runInsights({ queueDir: q, env: LIVE, now: new Date(NOW.getTime() + 25 * 3600_000), log, deps: { fetchImpl: g2.f } })
  const base = path.join(tmp, 'happy', '_publish')
  t('insights: 24시간 뒤 insights.json + jsonl 한 줄', [later.written, fs.existsSync(path.join(base, 'done', 'set-a', 'insights.json')), fs.readFileSync(path.join(base, 'insights-log.jsonl'), 'utf-8').trim().split('\n').length], [['set-a'], true, 1])
  const again = await runInsights({ queueDir: q, env: LIVE, now: new Date(NOW.getTime() + 26 * 3600_000), log, deps: { fetchImpl: g2.f } })
  t('insights: 두 번 읽지 않음', again.written.length, 0)
}

// ── Threads 미러
{
  const long = ['첫 문단이다. 둘째 문장이다.', '가'.repeat(500) + '.', '마지막 문단이다.', '#창업 #스타트업'].join('\n\n')
  t('변환: 해시태그 줄 제거', toThreadsText('본문이다.\n\n#a #b'), '본문이다.')
  t('변환: 상한 넘으면 마지막 문단부터 통째로', toThreadsText(long), '첫 문단이다. 둘째 문장이다.')
  t('변환: 한 문단이면 끝 문장부터, 중간 자르기 없음', toThreadsText('첫 문장이다. ' + '나'.repeat(499) + '.'), '첫 문장이다.')
  t('글자 수: 이모지는 UTF-8 바이트', threadsLength('a🙂'), 5)

  const TTOKEN = 'FAKE_THREADS_TOKEN_5555555555'
  const threadsCreds = { accessToken: TTOKEN, userId: 'TH1' }
  const wrap = (script = {}) => {
    const ig = fakeFetch(); const th = []; let n = 0
    const f = async (url, init) => {
      if (!url.startsWith('https://graph.threads.net')) return ig.f(url, init)
      const body = init?.body ? Object.fromEntries(init.body) : null
      const kind = url.includes('/threads_publish') && !url.includes('limit') ? 'publish' : url.includes('/insights') ? 'insights' : body ? (body.media_type === 'CAROUSEL' ? 'carousel' : 'child') : url.includes('fields=status') ? 'status' : 'fetch'
      th.push({ kind, body })
      if (script[kind]) return script[kind]
      if (kind === 'status') return res(200, { status: 'FINISHED' })
      if (kind === 'insights') return res(200, { data: [{ name: 'views', values: [{ value: 9 }] }] })
      if (kind === 'fetch') return res(200, { permalink: 'https://www.threads.com/@x/post/Y', timestamp: '2026-12-06T03:07:00+0000' })
      return res(200, { id: `t${++n}` })
    }
    return { f, th, ig }
  }
  const on = { ...LIVE, THREADS_MIRROR_ENABLED: 'on' }

  const q = mkQueue('mirror'); mkSet(q, 's', { caption: '본문이다.\n\n#창업 #사업' })
  const g = wrap(); const st = fakeStorage(); const waits = []
  const r = await runQueue({ queueDir: q, env: on, now: NOW, log, deps: { pendingDir, fetchImpl: g.f, storage: st, threadsCreds, sleep: async (ms) => { waits.push(ms) } } })
  const done = path.join(path.dirname(q), 'done', 's')
  const car = g.th.find((c) => c.kind === 'carousel')?.body
  t('미러: 인스타 뒤에 Threads, 1분 대기', [r.events.map((e) => e.action), waits.includes(60_000)], [['published', 'mirrored'], true])
  t('미러: 이미지 2장 같은 순서 · 본문 · 주제 태그', [g.th.filter((c) => c.kind === 'child').map((c) => /\/0\d\.jpg/.exec(c.body.image_url)[0]), car.text, car.topic_tag], [['/01.jpg', '/02.jpg'], '본문이다.', '창업'])
  t('미러: threads.txt·threads.json·state 기록', [fs.readFileSync(path.join(done, 'threads.txt'), 'utf-8'), JSON.parse(fs.readFileSync(path.join(done, 'threads.json'), 'utf-8')).permalink, JSON.parse(fs.readFileSync(path.join(path.dirname(q), 'state.json'), 'utf-8')).threads[0].status], ['본문이다.\n', 'https://www.threads.com/@x/post/Y', 'published'])
  t('미러: 임시 이미지 전부 삭제', [st.uploaded.length, st.removed.length], [4, 4])
  const ins = await runInsights({ queueDir: q, env: on, now: new Date(NOW.getTime() + 26 * 3600_000), log, deps: { fetchImpl: g.f, threadsCreds } })
  t('미러: 24시간 반응(없는 지표는 null)', [ins.threadsWritten, JSON.parse(fs.readFileSync(path.join(done, 'threads_insights.json'), 'utf-8')).metrics.likes], [['s'], null])

  const q2 = mkQueue('mirroroff'); mkSet(q2, 's')
  const g2 = wrap()
  await run(q2, { deps: { fetchImpl: g2.f, storage: fakeStorage(), threadsCreds } })
  t('플래그 없으면 Threads 호출 0', g2.th.length, 0)

  const q3 = mkQueue('igfail'); mkSet(q3, 's')
  const g3 = wrap()
  await runQueue({ queueDir: q3, env: on, now: NOW, log, deps: { pendingDir, sleep: noSleep, threadsCreds, storage: fakeStorage(), fetchImpl: async (u, i) => u.endsWith('/media') ? res(400, { error: { message: 'bad', code: 100 } }) : g3.f(u, i) } })
  t('인스타 실패면 Threads 호출 0', g3.th.length, 0)

  const q4 = mkQueue('thfail'); mkSet(q4, 's')
  const g4 = wrap({ publish: res(500, { error: { message: 'boom' } }) }); const pd = path.join(tmp, 'pend-th')
  const r4 = await runQueue({ queueDir: q4, env: on, now: NOW, log, deps: { pendingDir: pd, sleep: noSleep, threadsCreds, storage: fakeStorage(), fetchImpl: g4.f } })
  t('Threads 만 실패: 발행 1회(재시도 없음) · 인스타 done 유지 · 상태 unknown', [g4.th.filter((c) => c.kind === 'publish').length, fs.existsSync(path.join(path.dirname(q4), 'done', 's', 'result.json')), JSON.parse(fs.readFileSync(path.join(path.dirname(q4), 'done', 's', 'threads.json'), 'utf-8')).status, r4.code], [1, true, 'unknown', 0])
  t('Threads 실패 → 대기 로그 사람판단필요 true', /- 사람판단필요: true/.test(fs.readFileSync(path.join(pd, fs.readdirSync(pd)[0]), 'utf-8')), true)
  const base4 = logs.join('\n') + fs.readFileSync(path.join(path.dirname(q4), 'state.json'), 'utf-8')
  t('Threads 토큰 노출 없음', base4.includes(TTOKEN), false)

  const q5 = mkQueue('txt'); const d5 = mkSet(q5, 's'); const before = readSet(d5).images.length
  fs.writeFileSync(path.join(d5, 'threads.txt'), 'x')
  t('threads.txt 는 해시 대상 아님', [readSet(d5).images.length, decide(readSet(d5), { log: [] }, NOW, LIVE).action], [before, 'publish'])
}

// ── 비밀값 스캔: 출력 전부 + 임시 폴더의 모든 파일
{
  const files = []
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (!/\.(jpg|png|local)$/.test(e.name)) files.push(p) } }
  walk(tmp)
  const blob = logs.join('\n') + files.map((f) => fs.readFileSync(f, 'utf-8')).join('\n')
  t(`비밀값 없음(출력 ${logs.length}줄 · 파일 ${files.length}개)`, [blob.includes(TOKEN), blob.includes(SRK), /SIGNED_\d+/.test(blob)], [false, false, false])
}
fs.rmSync(tmp, { recursive: true, force: true })

console.log(`\n통과 ${pass}건${fail ? `, 실패 ${fail}건` : ''}`)
if (fail) { console.log('인스타 예약 발행기가 승인 없이 게시하거나, 맹목 재게시하거나, 비밀값을 흘린다.'); process.exit(1) }
console.log('인스타 예약 발행기 정상 — 승인 해시·±30분·간격·상한·킬스위치·JPEG·확인 뒤 재시도·비밀값 가림.')
