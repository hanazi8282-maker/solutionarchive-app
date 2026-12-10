import { PubShell } from '../_pub/components/PubShell'
import { Panel } from '../_pub/components/Panel'
import { PubButton } from '../_pub/components/Button'

export function AskNotice({ title, text, logout }: { title: string; text: string; logout?: boolean }) {
  return (
    <PubShell theme="light">
      <div className="pub-solo">
        <Panel tone="alert" title={title} titleAs="h2">
          <p className="pub-text">{text}</p>
          {logout ? (
            <form className="pub-form" action="/auth/logout" method="post">
              <input type="hidden" name="next" value="/ask" />
              <PubButton variant="ghost">로그아웃</PubButton>
            </form>
          ) : null}
        </Panel>
      </div>
    </PubShell>
  )
}
