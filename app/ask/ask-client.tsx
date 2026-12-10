'use client'

import { useEffect, useRef, useState } from 'react'
import { QUESTION_MAX, evidenceCount, type Evidence } from '@/lib/ask/guard'
import type { Conversation, Message } from '@/lib/ask/store'
import { LoginWall, PENDING_KEY } from './login-wall'
import './form.css'
import { IconChevron, IconClock, IconClose, IconDrawer, IconEnter, IconMenu, IconPlus, IconTrend, IconWarn, SaLockup, SaMark } from './brand'

const CHIPS = [
  '출시 전에 이 아이디어를 접어야 하는 신호는 무엇입니까?',
  '월 구독 가격을 정할 때 참고할 사례를 보여 주십시오.',
  '무료 체험에서 결제로 넘어가지 않는 이유를 후기에서 찾아 주십시오.',
  '첫 유료 고객을 만들기 전에 확인할 실패 유형은 무엇입니까?',
]

/** 레일 항목: 로그인한 사용자가 실제로 가는 화면만(최대 2개). 라벨은 그 화면의 이름(레일 폭 때문에 /library 만 줄여 쓴다). */
const RAIL = [
  { href: '/library', label: '라이브러리', icon: <IconDrawer /> },
  { href: '/insights', label: '인사이트', icon: <IconTrend /> },
]

function EvidenceView({ ev }: { ev: Evidence }) {
  if (!evidenceCount(ev)) return null
  return (
    <details className="ask-evidence">
      <summary>
        근거 보기 <span className="ask-muted">사례 {ev.cases.length}건 · 후기 {ev.voc.length}건 · 규칙 {ev.rules.length}건</span>
        <IconChevron />
      </summary>
      <div className="ask-evidence-card">
        {ev.searched?.length ? <p className="ask-muted">사례 검색 분류를 바꿨습니다: {ev.searched.join(' · ')}</p> : null}
        <ul className="ask-cards">
          {ev.cases.map((c) => (
            <li key={`c-${c.name}`} className="ask-card"><span className="ask-kind">사례</span><strong>{c.name}</strong>{c.what ? <p>{c.what}</p> : null}</li>
          ))}
          {ev.voc.map((v) => (
            <li key={`v-${v.reason}`} className="ask-card"><span className="ask-kind">후기</span><strong>{v.reason}</strong>{v.quote ? <p>“{v.quote}”</p> : null}</li>
          ))}
          {ev.rules.map((r) => (
            <li key={`r-${r.title}`} className="ask-card"><span className="ask-kind">규칙</span><strong>{r.title}</strong><p>{r.detail}</p></li>
          ))}
        </ul>
      </div>
    </details>
  )
}

function History({ items, current }: { items: Conversation[] | null; current: string | null }) {
  return items === null ? <p className="ask-muted ask-panel-empty">대화 목록은 잠시 후 다시 열어 주세요.</p>
    : items.length === 0 ? <p className="ask-muted ask-panel-empty">아직 대화가 없습니다.</p>
      : (
        <ul className="ask-panel-list">
          {items.map((c) => (
            <li key={c.id}><a href={`/ask?c=${c.id}`} aria-current={c.id === current ? 'page' : undefined}><span>{c.title}</span></a></li>
          ))}
        </ul>
      )
}

