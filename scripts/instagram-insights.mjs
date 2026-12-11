#!/usr/bin/env node
// Instagram 게시 24시간 뒤 성과 수집 — done/<세트>/result.json 중 게시 24시간이 지났고 insights.json 이 없는 것만
// 지표(reach·saved·comments·profile_visits·total_interactions + comments_count·like_count)를 읽어
// insights.json 을 옆에 쓰고 _publish/insights-log.jsonl 에 한 줄 덧붙인다. 읽기 전용 API 다(게시 없음).
// 토큰은 scripts/instagram-publish.mjs 의 loadCreds 를 쓴다(토큰을 읽는 파일은 그쪽 하나). 권한 instagram_business_manage_insights 필요.
// 못 읽은 지표는 null + errors 에 사유 — 0 으로 접지 않는다(§7.1).
//
//   node scripts/instagram-insights.mjs [--queue <큐 경로>] [--dry-run]

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { fetchInsights24h } from '../lib/instagram/publish.ts'
import { fetchPostInsights } from '../lib/threads/publish.ts'
import { loadCreds, loadThreadsCreds, publishDirs, makeMask, DEFAULT_QUEUE } from './instagram-publish.mjs'

export async function runInsights({ queueDir, env = process.env, now = new Date(), dryRun = false, log = console.log, deps = {} }) {
  const out = (s) => log(makeMask([env.INSTAGRAM_ACCESS_TOKEN])(s))
  const dirs = publishDirs(queueDir)
  if (!fs.existsSync(dirs.done)) { out(`done 폴더 없음: ${dirs.done} — 할 일 없음`); return { code: 0, written: [] } }
  const creds = loadCreds(env)
  if (!dryRun && !creds) { out('INSTAGRAM_USER_ID / INSTAGRAM_ACCESS_TOKEN 없음'); return { code: 1, written: [] } }
  const written = []
  let failed = 0
  for (const name of fs.readdirSync(dirs.done).sort()) {
    const dir = path.join(dirs.done, name)
    const resFile = path.join(dir, 'result.json')
    if (!fs.existsSync(resFile) || fs.existsSync(path.join(dir, 'insights.json'))) continue
    const res = JSON.parse(fs.readFileSync(resFile, 'utf-8'))
    if (!res.media_id) { out(`· ${name}: media_id 없음 — 건너뜀(게시는 확인됐으나 id 미확보)`); continue }
    if (now.getTime() - Date.parse(res.published_at) < 24 * 3600_000) continue
    if (dryRun) { out(`[dry-run] ${name}: GET /${res.media_id}/insights (지표별) + fields=comments_count,like_count`); continue }
    const { metrics, errors } = await fetchInsights24h(creds, res.media_id, { fetchImpl: deps.fetchImpl })
    if (Object.values(metrics).every((v) => v === null)) failed++
    const row = { set: res.set ?? name, media_id: res.media_id, permalink: res.permalink ?? null, published_at: res.published_at, fetched_at: now.toISOString(), metrics, errors }
    fs.writeFileSync(path.join(dir, 'insights.json'), JSON.stringify(row, null, 2) + '\n', 'utf-8')
    fs.appendFileSync(dirs.insightsLog, JSON.stringify(row) + '\n', 'utf-8')
    written.push(name)
    out(`✓ ${name}: ${Object.entries(metrics).map(([k, v]) => `${k}=${v ?? 'null'}`).join(' ')}`)
  }
  // Threads 미러분 — done/<세트>/threads.json 이 published 이고 24시간이 지났으면 threads_insights.json 한 번.
  const threadsWritten = []
  let tc = deps.threadsCreds
  for (const name of fs.readdirSync(dirs.done).sort()) {
    const dir = path.join(dirs.done, name)
    const tf = path.join(dir, 'threads.json')
    if (!fs.existsSync(tf) || fs.existsSync(path.join(dir, 'threads_insights.json'))) continue
    const th = JSON.parse(fs.readFileSync(tf, 'utf-8'))
    if (th.status !== 'published' || now.getTime() - Date.parse(th.published_at) < 24 * 3600_000) continue
    if (dryRun) { out(`[dry-run] ${name}: GET threads /${th.media_id}/insights`); continue }
    try {
      tc ??= await loadThreadsCreds(env)
      const { metrics, error } = await fetchPostInsights(tc, th.media_id, { fetchImpl: deps.fetchImpl })
      if (error) { failed++; out(`· ${name}: Threads 반응 읽기 실패 — ${makeMask([tc.accessToken])(error)}`); continue }
      const row = { platform: 'threads', set: name, media_id: th.media_id, permalink: th.permalink ?? null, published_at: th.published_at, fetched_at: now.toISOString(), metrics }
      fs.writeFileSync(path.join(dir, 'threads_insights.json'), JSON.stringify(row, null, 2) + '\n', 'utf-8')
      fs.appendFileSync(dirs.insightsLog, JSON.stringify(row) + '\n', 'utf-8')
      threadsWritten.push(name)
      out(`✓ ${name} (Threads): ${Object.entries(metrics).map(([k, v]) => `${k}=${v ?? 'null'}`).join(' ')}`)
    } catch (e) { failed++; out(`· ${name}: Threads 반응 읽기 실패 — ${makeMask([tc?.accessToken])(e.message)}`) }
  }
  return { code: failed ? 1 : 0, written, threadsWritten }
}

const isMain = () => { try { return !!process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url)) } catch { return false } }
if (isMain()) {
  const { values: v } = parseArgs({ options: { queue: { type: 'string' }, 'dry-run': { type: 'boolean' } } })
  const envFile = process.env.INSTAGRAM_ENV_FILE || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '.env.local')
  if (fs.existsSync(envFile)) process.loadEnvFile(envFile)
  const r = await runInsights({ queueDir: v.queue || process.env.INSTAGRAM_QUEUE_DIR || DEFAULT_QUEUE, dryRun: v['dry-run'] === true })
  process.exitCode = r.code
}
