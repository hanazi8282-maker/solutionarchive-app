#!/usr/bin/env node
// Claude 세션 한도면 풀릴 때까지 기다린다(최대 200분). push 토큰(1시간)을 만들기 **전에** 돌려야 해서 따로 있다.
// 언제나 exit 0 — 못 기다리면 본 루프가 실패 사유를 남긴다.
import { resolveClaudeBinary, runClaude } from '../lib/insight/claude-cli.ts'
import { isLimit, runWithRetry } from '../lib/insight/claude-retry.mjs'

const bin = (await resolveClaudeBinary()).path
let last
await runWithRetry(async () => (last = await runClaude(bin, ['-p', '--output-format', 'json', '--max-turns', '1', '--tools', '', '--model', 'claude-sonnet-5-5'], {
  env: { CLAUDE_CODE_OAUTH_TOKEN: process.env.CLAUDE_CODE_OAUTH_TOKEN }, timeoutMs: 120_000, input: 'ok',
})), { log: console.log, maxWaitMs: 200 * 60_000, shouldRetry: () => isLimit(last) })
