// 승인 예약 발행(v71ey) — Vercel Cron 5분마다. INSTAGRAM_CLOUD_PUBLISH_ENABLED=on 이 아니면 아무것도 쓰지 않는다.
// ?dry=1 은 on 이어도 판정만 보고한다.
import { NextResponse } from 'next/server'
import { requireCronAuth } from '@/lib/cron-auth'
import { runCloud } from '@/lib/instagram/cloud'
import { loadIgCreds, loadThreadsCreds, notifier, serviceClient, supabaseStore } from '@/lib/instagram/cloud-store'

export const maxDuration = 300
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const denied = requireCronAuth(req)
  if (denied) return denied
  const dryRun = new URL(req.url).searchParams.get('dry') === '1'
  if (!dryRun && process.env.INSTAGRAM_CLOUD_PUBLISH_ENABLED !== 'on') return NextResponse.json({ ok: true, live: false, events: ['꺼짐'] })
  try {
    const db = serviceClient(process.env)
    const r = await runCloud({
      store: supabaseStore(db), env: process.env, dryRun,
      igCreds: await loadIgCreds(db, process.env),
      threadsCreds: () => loadThreadsCreds(db, process.env),
      notify: notifier(process.env),
    })
    console.log('[ig-cloud]', JSON.stringify(r))
    return NextResponse.json({ ok: true, ...r })
  } catch (e) {
    console.error('[ig-cloud]', (e as Error).message)
    return NextResponse.json({ ok: false, reason: (e as Error).message }, { status: 500 })
  }
}
