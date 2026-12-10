import { AskScreen } from './ask-screen'

export const metadata = { title: '소프트웨어에게 물어보기', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AskPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  return <AskScreen conversationParam={(await searchParams).c} />
}
