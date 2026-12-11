// 클라우드 발행기(lib/instagram/cloud.ts) + PC 러너의 클라우드 잠금 — 네트워크 없이.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { runCloud } from '../lib/instagram/cloud.ts'
import { sha256, approvalHash } from '../lib/instagram/rules.ts'
import { runQueue } from './instagram-publish.mjs'

let n = 0
const ok = async (name, fn) => { await fn(); n++ }
const NOW = new Date('2026-12-12T03:05:00Z') // 12:05 KST
const DUE = '2026-12-12T12:00:00+09:00'
const jpeg = (t) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from(`jpeg-${t}`)])
const BUFS = [jpeg(1), jpeg(2)]
const noSleep = async () => {}
const res = (status, body) => ({ ok: status < 400, status, json: async () => body })

function fakeApi({ recent = [], publishStatus = 200, recentStatus = 200 } = {}) {
  const calls = []
  const f = async (url, init) => {
    const u = new URL(url); calls.push(`${init?.method ?? 'GET'} ${u.host}${u.pathname}`)
    if (u.pathname.endsWith('/content_publishing_limit')) return res(200, { data: [{ quota_usage: 0, config: { quota_total: 50 } }] })
    if (u.pathname.endsWith('_publish')) return publishStatus === 200 ? res(200, { id: 'M1' }) : res(publishStatus, { error: { message: 'nope', code: 100 } })
    if (init?.method === 'POST') return res(200, { id: `C${calls.length}` })
    if (u.pathname.endsWith('/media') && u.searchParams.get('fields') === 'timestamp') return res(recentStatus, { data: recent.map((t) => ({ timestamp: t })) })
    return res(200, { status_code: 'FINISHED', status: 'FINISHED', permalink: 'https://x/p/1', timestamp: NOW.toISOString(), username: 'solution_arch_' })
  }
  return { f, calls, published: () => calls.filter((c) => c.endsWith('media_publish') || c.endsWith('threads_publish')).length }
}
const row = (over = {}) => ({
  id: 'r1', set_name: 's1', caption: '캡션', images: [{ name: '01.jpg', path: 'q/01.jpg' }, { name: '02.jpg', path: 'q/02.jpg' }],
  approved_at: '2026-12-11T00:00:00Z', approved_hash: approvalHash('캡션', BUFS.map(sha256)), scheduled_at: DUE, is_ai_generated: false,
  status: 'queued', runner: null, media_id: null, permalink: null, published_at: null, threads_status: null, updated_at: NOW.toISOString(), ...over,
})
function memStore(rows) {
  const removed = []
  return {
    rows, removed,
    active: async () => rows.filter((r) => ['queued', 'processing'].includes(r.status) || (r.status === 'done' && !r.threads_status)).map((r) => ({ ...r })),
    claim: async (id, where, patch) => { const r = rows.find((x) => x.id === id); if (!Object.entries(where).every(([k, v]) => r[k] === v)) return false; Object.assign(r, patch); return true },
    update: async (id, patch) => { Object.assign(rows.find((x) => x.id === id), patch) },
    download: async (p) => BUFS[p.endsWith('01.jpg') ? 0 : 1],
    signedUrl: async (p) => `https://signed.example/${p}`,
    remove: async (paths) => { removed.push(...paths) },
  }
}
const ON = { INSTAGRAM_CLOUD_PUBLISH_ENABLED: 'on', INSTAGRAM_DAILY_CAP: '3' }
async function go(rows, { api = fakeApi(), env = ON, now = NOW, store = memStore(rows) } = {}) {
  const notes = []
  const out = await runCloud({ store, env, now, fetchImpl: api.f, sleep: noSleep, igCreds: { accessToken: 'T', userId: 'U' }, threadsCreds: async () => ({ accessToken: 'TT', userId: 'TU' }), notify: async (x) => { notes.push(x) } })
  return { out, api, store, notes }
}

