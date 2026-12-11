// 인스타 장기 토큰 갱신(주 1회). 새 토큰은 api_tokens 의 instagram 행에 둔다. 실패는 non-2xx + 알림.
import { NextResponse } from 'next/server'
import { requireCronAuth } from '@/lib/cron-auth'
import { notifier, refreshIgToken, serviceClient } from '@/lib/instagram/cloud-store'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const denied = requireCronAuth(req)
  if (denied) return denied
  if (process.env.INSTAGRAM_CLOUD_PUBLISH_ENABLED !== 'on') return NextResponse.json({ ok: true, skipped: '꺼짐' })
  let r
  try { r = await refreshIgToken(serviceClient(process.env), process.env) } catch (e) { r = { ok: false as const, reason: (e as Error).message } }
  if (!r.ok) {
    try { await notifier(process.env)({ title: '인스타 토큰 갱신 실패', body: r.reason, needsHuman: true }) } catch (e) { console.error('[ig-cloud] 알림 실패', (e as Error).message) }
    return NextResponse.json(r, { status: 502 })
  }
  return NextResponse.json(r)
}
