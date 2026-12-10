import { redirect } from 'next/navigation'
import { getConsultUser } from '@/lib/consult/session'
import { getAskGate } from '@/lib/ask/gate-server'
import { splitAnswers } from '@/lib/ask/survey'
import { SurveyForm } from '../survey-form'
import '../form.css'

export const metadata = { title: '회사 정보 수정', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function ProfilePage() {
  const user = await getConsultUser()
  if (user.kind !== 'ok') redirect('/ask')
  const gate = await getAskGate(user.email)
  if (gate.state === 'blocked') redirect('/ask')
  if (!gate.profile) redirect('/ask/onboarding')
  return <SurveyForm mode="edit" email={user.email} initial={splitAnswers(gate.profile.answers)} />
}