await ok('꺼져 있으면 아무것도 안 쓴다', async () => {
  const r = [row()]; const g = await go(r, { env: {} })
  assert.equal(r[0].status, 'queued'); assert.equal(g.api.published(), 0)
})
await ok('예약 시각에 1회 게시, 다음 실행은 다시 올리지 않는다', async () => {
  const r = [row()]; const g = await go(r)
  assert.equal(r[0].status, 'done'); assert.equal(r[0].media_id, 'M1'); assert.equal(g.api.published(), 1); assert.equal(g.store.removed.length, 2)
  const g2 = await go(r, { api: g.api }); assert.equal(g2.api.published(), 1)
})
await ok('30분 초과 = 만료 + 알림', async () => {
  const r = [row()]; const g = await go(r, { now: new Date('2026-12-12T03:31:00Z') })
  assert.equal(r[0].status, 'expired'); assert.equal(g.api.published(), 0); assert.equal(g.notes.length, 1)
})
await ok('4시간 간격·하루 3건은 계정 게시물로 센다', async () => {
  for (const recent of [['2026-12-12T00:00:00Z'], ['2026-12-11T20:00:00Z', '2026-12-11T14:00:00Z', '2026-12-11T09:00:00Z']]) {
    const r = [row()]; const g = await go(r, { api: fakeApi({ recent }) })
    assert.equal(r[0].status, 'queued'); assert.equal(g.api.published(), 0)
  }
})
await ok('최근 게시물을 못 읽으면 게시하지 않는다', async () => {
  const r = [row()]; const g = await go(r, { api: fakeApi({ recentStatus: 500 }) })
  assert.equal(r[0].status, 'queued'); assert.equal(g.api.published(), 0)
})
await ok('다른 러너가 먼저 잠그면 게시하지 않는다', async () => {
  const r = [row()]; const store = memStore(r); const claim = store.claim
  store.claim = async (id, where, patch) => (patch.status === 'processing' ? false : claim(id, where, patch))
  const g = await go(r, { store }); assert.equal(g.api.published(), 0)
})
await ok('승인 뒤 바뀐 내용은 실패', async () => {
  const r = [row({ caption: '바뀜' })]; const g = await go(r)
  assert.equal(r[0].status, 'failed'); assert.equal(g.api.published(), 0)
})
await ok('게시 실패는 재시도 없음 + 알림', async () => {
  const r = [row()]; const g = await go(r, { api: fakeApi({ publishStatus: 400 }) })
  assert.equal(r[0].status, 'failed'); assert.equal(g.api.published(), 1); assert.equal(g.notes[0].needsHuman, true)
  await go(r, { api: g.api }); assert.equal(g.api.published(), 1)
})
await ok('멈춘 processing 은 실패 처리, 다시 올리지 않는다', async () => {
  const r = [row({ status: 'processing', updated_at: '2026-12-12T02:00:00Z' })]; const g = await go(r)
  assert.equal(r[0].status, 'failed'); assert.equal(g.api.published(), 0)
})
await ok('Threads 미러: 1분 뒤 1회, 이미지 삭제', async () => {
  const r = [row({ status: 'done', published_at: '2026-12-12T03:00:00Z' })]; const env = { ...ON, THREADS_MIRROR_ENABLED: 'on' }
  const g = await go(r, { env })
  assert.equal(r[0].threads_status, 'published'); assert.equal(g.api.published(), 1); assert.equal(g.store.removed.length, 2)
  await go(r, { env, api: g.api }); assert.equal(g.api.published(), 1)
})

