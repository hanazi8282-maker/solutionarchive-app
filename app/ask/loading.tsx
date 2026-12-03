import { PubShell } from '../_pub/components/PubShell'

export default function AskLoading() {
  return (
    <PubShell theme="light">
      <div className="pub-solo" role="status" aria-label="불러오는 중…">
        <div className="pub-skel" />
        <div className="pub-skel pub-skel--tall" />
      </div>
    </PubShell>
  )
}
