// /d/fb/<32자리 hex 토큰> — 결론서·메일 끝의 한 번 클릭 응답(v71fd G-4). 공개 경로(기존 /d 접두사 안, 인증 경계 변경 없음).
// GET 은 저장하지 않는다: 메일 보안 검사기가 링크를 미리 열어 가짜 응답이 쌓이는 것을 막으려고, GET 은 스스로 POST 하는 작은 쪽을 돌려준다
// (사람 브라우저는 한 번 클릭으로 끝나고, 스크립트를 안 돌리는 검사기는 저장하지 않는다). 실행 결과(a=result)는 글 한 칸 쪽.
// 스위치 SOLUTION_FEEDBACK_ENABLED=on 이 아니면 404. 색인 금지.
import { NextResponse, type NextRequest } from 'next/server'
import { CHOICES } from '@/lib/solution/compose'
import { feedbackEnabled, isToken, parseFeedback, recordFeedback, RESULT_MAX } from '@/lib/solution/feedback'

const H = { 'content-type': 'text/html; charset=utf-8', 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer' }
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const page = (body: string, status = 200) => new NextResponse(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>응답</title></head><body style="font:16px/1.6 system-ui,sans-serif;max-width:32rem;margin:3rem auto;padding:0 1rem">${body}</body></html>`, { status, headers: H })
const off = () => new NextResponse('Not Found', { status: 404, headers: H })

type Ctx = { params: Promise<{ token: string }> }

export async function GET(req: NextRequest, { params }: Ctx) {
  const { token } = await params
  if (!feedbackEnabled() || !isToken(token)) return off()
  const a = req.nextUrl.searchParams.get('a') ?? '', c = req.nextUrl.searchParams.get('c') ?? ''
  const action = `/d/fb/${token}`
  if (a === 'result') return page(`<form method="post" action="${action}"><input type="hidden" name="a" value="result"><label for="t">해 보신 결과를 한두 줄로 적어 주세요.</label><br><textarea id="t" name="text" rows="5" maxlength="${RESULT_MAX}" required style="width:100%"></textarea><br><button type="submit">보내기</button></form>`)
  const p = parseFeedback(a, c, null)
  if (!p.ok) return page('<p>링크가 올바르지 않습니다.</p>', 400)
  const label = CHOICES[p.choice as keyof typeof CHOICES]
  return page(`<form id="f" method="post" action="${action}"><input type="hidden" name="a" value="${esc(a)}"><input type="hidden" name="c" value="${esc(c)}"><p>「${esc(label)}」으로 기록합니다.</p><button type="submit">기록하기</button></form><script>document.getElementById('f').submit()</script>`)
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { token } = await params
  if (!feedbackEnabled() || !isToken(token)) return off()
  const f = await req.formData()
  const p = parseFeedback(f.get('a'), f.get('c'), f.get('text'))
  if (!p.ok) return page('<p>입력이 올바르지 않습니다.</p>', 400)
  try {
    const r = await recordFeedback(token, p, req.headers.get('user-agent') ?? '')
    if (r !== 'ok') return page('<p>링크가 올바르지 않습니다.</p>', 404)
  } catch (e) {
    console.error('[solution-feedback] failed:', e instanceof Error ? e.message : e)
    return page('<p>잠시 뒤 다시 눌러 주세요.</p>', 503)
  }
  return page('<p>기록했습니다. 감사합니다.</p>')
}