// PC 러너 쪽: cloud.json 이 있으면 클라우드 담당.
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'igc-'))
function pcQueue(mark = true) {
  const q = fs.mkdtempSync(path.join(tmp, 'q-')) + '/queue'
  const d = path.join(q, 's1'); fs.mkdirSync(d, { recursive: true })
  BUFS.forEach((b, i) => fs.writeFileSync(path.join(d, `0${i + 1}.jpg`), b))
  fs.writeFileSync(path.join(d, 'post.json'), JSON.stringify({ caption: '캡션', scheduled_at: DUE, approved: true, approved_at: '2026-12-11T00:00:00Z', approved_hash: approvalHash('캡션', BUFS.map(sha256)) }))
  if (mark) fs.writeFileSync(path.join(d, 'cloud.json'), JSON.stringify({ id: 'r1' }))
  return { q, d }
}
const pcEnv = { INSTAGRAM_PUBLISH_ENABLED: 'on', INSTAGRAM_CLOUD_UPLOAD: 'on', INSTAGRAM_ACCESS_TOKEN: 'T', INSTAGRAM_USER_ID: 'U', INSTAGRAM_TOKEN_EXPIRES_AT: '2027-02-09T00:00:00Z' }
const cloudFake = (status, claimed = true) => { const log = []; return { log, find: async () => (status ? { id: 'r1', status } : null), claim: async () => { log.push('claim'); return claimed }, settle: async (id, p) => { log.push(p.status) }, upload: async () => { log.push('upload'); return 'r9' } } }
const pc = async (q, cloud, now, api = fakeApi()) => {
  await runQueue({ queueDir: q, env: pcEnv, now, log: () => {}, deps: { cloud, fetchImpl: api.f, sleep: noSleep, pendingDir: path.join(tmp, 'pending'), storage: { upload: async () => ({ error: null }), createSignedUrl: async (p) => ({ data: { signedUrl: `https://signed.example/${p}` }, error: null }), remove: async () => ({ error: null }) } } })
  return api
}
await ok('PC: 예약 +10분 전에는 손대지 않는다', async () => {
  const { q } = pcQueue(); const c = cloudFake('queued'); const a = await pc(q, c, NOW)
  assert.equal(a.published(), 0); assert.deepEqual(c.log, [])
})
await ok('PC: 클라우드가 처리 중이거나 잠금을 놓치면 게시하지 않는다', async () => {
  for (const c of [cloudFake('processing'), cloudFake('queued', false)]) {
    const { q } = pcQueue(); const a = await pc(q, c, new Date('2026-12-12T03:12:00Z'))
    assert.equal(a.published(), 0)
  }
})
await ok('PC: 10분째 안 집으면 잠그고 예비 게시, 행을 done 으로', async () => {
  const { q } = pcQueue(); const c = cloudFake('queued'); const a = await pc(q, c, new Date('2026-12-12T03:12:00Z'))
  assert.equal(a.published(), 1); assert.deepEqual(c.log, ['claim', 'done'])
})
await ok('PC: 예약 전 승인 세트는 업로드하고 표시한다', async () => {
  const { q, d } = pcQueue(false); const c = cloudFake('queued'); await pc(q, c, new Date('2026-12-12T01:00:00Z'))
  assert.deepEqual(c.log, ['upload']); assert.ok(fs.existsSync(path.join(d, 'cloud.json')))
})
await ok('PC: 계정에 4시간 안 게시물이 있으면 예비 게시하지 않고 잠그지도 않는다', async () => {
  const { q } = pcQueue(); const c = cloudFake('queued'); const a = await pc(q, c, new Date('2026-12-12T03:12:00Z'), fakeApi({ recent: ['2026-12-12T01:00:00Z'] }))
  assert.equal(a.published(), 0); assert.deepEqual(c.log, [])
})
await ok('PC: 업로드 실패 — 행이 없으면 표시 제거, 있으면 유지', async () => {
  for (const [status, kept] of [[null, false], ['queued', true]]) {
    const { q, d } = pcQueue(false); const c = cloudFake(status); c.upload = async () => { throw new Error('timeout') }
    const a = await pc(q, c, new Date('2026-12-12T01:00:00Z'))
    assert.equal(a.published(), 0); assert.equal(fs.existsSync(path.join(d, 'cloud.json')), kept)
  }
})
await ok('이미지를 못 읽는 행은 실패 처리하고 다음 행을 막지 않는다', async () => {
  const r = [row(), row({ id: 'r2', set_name: 's2', images: [{ name: '01.jpg', path: 'p/01.jpg' }, { name: '02.jpg', path: 'p/02.jpg' }] })]
  const store = memStore(r); const dl = store.download
  store.download = async (p) => { if (p.startsWith('q/')) throw new Error('not found'); return dl(p) }
  const g = await go(r, { store })
  assert.equal(r[0].status, 'failed'); assert.equal(r[1].status, 'done'); assert.equal(g.api.published(), 1)
})
fs.rmSync(tmp, { recursive: true, force: true })
console.log(`통과 ${n}건`)
