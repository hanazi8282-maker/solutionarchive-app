#!/usr/bin/env node
// v71fd 단계 H: 새 소스 원문 수집(증분). 원문은 ~/sa-private/ground/<source>/ 에만 쓴다 — 공개 리포·DB 에 쓰지 않는다.
// 카드화는 이 스크립트가 하지 않는다(단계 C·D 추출기가 이 폴더를 읽는다).
//
// 규칙(지시서 v71fd §10, 남헌 12/15 결정):
//  - 로그인·유료 벽·캡차·봇 차단은 넘지 않는다. 챌린지 페이지가 한 번이라도 보이면 그 소스는 즉시 멈춘다.
//  - 한 호스트에 2.5초에 1회 이하(MIN_GAP_MS). 403/429 누적 3회면 그 소스 멈춤 + _blocked.json 기록.
//  - 공식 API·RSS·사이트맵 우선. robots/약관 사실은 SOURCES[].legal 에 원문 한 줄로 남긴다(보고표의 근거).
//  - 유료 글은 서버가 공개로 내준 앞부분만 저장하고 tier=teaser 로 표시한다.
//
// 사용: node scripts/collect-ground-v71fd.mjs --source <name> [--max N]
//       node scripts/collect-ground-v71fd.mjs --list
//       node scripts/collect-ground-v71fd.mjs --selftest
import { mkdir, writeFile, readFile, appendFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const GROUND = process.env.GROUND_DIR || path.join(os.homedir(), 'sa-private', 'ground')
const UA = 'Mozilla/5.0 (research-inventory)'
const MIN_GAP_MS = 2500
const arg = (k, d = null) => { const i = process.argv.indexOf(`--${k}`); return i >= 0 ? process.argv[i + 1] : d }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// ---------- 빈자리 버킷(지시서 §10.1: 전환·가격 / 환불·응대 / 매출 전 / 차이 불명) ----------
// 문서 단위 키워드 태그일 뿐이다 — 문제 종류 5분류(단계 B)의 대체가 아니다. 수집 순서·필터에만 쓴다.
export const GAP = {
  pricing_conversion: /pric|paywall|paid user|paying|convert|conversion|free trial|freemium|upgrade|checkout|subscription|mrr|monetiz|가격|요금|유료|결제|전환율|구독|수익화|料金|価格|課金|有料|マネタイズ|収益|サブスク|定价|付费|收费|转化|订阅|变现|盈利/i,
  refund_support: /refund|chargeback|churn|cancel|support ticket|customer support|complain|환불|해지|이탈|고객\s?응대|返金|解約|問い合わせ|退款|流失|客服|投诉/i,
  pre_revenue: /first (customer|user|sale|dollar|paying)|\$0|zero revenue|pre-?revenue|launch|mvp|validat|no users|첫 (고객|매출|유저|사용자)|출시|런칭|검증|初売上|初めての|リリース|ローンチ|第一个(用户|客户)|上线|冷启动|0到1/i,
  differentiation: /competitor|competition|position|niche|differentiat|commodit|경쟁|포지셔닝|차별|니치|競合|差別化|ニッチ|竞品|竞争|差异化|细分/i,
  retrospective: /lesson|post-?mortem|retro|fail|shut ?down|what i learned|회고|실패|종료|폐업|접었|振り返り|失敗|撤退|反省|复盘|失败|总结|关停/i,
}
export function gapTags(text) {
  return Object.entries(GAP).filter(([, re]) => re.test(text)).map(([k]) => k)
}
const GAP_ANY = new RegExp(Object.values(GAP).map((r) => r.source).join('|'), 'i')

// ---------- 공통 ----------
export function htmlToText(html) {
  return String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|div|h[1-6]|li|blockquote)>/gi, '\n\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
}
const CHALLENGE = /Just a moment\.\.\.|cf-chl|captcha|AliyunCaptcha|Access Denied|are you a robot/i

