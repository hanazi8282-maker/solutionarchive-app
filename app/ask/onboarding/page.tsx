import { redirect } from 'next/navigation'
import { getConsultUser } from '@/lib/consult/session'
import { getAskGate } from '@/lib/ask/gate-server'
import { SurveyForm } from '../survey-form'
import '../form.css'

export const metadata = { title: '회사 정보', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function Onboarding() {
  const user = await getConsultUser()
  if (user.kind !== 'ok') redirect('/ask')
  const gate = await getAskGate(user.email)
  if (gate.state !== 'needs_profile') redirect('/ask')
  return <SurveyForm mode="new" email={user.email} />
}
