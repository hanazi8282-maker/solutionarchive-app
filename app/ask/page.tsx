import { redirect } from 'next/navigation'
import { requireConsultUser } from '@/lib/consult/session'
import { getConversation, listConversations, loadMessages, type Conversation, type Message } from '@/lib/ask/store'
import { PubShell } from '../_pub/components/PubShell'
import { Panel } from '../_pub/components/Panel'
import { AskClient } from './ask-client'
import './ask.css'

export const metadata = { title: '소프트웨어에게 물어보기', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AskPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const auth = await requireConsultUser()
  if (!auth.ok) {
    if (auth.status === 401) redirect('/login?next=/ask')
    return <PubShell theme="light"><div className="pub-solo"><Panel tone="alert" title="확인 불가" titleAs="h2"><p>{auth.message}</p></Panel></div></PubShell>
  }
  const { c } = await searchParams

  let conversations: Conversation[] | null = null
  let messages: Message[] = []
  let conversationId: string | null = null
  let loadError: string | null = null
  try {
    conversations = await listConversations(auth.email)
  } catch (e) {
    console.error('[ask] list failed:', e instanceof Error ? e.message : e)
  }
  if (c) {
    try {
      if (await getConversation(c, auth.email)) {
        conversationId = c
        messages = await loadMessages(c)
      } else loadError = '대화를 찾을 수 없습니다.'
    } catch (e) {
      console.error('[ask] load failed:', e instanceof Error ? e.message : e)
      loadError = '대화를 불러오지 못했습니다.'
    }
  }

  return (
    <PubShell theme="light" footerNote="답은 보유한 사례와 후기, 점검 규칙을 근거로 합니다. 결과는 판단 재료이고, 결정은 대표님이 합니다.">
      <AskClient key={c ?? 'new'} conversations={conversations} initialMessages={messages} initialId={conversationId} loadError={loadError} />
    </PubShell>
  )
}
