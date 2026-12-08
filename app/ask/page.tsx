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
    return <PubShell theme="light"><div className="pub-solo"><Panel tone="alert" title="접근 안내" titleAs="h2"><p>{auth.message}</p></Panel></div></PubShell>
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
      } else loadError = '새 대화에서 질문을 이어 가 주세요.'
    } catch (e) {
      console.error('[ask] load failed:', e instanceof Error ? e.message : e)
      loadError = '잠시 후 다시 시도해 주세요.'
    }
  }

  // 화면 전체를 쓰는 작업 화면이라 PubShell(본문 프레임·바닥글) 없이 렌더한다. 바닥글의 고지 한 줄은 첫 화면 칩 아래로 옮겼다.
  return <AskClient key={c ?? 'new'} conversations={conversations} initialMessages={messages} initialId={conversationId} loadError={loadError} />

}