export function AskClient({ account, master = false, conversations, initialMessages, initialId, loadError }: {
  /** 로그인한 이메일. null 이면 비로그인 — 로그인 창을 단다. */
  account: string | null
  /** 서버 판정(getAskGate)이 'master' 일 때만. 표시용이다. */
  master?: boolean
  conversations: Conversation[] | null
  initialMessages: Message[]
  initialId: string | null
  loadError: string | null
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [list, setList] = useState(conversations)
  const [id, setId] = useState(initialId)
  const [text, setText] = useState('')
  const [step, setStep] = useState<string | null>(null) // null = 대기 아님
  const [error, setError] = useState<{ code: string; message: string } | null>(loadError ? { code: 'load', message: loadError } : null)
  const [status, setStatus] = useState('')
  const [panel, setPanel] = useState(false)
  const recent = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const end = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const busy = step !== null
  const talking = messages.length > 0
  const limited = error?.code === 'limit' || error?.code === 'cap' || error?.code === 'capped'

  useEffect(() => { if (messages.length) end.current?.scrollIntoView({ block: 'end' }) }, [messages])

  // 로그인 전에 누른 예시 질문은 설문까지 마친 뒤 한 번 보낸다.
  useEffect(() => {
    if (!account) return
    let q: string | null = null
    try { q = sessionStorage.getItem(PENDING_KEY); sessionStorage.removeItem(PENDING_KEY) } catch { /* 없음 */ }
    if (q) void send(q)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 마운트 때 한 번
  }, [])

  async function send(raw: string) {
    const q = raw.trim()
    if (busy) return
    if (q.length < 2) { setError({ code: 'input', message: '질문을 2자 이상 적어 주십시오.' }); input.current?.focus(); return }
    const before = messages
    setError(null)
    setText('')
    setStatus('')
    setStep('질문을 읽고 있습니다')
    setMessages([...before, { role: 'user', content: q }, { role: 'assistant', content: '' }])
    const patch = (fn: (m: Message) => Message) => setMessages((all) => [...all.slice(0, -1), fn(all[all.length - 1])])
    // 서버가 받지 않은 질문은 화면에서 되돌리고 입력창에 남긴다.
    const rollback = (code: string, message: string) => { setMessages(before); setText(q); setError({ code, message }) }
    let accepted = false
    try {
      const res = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question: q, conversationId: id }) })
      if (!res.ok || !res.body) {
        const j = (await res.json().catch(() => ({}))) as { code?: string; error?: string }
        return rollback(j.code ?? 'server', j.error ?? '잠시 후 다시 시도해 주세요.')
      }
      accepted = true
      const reader = res.body.getReader()
      const dec = new TextDecoder()
      let buf = ''
      let finished = false
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        buf += dec.decode(value, { stream: true })
        const lines = buf.split('\n')
        buf = lines.pop() ?? ''
        for (const line of lines) {
          const e = JSON.parse(line) as { type: string; conversationId?: string; label?: string; text?: string; evidence?: Evidence; error?: string }
          if (e.type === 'meta' && e.conversationId && e.conversationId !== id) {
            const cid = e.conversationId
            setId(cid)
            setList((l) => (l ? [{ id: cid, title: q.slice(0, 80) }, ...l] : l))
            window.history.replaceState(null, '', `/ask?c=${cid}`)
          } else if (e.type === 'step') setStep(e.label ?? '')
          else if (e.type === 'delta') patch((m) => ({ ...m, content: m.content + e.text }))
          else if (e.type === 'done') { finished = true; patch((m) => ({ ...m, evidence: e.evidence })); setStatus('답변이 도착했습니다.') }
          else if (e.type === 'error') throw new Error(e.error)
        }
      }
      if (!finished) throw new Error('연결이 잠시 끊겼습니다. 잠시 후 다시 시도해 주세요.')
    } catch (e) {
      const message = e instanceof Error && /[가-힣]/.test(e.message) ? e.message : '잠시 후 다시 시도해 주세요.'
      if (!accepted) return rollback('network', message)
      setMessages((all) => (all[all.length - 1]?.role === 'assistant' && !all[all.length - 1].content ? all.slice(0, -1) : all))
      setError({ code: 'server', message })
    } finally {
      setStep(null)
      input.current?.focus()
    }
  }

  // 최근 대화: 1024px 이상은 옆 칸(show, 포커스 안 가둠), 그 아래는 모달 시트(showModal — 포커스 가둠·Esc·뒤 화면 inert 는 브라우저가 한다).
  function openPanel() {
    const d = recent.current
    if (!d || d.open) return
    if (window.matchMedia('(min-width: 1024px)').matches) { d.show(); menu.current?.focus() } // 옆 칸은 포커스를 옮기지 않는다 — 다음 Tab 이 목록이다
    else d.showModal()
    setPanel(true)
  }
  const closePanel = () => recent.current?.close() // onClose 가 상태·포커스를 맞춘다
  useEffect(() => {
    // 모달은 브라우저가 Esc 를 처리한다. 옆 칸(비모달)은 포커스가 어디 있든 Esc 로 닫는다.
    if (!panel) return
    const onKey = (e: globalThis.KeyboardEvent) => { if (e.key === 'Escape' && recent.current?.open && !recent.current.matches(':modal')) recent.current.close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [panel])

  const composer = (
    <form className="ask-composer" data-limited={limited || undefined} onSubmit={(e) => { e.preventDefault(); void send(text) }}>
      <label htmlFor="ask-input" className="ask-sr">소프트웨어에게 물어보기</label>
      <textarea
        id="ask-input" name="question" ref={input} className="ask-input" rows={talking ? 1 : 2} maxLength={QUESTION_MAX}
        value={text} placeholder="만들고 있는 소프트웨어에 대해 물어보세요…" autoComplete="off" disabled={limited}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          // 한글 조합 중의 Enter 는 글자 확정이다 — 전송하지 않는다.
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(text) }
        }}
      />
      <div className="ask-tools">
        {/* 빈 칸일 때는 모양만 비활성(:placeholder-shown) — 눌러도 "2자 이상" 안내가 나오는 기존 동작을 지킨다. */}
        <button type="submit" className="ask-send" disabled={busy || limited} aria-label={busy ? '답하는 중…' : '보내기'}><IconEnter /></button>
      </div>
    </form>
  )

  const alert = error ? (
    <div className="ask-alert" role={limited ? 'status' : 'alert'}>
      {limited ? <IconClock /> : <IconWarn />}
      <div className="ask-alert-text"><strong>{limited ? '횟수 초과' : '오류'}</strong> <span>{error.message}</span></div>
    </div>
  ) : null

  return (
    <div className="ask" data-panel={panel ? 'open' : undefined}>
      <nav className="ask-rail" aria-label="주 메뉴">
        <a className="ask-rail-logo" href="/ask" aria-label="Solution Archive, 새 대화"><SaMark size={28} /></a>
        <ul className="ask-rail-list">
          {/* 전체 로드 — 주소만 바꾼 화면에서 눌러도 대화 상태가 확실히 비워진다. */}
          <li><a className="ask-rail-item" href="/ask" aria-current={talking ? undefined : 'page'}><span className="ask-rail-box"><IconPlus /></span><span className="ask-rail-label">새 대화</span></a></li>
          {RAIL.map((r) => (
            <li key={r.href}><a className="ask-rail-item" href={r.href}><span className="ask-rail-box">{r.icon}</span><span className="ask-rail-label">{r.label}</span></a></li>
          ))}
        </ul>
      </nav>

      <header className="ask-top">
        <button ref={menu} type="button" className="ask-icon-btn" aria-controls="ask-recent" aria-expanded={panel}
          aria-label={panel ? '최근 대화 닫기' : '최근 대화 열기'} onClick={() => (panel ? closePanel() : openPanel())}><IconMenu /></button>
        <div className="ask-top-center"><SaLockup size="sm" /></div>
        {account ? (
          <details className="ask-account">
            <summary className="ask-btn">계정</summary>
            <div className="ask-account-menu">
              <p className="ask-muted">{account}{master ? <span className="ask-badge">마스터</span> : null}</p>
              <a className="ask-btn" href="/ask/profile">회사 정보 수정</a>
              <form action="/auth/logout" method="post"><input type="hidden" name="next" value="/ask" /><button type="submit" className="ask-btn">로그아웃</button></form>
            </div>
          </details>
        ) : <button type="button" className="ask-btn">로그인</button>}
      </header>

      <dialog ref={recent} id="ask-recent" className="ask-panel" aria-label="최근 대화"
        onClose={() => { setPanel(false); menu.current?.focus() }}
        onClick={(e) => { if (e.target === e.currentTarget) closePanel() }}>
        <div className="ask-panel-body">
          <div className="ask-panel-head">
            <SaLockup size="sm" />
            <button type="button" className="ask-icon-btn ask-panel-close" aria-label="닫기" onClick={closePanel}><IconClose /></button>
          </div>
          <div className="ask-panel-nav">
            <a href="/ask" className="ask-panel-new"><IconPlus />새 대화</a>
            {RAIL.map((r) => <a key={r.href} href={r.href} className="ask-panel-link">{r.icon}{r.label}</a>)}
          </div>
          <History items={list} current={id} />
        </div>
      </dialog>

      <main id="ask-stage" className="ask-stage">
        {talking ? (
          <>
            <SaLockup as="h1" size="sm" className="ask-sr" />
            <div className="ask-thread" role="log" aria-live="polite">
              <ol className="ask-log">
                {messages.map((m, i) => {
                  const live = busy && m.role === 'assistant' && i === messages.length - 1
                  return (
                    <li key={i} className={m.role === 'user' ? 'ask-q' : 'ask-a'} aria-busy={live || undefined}>
                      <span className="ask-sr">{m.role === 'user' ? '내 질문' : '답변'}</span>
                      {m.content ? <p className="ask-text">{m.content}{live ? <span className="ask-caret" aria-hidden="true" /> : null}</p> : (
                        <div className="ask-wait"><p className="ask-muted">{step ?? ''}…</p><div className="ask-skel" /><div className="ask-skel" /><div className="ask-skel" /></div>
                      )}
                      {m.role === 'assistant' && m.evidence ? <EvidenceView ev={m.evidence} /> : null}
                    </li>
                  )
                })}
              </ol>
              {alert}
              <div ref={end} />
            </div>
          </>
        ) : (
          <section className="ask-hero">
            <SaLockup as="h1" size="lg" />
            <div className="ask-hero-body">
              {alert}
              {composer}
              <ul className="ask-chips" aria-label="예시 질문">
                {CHIPS.map((c) => <li key={c}><button type="button" className="ask-chip" disabled={busy} onClick={() => void send(c)}><span>{c}</span></button></li>)}
              </ul>
              <p className="ask-note">답은 보유한 사례와 후기, 점검 규칙을 근거로 합니다. 결과는 판단 재료이고, 결정은 대표님이 합니다. <a href="/intro">서비스 소개</a></p>
            </div>
          </section>
        )}
        <p className="ask-sr" role="status">{status}</p>
      </main>
      {talking ? <div className="ask-dock">{composer}</div> : null}
      {account ? null : <LoginWall />}
    </div>
  )
}
