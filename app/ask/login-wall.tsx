'use client'

// 비로그인 화면의 로그인 창(v71ex §0-A-1) — 창 밖의 어디든 누르거나 입력하려는 순간 띄운다.
// 화면 쪽 안내일 뿐이다. 실제 보호는 proxy 와 /api/ask 가 한다.
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { IconClose } from './brand'
import { cleanCode, isCode } from '@/lib/ask/code'

export const PENDING_KEY = 'ask-pending'

async function post(url: string, body: object): Promise<string | null> {
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    if (res.ok) return null
    return ((await res.json().catch(() => ({}))) as { error?: string }).error ?? '잠시 후 다시 시도해 주세요.'
  } catch { return '잠시 후 다시 시도해 주세요.' }
}

function EmailCode() {
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')
  const [sent, setSent] = useState(false)
  const [wait, setWait] = useState(0)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!wait) return
    const t = setTimeout(() => setWait(wait - 1), 1000)
    return () => clearTimeout(t)
  }, [wait])

  async function send(e?: FormEvent) {
    e?.preventDefault()
    setBusy(true)
    const failed = await post('/auth/code/send', { email })
    setBusy(false)
    setError(failed ?? '')
    if (!failed) { setSent(true); setWait(60) }
  }

  async function verify(code: string) {
    if (busy || !isCode(code)) return
    setBusy(true)
    const failed = await post('/auth/code/verify', { email, token: code })
    if (!failed) return window.location.reload()
    setBusy(false)
    setError(failed)
  }

  return (
    <div className="ask-login-method">
      <form className="ask-login-form" onSubmit={send}>
        <label htmlFor="ask-email">이메일</label>
        <input id="ask-email" className="ask-field" name="email" type="email" required autoComplete="email" spellCheck={false} maxLength={254}
          value={email} onChange={(e) => { setEmail(e.target.value); setSent(false) }} placeholder="you@company.com…" />
        {!sent ? <button type="submit" className="ask-btn ask-btn--primary" disabled={busy}>{busy ? '보내는 중…' : '코드 받기'}</button> : null}
      </form>
      {sent ? (
        <form className="ask-login-form" onSubmit={(e) => { e.preventDefault(); void verify(token) }}>
          <p className="ask-muted" role="status">메일로 6자리 숫자 코드를 보냈습니다. 아래 칸에 입력해 주세요.</p>
          <label htmlFor="ask-code">코드</label>
          {/* maxLength 를 두지 않는다 — "123 456" 붙여넣기가 숫자만 남기기 전에 잘린다 */}
          <input id="ask-code" name="code" className="ask-field" inputMode="numeric" autoComplete="one-time-code" spellCheck={false} required value={token}
            onChange={(e) => { const code = cleanCode(e.target.value); setToken(code); if (code !== token) void verify(code) }} />
          <button type="submit" className="ask-btn ask-btn--primary" disabled={busy || !isCode(token)}>{busy ? '확인 중…' : '코드 확인'}</button>
          <button type="button" className="ask-btn" disabled={busy || wait > 0} onClick={() => void send()}>{wait > 0 ? `다시 보내기 (${wait}초)` : '다시 보내기'}</button>
          <p className="ask-muted">메일이 오지 않으면 스팸함을 확인하거나 &lsquo;다시 보내기&rsquo;를 눌러 주세요.</p>
        </form>
      ) : null}
      <p className="ask-login-error" aria-live="polite">{error}</p>
    </div>
  )
}

/** 로그인 방식 목록. Google 은 나중에 여기 한 줄 추가한다. */
const LOGIN_METHODS = [{ id: 'email', Method: EmailCode }]

export function LoginWall() {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const outside = (t: EventTarget | null): t is Element => t instanceof Element && !dialog.contains(t) // 아이콘(SVG)도 잡아야 한다
    const field = (t: Element) => t.matches('input, textarea, select')
    const open = (t: Element) => {
      const chip = t.closest('.ask-chip')?.textContent
      if (chip) try { sessionStorage.setItem(PENDING_KEY, chip) } catch { /* 보관 못 해도 로그인은 된다 */ }
      if (field(t)) (t as HTMLElement).blur() // 창을 닫을 때 입력칸으로 포커스가 돌아가 다시 열리는 것을 막는다
      if (!dialog.open) dialog.showModal()
    }
    const onClick = (e: Event) => { if (outside(e.target)) { e.preventDefault(); e.stopPropagation(); open(e.target) } }
    const onFocus = (e: Event) => { if (outside(e.target) && field(e.target)) open(e.target) }
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || (e.key.length > 1 && e.key !== 'Enter')) return // 단축키·Tab·Esc 는 둔다
      onClick(e)
    }
    document.addEventListener('click', onClick, true)
    document.addEventListener('focusin', onFocus, true)
    document.addEventListener('keydown', onKey, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('focusin', onFocus, true)
      document.removeEventListener('keydown', onKey, true)
    }
  }, [])

  return (
    <dialog ref={ref} className="ask-login" aria-labelledby="ask-login-title" onClick={(e) => { if (e.target === e.currentTarget) ref.current?.close() }}>
      <div className="ask-login-body">
        <div className="ask-login-head">
          <h2 id="ask-login-title">로그인하고 질문을 시작하세요</h2>
          <button type="button" className="ask-icon-btn" aria-label="닫기" onClick={() => ref.current?.close()}><IconClose /></button>
        </div>
        <p className="ask-muted">이메일로 받은 코드로 1분 안에 시작합니다. 로그인 뒤 회사 정보 몇 가지를 입력하시면 바로 답을 받으실 수 있습니다.</p>
        {LOGIN_METHODS.map(({ id, Method }) => <Method key={id} />)}
      </div>
    </dialog>
  )
}
