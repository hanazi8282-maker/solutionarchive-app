// 질문 화면 본체 — /ask 와 (ASK_AS_HOME=1 일 때) / 가 같이 쓴다. 비로그인도 껍데기는 본다.
import { redirect } from 'next/navigation'
import { getConsultUser } from '@/lib/consult/session'
import { getAskGate } from '@/lib/ask/gate-server'
import { getConversation, listConversations, loadMessages, type Conversation, type Message } from '@/lib/ask/store'
import { AskClient } from './ask-client'
import { AskNotice } from './notice'
import './ask.css'

export async function AskScreen({ conversationParam }: { conversationParam?: string }) {
  const user = await getConsultUser()
  if (user.kind === 'unavailable') {
    console.error(`[ask] session check unavailable: ${user.detail}`)
    return <AskNotice title="접근 안내" text="로그인 상태를 확인하지 못했습니다. 잠시 후 다시 열어 주세요." />
  }
  if (user.kind === 'anonymous') return <AskClient account={null} conversations={[]} initialMessages={[]} initialId={null} loadError={null} />

  let state: string
  try {
    state = (await getAskGate(user.email)).state
  } catch (e) {
    console.error('[ask] gate failed:', e instanceof Error ? e.message : e)
    return <AskNotice title="접근 안내" text="지금은 화면을 열 수 없습니다. 잠시 후 다시 열어 주세요." />
  }
  if (state === 'blocked') return <AskNotice title="아직 이용 대상이 아닙니다" text="이 계정은 아직 이용 대상에 없습니다. 다른 이메일로 들어오시려면 로그아웃해 주세요." logout />
  if (state === 'needs_profile') redirect('/ask/onboarding')

  let conversations: Conversation[] | null = null
  let messages: Message[] = []
  let conversationId: string | null = null
  let loadError: string | null = null
  try {
    conversations = await listConversations(user.email)
  } catch (e) {
    console.error('[ask] list failed:', e instanceof Error ? e.message : e)
  }
  const c = conversationParam
  if (c) {
    try {
      if (await getConversation(c, user.email)) {
        conversationId = c
        messages = await loadMessages(c)
      } else loadError = '새 대화에서 질문을 이어 가 주세요.'
    } catch (e) {
      console.error('[ask] load failed:', e instanceof Error ? e.message : e)
      loadError = '잠시 후 다시 시도해 주세요.'
    }
  }

  // 화면 전체를 쓰는 작업 화면이라 PubShell(본문 프레임·바닥글) 없이 렌더한다. 바닥글의 고지 한 줄은 첫 화면 칩 아래로 옮겼다.
  return <AskClient key={c ?? 'new'} account={user.email} master={state === 'master'} conversations={conversations} initialMessages={messages} initialId={conversationId} loadError={loadError} />
}