class Blocked extends Error {}
const lastHit = new Map()
let blocks = 0
let netFails = 0
async function get(url, { json = false, method = 'GET', body = null, headers = {} } = {}) {
  const host = new URL(url).host
  const wait = (lastHit.get(host) || 0) + MIN_GAP_MS - Date.now()
  if (wait > 0) await sleep(wait)
  lastHit.set(host, Date.now())
  // 네트워크 끊김(ECONNRESET 등)은 차단 신호가 아니다: 10초 뒤 한 번만 다시, 또 실패하면 그 글은 failed. 연속 5번이면 실행을 멈춘다.
  let res, text
  for (let attempt = 0; ; attempt++) {
    try { res = await fetch(url, { method, body, headers: { 'User-Agent': UA, ...headers }, redirect: 'follow' }); text = await res.text(); netFails = 0; break } catch (e) {
      if (attempt === 0) { await sleep(10000); continue }
      if (++netFails >= 5) throw new Blocked(`network x5 ${e.cause?.code || e.message} ${url}`)
      return null
    }
  }
  if (res.status === 403 || res.status === 429 || res.status === 412) {
    blocks++
    if (blocks >= 3 || CHALLENGE.test(text)) throw new Blocked(`${res.status} ${url}`)
    return null
  }
  if (!res.ok) return null
  if (!json && CHALLENGE.test(text.slice(0, 3000)) && /<title>[^<]*(moment|captcha|denied)/i.test(text)) throw new Blocked(`challenge ${url}`)
  return json ? JSON.parse(text) : text
}
// <url> 안의 태그 순서는 사이트마다 다르다(IH 는 lastmod 가 loc 앞) — 블록 단위로 따로 읽는다.
const locs = (xml) => [...String(xml || '').matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
  url: ((m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1] || '').trim(), lastmod: (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || '',
})).filter((x) => x.url)
const byNewest = (a, b) => (b.lastmod || '').localeCompare(a.lastmod || '')
const between = (html, startRe, endRe) => {
  const i = html.search(startRe); if (i < 0) return ''
  const rest = html.slice(i); const j = rest.slice(1).search(endRe)
  return j < 0 ? rest : rest.slice(0, j + 1)
}
const metaContent = (html, prop) => (html.match(new RegExp(`<meta[^>]+(?:property|name)="${prop}"[^>]+content="([^"]*)"`, 'i')) || [])[1] || ''

