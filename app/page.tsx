// 첫 화면. ASK_AS_HOME=1 이면 질문 화면, 아니면 기존 랜딩(/intro 와 같은 화면).
// 랜딩의 신청 폼이 돌려보내는 ?v= ?p= ?error= 가 있으면 플래그와 상관없이 랜딩을 그린다.
import type { Metadata } from 'next'
import { AskScreen } from './ask/ask-screen'
import Intro, { metadata as introMetadata } from './intro/page'

export const dynamic = 'force-dynamic'

export function generateMetadata(): Metadata {
  return process.env.ASK_AS_HOME === '1' ? { title: '소프트웨어에게 물어보기' } : introMetadata
}

export default async function Home({ searchParams }: { searchParams: Promise<{ v?: string; p?: string; error?: string; c?: string }> }) {
  const sp = await searchParams
  if (process.env.ASK_AS_HOME === '1' && !sp.v && !sp.p && !sp.error) return <AskScreen conversationParam={sp.c} />
  return <Intro searchParams={searchParams} />
}
