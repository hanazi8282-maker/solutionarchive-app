// v71fd G1~G4 표본: 판정 기록의 한 회사에서 상위 카드 3장을 고쳐 쓰기(Sonnet, CONC=1) → 검사 → 결론서·메일 초안(발송 전).
// 결과는 ~/sa-private/v71fd/g/sample-<회사해시>.md 에만. 고객 발송 금지. 응답 링크 주소는 발송 전 표시용(example.invalid).
//   node sample.mjs [회사해시]
import fs from 'node:fs'
import { OUT, M, NOTICE, llmJson } from './llm.mjs'
import { REWRITE_SYSTEM, checkRewrite, compose, COMPOSE_VERSION } from '../../lib/solution/compose.ts'

const items = JSON.parse(fs.readFileSync(OUT + 'bt-items.json', 'utf8'))
const co = process.argv[2] ?? Object.entries(Object.groupBy(items.filter((i) => i.src === 'h18'), (i) => i.co)).sort((a, b) => b[1].length - a[1].length)[0][0]
const cards = items.filter((i) => i.co === co).sort((a, b) => b.g - a.g).slice(0, 3)
const out = []
for (const c of cards) { // CONC=1
  const user = `${NOTICE}\n\n[이 회사 상황]\n${c.sit}\n\n[사례 카드]\n문제: ${c.prob}\n해결·맥락: ${c.sol}`
  const r = await llmJson({ model: M.sonnet, system: REWRITE_SYSTEM, user, stage: 'g1-sample', unit: c.src + ':' + c.id })
  out.push({ c, r, bad: checkRewrite(r, c.sit) })
  console.log(c.id, '검사', out.at(-1).bad.length ? out.at(-1).bad.join('; ') : '통과')
}
const ok = out.filter((x) => !x.bad.length)
const asCard = (x) => ({ id: x.c.src + ':' + x.c.id, title: x.c.prob, rewrite: x.r })
// 헉 1장은 남헌 판정 서열 4(헉)만. 이 표본에서 장면 칸은 단계 D 산출 전이라 비워 둔다.
const huk = ok.find((x) => x.c.g === 4)
const inp = { company: cards[0]?.coName, huk: huk ? asCard(huk) : null, basics: ok.filter((x) => x !== huk).map(asCard), fixFirst: [], feedbackBase: 'https://example.invalid' }
const tok = '0'.repeat(32)
const md = [`# 표본 ${cards[0]?.coName} (발송 전 · 구성 ${COMPOSE_VERSION})`, '## 결론서', compose(inp, tok, 'report').md, '## 메일', compose(inp, tok, 'mail').md,
  '## 검사 결과(내부)', ...out.map((x) => `- ${x.c.id}(남헌 서열 ${x.c.g}): ${x.bad.length ? x.bad.join('; ') : '통과'}`)].join('\n\n')
fs.writeFileSync(OUT + `sample-${co}.md`, md); fs.writeFileSync(OUT + `sample-${co}.json`, JSON.stringify(out, null, 1))
console.log('→', OUT + `sample-${co}.md`)