// ---------- 소스 ----------
// 각 소스: legal(보고표 근거, 원문 한 줄), items(state) = 새 글을 하나씩 내는 async generator.
export const SOURCES = {
  disquiet: {
    lang: 'ko', defaultMax: 600,
    legal: { robots: 'User-agent: * Allow: / · Content-Signal: search=yes,ai-train=no,use=reference · ClaudeBot Disallow: /', tos: '회사의 사전 허락 없이 자동화된 수단(매크로·스크래퍼 등)으로 가입·로그인·게시·수집하는 등 서비스 제공 취지에 부합하지 않는 행위 (relate.kr 통합약관 금지행위)' },
    async *items(seen) {
      const list = locs(await get('https://disquiet.io/sitemap/articles.xml')).sort(byNewest)
      for (const { url, lastmod } of list) {
        const id = url.split('/').pop(); if (seen[id]) continue
        const html = await get(url); if (!html) { yield { id, failed: true }; continue }
        const body = htmlToText(between(html, /class="[^"]*disquiet-prose/, /id="comments_list"|<\/article>|<footer/))
        yield { id, url, title: metaContent(html, 'og:title') || (html.match(/<title>([^<]*)/) || [])[1], date: lastmod.slice(0, 10), body }
      }
    },
  },
  indiehackers: {
    lang: 'en', defaultMax: 600,
    legal: { robots: 'User-agent: * Disallow: /api/, /sign-in … (/post/ 허용) · ClaudeBot·GPTBot 등 AI 봇 Disallow: /', tos: '/terms 는 우리 UA 에 403(확인 불가). 기존 기록(2026-09-30): "you won\'t use, copy, reproduce … or otherwise exploit for any purpose any Content not owned by you … without the prior consent of the owner"' },
    async *items(seen) {
      let list = []
      for (const n of [3, 2, 1]) list.push(...locs(await get(`https://www.indiehackers.com/sitemaps/ih-sitemap-${n}.xml`)))
      // 사이트맵에 제목이 없어 slug 로 빈자리 키워드를 먼저 거른다(요청 수 절약).
      list = list.filter((x) => /\/post\//.test(x.url) && GAP_ANY.test(x.url.replace(/[-/]/g, ' '))).sort(byNewest)
      for (const { url, lastmod } of list) {
        const id = url.split('/').pop(); if (seen[id]) continue
        const html = await get(url); if (!html) { yield { id, failed: true }; continue }
        const paywalled = /post-page--paywalled|id="pw-cta"/.test(html)
        const body = htmlToText(between(html, /class="post-page__content/, /class="post-page__actions|id="pw-cta"/))
        yield { id, url, title: metaContent(html, 'og:title') || (html.match(/<title>([^<]*)/) || [])[1], date: lastmod.slice(0, 10), body, tier: paywalled ? 'teaser' : 'free' }
      }
    },
  },
  zenn: {
    lang: 'ja', defaultMax: 400,
    legal: { robots: 'User-agent: * Disallow: /search (API 경로 금지 없음)', tos: '자동 수집 금지 문장 없음. 관련 조항은 "スパムとみなされる行為（機械により自動生成された文章の投稿…）" 뿐(게시 쪽)' },
    async *items(seen) {
      for (const topic of ['個人開発']) {
        for (let page = 1; page <= 40; page++) {
          const r = await get(`https://zenn.dev/api/articles?topicname=${encodeURIComponent(topic)}&order=latest&page=${page}`, { json: true })
          const arts = r?.articles || []; if (!arts.length) break
          for (const a of arts) {
            const id = `${a.user?.username}-${a.slug}`; if (seen[id] || !GAP_ANY.test(a.title)) continue
            const d = await get(`https://zenn.dev/api/articles/${a.slug}`, { json: true })
            if (!d?.article) { yield { id, failed: true }; continue }
            yield { id, url: `https://zenn.dev${a.path}`, title: a.title, date: (a.published_at || '').slice(0, 10), body: htmlToText(d.article.body_html), tier: d.article.price ? 'teaser' : 'free' }
          }
          if (!r.next_page) break
        }
      }
    },
  },
  appmarketinglabo: {
    lang: 'ja', defaultMax: 3000,
    legal: { robots: 'User-agent: * Disallow: /wp-admin/ (WP REST 허용)', tos: '약관·개인정보 페이지 미발견(/privacy-policy/ 404) — 자동 수집 관련 문장 확인 안 됨' },
    async *items(seen) {
      for (let page = 1; page <= 60; page++) {
        const r = await get(`https://appmarketinglabo.net/wp-json/wp/v2/posts?per_page=100&page=${page}&_fields=id,date,link,title,content`, { json: true })
        if (!Array.isArray(r) || !r.length) break
        for (const p of r) {
          const id = String(p.id); if (seen[id]) continue
          yield { id, url: p.link, title: htmlToText(p.title?.rendered), date: (p.date || '').slice(0, 10), body: htmlToText(p.content?.rendered) }
        }
      }
    },
  },
  v2ex: {
    lang: 'zh', defaultMax: 400,
    legal: { robots: 'User-agent: * Disallow: /backstage/, /signin, /signout, /settings (API 허용)', tos: '/about 에 자동 수집 금지 문장 없음. 공식 API v1(무인증) 사용' },
    async *items(seen) {
      for (let p = 1; p <= 30; p++) {
        const r = await get(`https://www.v2ex.com/api/topics/show.json?node_name=create&p=${p}`, { json: true })
        if (!Array.isArray(r) || !r.length) break
        let fresh = 0
        for (const t of r) {
          const id = String(t.id); if (seen[id]) continue; fresh++
          if (!GAP_ANY.test(`${t.title} ${t.content}`)) { yield { id, filtered: true }; continue }
          yield { id, url: t.url, title: t.title, date: new Date(t.created * 1000).toISOString().slice(0, 10), body: t.content || '' }
        }
        if (!fresh && p > 1) break
      }
    },
  },
  w2solo: {
    lang: 'zh', defaultMax: 300,
    legal: { robots: 'user-agent: * Disallow: /cable', tos: '약관 페이지(/about) 404 — 자동 수집 관련 문장 확인 안 됨' },
    async *items(seen) {
      for (const node of ['node32', 'node61', 'node40', 'node44']) { // 创业日记·心得总结·产品手记·产品出海
        for (let page = 1; page <= 15; page++) {
          const html = await get(`https://w2solo.com/topics/${node}?page=${page}`); if (!html) break
          const ids = [...new Set([...html.matchAll(/href="\/topics\/(\d+)"/g)].map((m) => m[1]))]
          if (!ids.length) break
          for (const id of ids) {
            if (seen[id]) continue
            const t = await get(`https://w2solo.com/topics/${id}`); if (!t) { yield { id, failed: true }; continue }
            const title = ((t.match(/<title>([^<]*)/) || [])[1] || '').replace(/ · w2solo.*$/, '')
            const date = (t.match(/datetime="(\d{4}-\d{2}-\d{2})/) || [])[1] || ''
            yield { id, url: `https://w2solo.com/topics/${id}`, title, date, body: htmlToText(between(t, /class="card-body markdown/, /class="card-footer|id="replies"|class="reply/)), meta: { node } }
          }
        }
      }
    },
  },
  devto: {
    lang: 'en', defaultMax: 400,
    legal: { robots: 'User-agent: * Disallow: /search?q=, /admin/, /mod/ … (/api/articles 허용)', tos: '기존 기록(2026-09-30) §2: "for personal, non-commercial transitory viewing only … you may not: modify or copy the materials; use the materials for any commercial purpose"' },
    async *items(seen) {
      for (const tag of ['retrospective', 'indiehackers', 'buildinpublic', 'startup', 'saas', 'sideprojects']) {
        for (let page = 1; page <= 3; page++) {
          const r = await get(`https://dev.to/api/articles?tag=${tag}&per_page=100&page=${page}`, { json: true })
          if (!Array.isArray(r) || !r.length) break
          for (const a of r) {
            const id = String(a.id); if (seen[id]) continue
            if (!GAP_ANY.test(`${a.title} ${a.description}`)) { yield { id, filtered: true }; continue }
            const d = await get(`https://dev.to/api/articles/${a.id}`, { json: true })
            if (!d) { yield { id, failed: true }; continue }
            yield { id, url: a.url, title: a.title, date: (a.published_at || '').slice(0, 10), body: d.body_markdown || '', meta: { tag } }
          }
        }
      }
    },
  },
  medium: {
    lang: 'en', defaultMax: 300,
    legal: { robots: 'User-Agent: * Disallow: /m/, /me/, /search?q= … (/feed/ 금지 없음) · ClaudeBot·GPTBot 등 Disallow: /', tos: '약관 페이지(policy.medium.com) 우리 UA 에 403 — 원문 확인 불가' },
    async *items(seen) {
      for (const tag of ['startup-lessons', 'startup-lessons-learned', 'indie-hackers', 'saas', 'bootstrapping', 'pricing-strategy', 'startup-failure', 'side-project', 'product-market-fit', 'saas-marketing']) {
        const xml = await get(`https://medium.com/feed/tag/${tag}`); if (!xml) continue
        // 태그 RSS 는 한 줄 요약뿐이다 → 제목으로 거른 뒤 글 페이지(서버 렌더 <article>)를 받는다.
        // 회원 전용 글은 서버가 내준 앞부분만 teaser 로 저장한다(로그인 안 함).
        for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
          const it = m[1]
          const cdata = (re) => ((it.match(re) || [])[1] || '').replace(/^<!\[CDATA\[|\]\]>$/g, '')
          const link = cdata(/<link>([^<]*)/).split('?')[0]
          const id = link.split('-').pop(); if (!id || seen[id]) continue
          const title = cdata(/<title>([\s\S]*?)<\/title>/)
          if (!GAP_ANY.test(title)) { yield { id, filtered: true }; continue }
          const html = await get(link); if (!html) { yield { id, failed: true }; continue }
          const body = htmlToText(between(html, /<article/, /<\/article>/))
          yield { id, url: link, title, date: new Date(cdata(/<pubDate>([^<]*)/)).toISOString().slice(0, 10), body, tier: /Member-only story/i.test(html) ? 'teaser' : 'free', meta: { tag } }
        }
      }
    },
  },
  // hashnode: gql.hashnode.com 이 2026-12-15 실측 301 → hashnode.com/announcements/graphql-api (공식 API 경로 없음). 약관도 "Use the API to collect or harvest data from publications you do not own" 금지. 미수집.
  goodui: {
    lang: 'en', defaultMax: 200,
    legal: { robots: 'User-agent: * Allow: / (Disallow /admin/, /account/ …)', tos: '"use any automated means (including bots, scrapers, crawlers, or scripts) to access, collect, or download GoodUI Data" 금지 — "also apply to anyone accessing our Services without an account"' },
    async *items(seen) {
      const list = locs(await get('https://goodui.org/sitemap.xml')).filter((x) => /\/patterns\/\d+\/?$/.test(x.url)) // leaks 는 회원 전용 — 받지 않는다
      for (const { url, lastmod } of list) {
        const id = url.match(/patterns\/(\d+)/)[1]; if (seen[id]) continue
        const html = await get(url); if (!html) { yield { id, failed: true }; continue }
        yield { id, url, title: metaContent(html, 'og:title') || (html.match(/<title>([^<]*)/) || [])[1], date: lastmod.slice(0, 10), body: htmlToText(between(html, /<main|<article/, /<\/main>|<footer/)) }
      }
    },
  },
  outstanding: {
    lang: 'ko', defaultMax: 200,
    legal: { robots: 'User-agent: * Disallow: /user/, /payment/, /login, /checkout/ · ClaudeBot Allow: /', tos: '"크롤러·스크레이퍼·매크로·자동화 프로그램·인공지능 에이전트 등을 이용하여 서비스에 자동으로 접근하거나 … 기술적 보호조치를 우회하는 행위" 금지' },
    async *items(seen) {
      for (let n = 1; n <= 3; n++) {
        const list = locs(await get(`https://outstanding.kr/sitemap-posts/${n}.xml`))
        for (const { url } of list) {
          const id = url.split('/').pop(); if (seen[id]) continue
          const html = await get(url); if (!html) { yield { id, failed: true }; continue }
          const nd = (html.match(/<script id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/) || [])[1]
          let post = null, info = null
          try { const st = JSON.parse(nd).props.pageProps.apolloState; post = Object.values(st).find((v) => v?.__typename === 'PostPublic'); info = Object.values(st).find((v) => v?.__typename === 'PostPrivate') } catch {}
          if (!post) { yield { id, failed: true }; continue }
          // 공개로 내려온 앞부분(text)만. 유료 본문(infoPerUser.html)은 로그인 뒤라 null — 건드리지 않는다.
          yield { id, url, title: post.title, date: (post.datetime || '').slice(0, 10), body: htmlToText(post.html || post.text), tier: info?.isContentFullyOpened ? 'free' : 'teaser' }
        }
      }
    },
  },
}

// ---------- 러너 ----------
async function run(name, max) {
  const src = SOURCES[name]; if (!src) throw new Error(`unknown source ${name}`)
  const dir = path.join(GROUND, name)
  await mkdir(path.join(dir, 'items'), { recursive: true })
  const stateFile = path.join(dir, '_state.json')
  const state = existsSync(stateFile) ? JSON.parse(await readFile(stateFile, 'utf8')) : { seen: {} }
  const c = { saved: 0, teaser: 0, filtered: 0, failed: 0, empty: 0 }
  let blocked = null
  const started = new Date().toISOString()
  try {
    for await (const it of src.items(state.seen)) {
      if (it.filtered) { c.filtered++; state.seen[it.id] = 'filtered'; continue }
      if (it.failed) { c.failed++; continue }
      const body = (it.body || '').trim()
      if (body.length < 80) { c.empty++; state.seen[it.id] = 'empty'; continue }
      const safe = String(it.id).replace(/[^A-Za-z0-9._-]/g, '_').slice(0, 100)
      const fm = { source: name, url: it.url, title: (it.title || '').trim(), date: it.date || '', lang: src.lang, tier: it.tier || 'free', gap: gapTags(`${it.title} ${body}`).join(','), chars: body.length, fetched_at: started, ...(it.meta || {}) }
      await writeFile(path.join(dir, 'items', `${safe}.md`), `---\n${Object.entries(fm).map(([k, v]) => `${k}: ${JSON.stringify(v)}`).join('\n')}\n---\n\n${body}\n`, 'utf8')
      state.seen[it.id] = started.slice(0, 10)
      if (fm.tier === 'teaser') c.teaser++; else c.saved++
      if (c.saved + c.teaser >= max) break
      if ((c.saved + c.teaser) % 25 === 0) await writeFile(stateFile, JSON.stringify(state), 'utf8')
    }
  } catch (e) {
    if (!(e instanceof Blocked)) throw e
    blocked = e.message
    if (!blocked.startsWith('network')) await writeFile(path.join(dir, '_blocked.json'), JSON.stringify({ at: new Date().toISOString(), reason: blocked }, null, 2), 'utf8')
  } finally {
    await writeFile(stateFile, JSON.stringify(state), 'utf8')
    const summary = { source: name, started, ended: new Date().toISOString(), ...c, blocked, legal: src.legal }
    await appendFile(path.join(dir, '_runs.jsonl'), JSON.stringify(summary) + '\n', 'utf8')
    console.log(JSON.stringify(summary))
  }
}

function selftest() {
  const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1) } }
  assert(gapTags('We raised our pricing and churn dropped').join() === 'pricing_conversion,refund_support', 'gap en')
  assert(gapTags('첫 고객을 만난 출시 회고').includes('pre_revenue') && gapTags('첫 고객을 만난 출시 회고').includes('retrospective'), 'gap ko')
  assert(gapTags('月次の収益報告').includes('pricing_conversion'), 'gap ja')
  assert(gapTags('hello world').length === 0, 'gap none')
  assert(gapTags('see the docs and analytics').length === 0, 'gap no CS substring')
  assert(htmlToText('<p>a&amp;b</p><script>x</script>') === 'a&b', 'html')
  assert(locs('<url><loc>https://x/a</loc><lastmod>2026-01-02</lastmod></url><url><loc>https://x/b</loc></url>').length === 2, 'locs')
  assert(between('xx<div class="a">hi</div><footer>', /class="a"/, /<footer/) === 'class="a">hi</div>', 'between')
  console.log('selftest ok')
}

// --retag: 버킷 규칙을 고친 뒤 이미 받은 글의 gap 줄만 다시 계산한다(본문 무변경).
async function retag() {
  const { readdir } = await import('node:fs/promises')
  for (const name of Object.keys(SOURCES)) {
    const dir = path.join(GROUND, name, 'items'); if (!existsSync(dir)) continue
    for (const f of await readdir(dir)) {
      const p = path.join(dir, f), t = await readFile(p, 'utf8')
      const title = JSON.parse((t.match(/^title: (.*)$/m) || [0, '""'])[1]), body = t.replace(/^---[\s\S]*?---\n\n/, '')
      await writeFile(p, t.replace(/^gap: .*$/m, 'gap: ' + JSON.stringify(gapTags(title + ' ' + body).join(','))), 'utf8')
    }
  }
}

if (process.argv.includes('--selftest')) selftest()
else if (process.argv.includes('--retag')) await retag()
else if (process.argv.includes('--list')) console.log(Object.keys(SOURCES).join('\n'))
else {
  const name = arg('source')
  await run(name, Number(arg('max', SOURCES[name]?.defaultMax ?? 100)))
}
