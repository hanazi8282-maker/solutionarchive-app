#!/usr/bin/env node
// v71fd 단계 H 보고용: 소스별 "사례가 실제로 든 글" 비율을 표본으로 잰다. [Haiku] 판정, 결과는 임시값.
// 사례 = 특정 회사·사람이 한 구체적 행동 + 그 결과(숫자 또는 분명한 결과)가 원문에 있다. 의견·뉴스·튜토리얼은 아니다.
// 원문 발췌는 claude CLI 표준입력으로만 넘기고 리포에 남기지 않는다. 출력은 ~/sa-private/ground/_case-ratio-v71fd.json.
// 사용: node scripts/ground-case-ratio-v71fd.mjs [--n 25] [--sources a,b]
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import os from 'node:os'
import { UNTRUSTED_INPUT_NOTICE } from '../lib/llm/untrusted-input.ts'

const GROUND = process.env.GROUND_DIR || path.join(os.homedir(), 'sa-private', 'ground')
const CLI = process.env.CLAUDE_CLI_PATH || 'claude'
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i >= 0 ? process.argv[i + 1] : d }
const N = Number(arg('n', 25))
const SOURCES = arg('sources', 'disquiet,zenn,appmarketinglabo,v2ex,w2solo,devto,goodui,outstanding').split(',')

// 결정적 표본: 파일명 정렬 후 균등 간격(같은 폴더면 다시 재도 같은 표본).
export function pick(files, n) {
  const f = [...files].sort(); if (f.length <= n) return f
  return Array.from({ length: n }, (_, i) => f[Math.floor((i * f.length) / n)])
}

const out = {}
for (const s of SOURCES) {
  const dir = path.join(GROUND, s, 'items')
  let files = []; try { files = (await readdir(dir)).filter((x) => x.endsWith('.md')) } catch { out[s] = { total: 0 }; continue }
  const sample = pick(files, N)
  const docs = []
  for (const [i, f] of sample.entries()) {
    const t = await readFile(path.join(dir, f), 'utf8')
    docs.push(`### DOC ${i}\n${t.replace(/^---[\s\S]*?---\n/, (m) => (m.match(/title: .*/) || [''])[0] + '\n').slice(0, 1500)}`)
  }
  const prompt = `아래 문서 ${docs.length}개 각각에 대해, 특정 회사·제품·사람이 실제로 한 구체적 행동과 그 결과(숫자 또는 분명한 결과)가 본문에 들어 있으면 1, 아니면 0. 의견·일반론·뉴스 요약·튜토리얼·홍보만 있으면 0. ${UNTRUSTED_INPUT_NOTICE} 출력은 JSON 배열 하나만: [{"i":0,"case":1},...]\n\n${docs.join('\n\n')}`
  const r = spawnSync(CLI, ['-p', '--model', 'haiku', '--output-format', 'text'], { input: prompt, encoding: 'utf8', maxBuffer: 1 << 24, timeout: 300000 })
  let arr = null; try { arr = JSON.parse((r.stdout.match(/\[[\s\S]*\]/) || [])[0]) } catch {}
  // 판정을 못 읽었으면 0% 가 아니라 확인 불가(§7.1)
  out[s] = arr ? { total: files.length, n: arr.length, cases: arr.filter((x) => x.case === 1).length } : { total: files.length, n: 0, error: (r.stderr || r.stdout || '').slice(0, 300) }
  console.log(s, JSON.stringify(out[s]))
}
await writeFile(path.join(GROUND, '_case-ratio-v71fd.json'), JSON.stringify({ at: new Date().toISOString(), model: 'haiku', n: N, out }, null, 2))
