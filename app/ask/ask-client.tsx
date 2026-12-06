'use client'

import { useEffect, useRef, useState } from 'react'
import { QUESTION_MAX, evidenceCount, type Evidence } from '@/lib/ask/guard'
import type { Conversation, Message } from '@/lib/ask/store'
import { IconArrowRight, IconChevronDown, IconX } from '../_pub/icons'

const CHIPS = [
  '출시 전에 이 아이디어를 접어야 하는 신호는 무엇입니까?',
  '월 구독 가격을 정할 때 참고할 사례를 보여 주십시오.',
  '무료 체험에서 결제로 넘어가지 않는 이유를 후기에서 찾아 주십시오.',
  '첫 유료 고객을 만들기 전에 확인할 실패 유형은 무엇입니까?',
]

function EvidenceView({ ev }: { ev: Evidence }) {
  if (!evidenceCount(ev)) return null
  return (
    <details className="ask-evidence">
      <summary>
        근거 보기 <span className="ask-muted">사례 {ev.cases.length}건 · 후기 {ev.voc.length}건 · 규칙 {ev.rules.length}건</span>
        <IconChevronDown />
      </summary>
      {ev.searched?.length ? <p className="ask-muted">사례 검색 분류를 바꿨습니다: {ev.searched.join(' · ')}</p> : null}
      <ul className="ask-cards">
        {ev.cases.map((c) => (
          <li key={`c-${c.name}`} className="ask-card"><span className="ask-kind">사례</span><strong>{c.name}</strong><p>{c.what ?? '결정 내용은 외국어 원문이라 표시하지 않습니다.'}</p></li>
        ))}
        {ev.voc.map((v) => (
          <li key={`v-${v.reason}`} className="ask-card"><span className="ask-kind">후기</span><strong>{v.reason}</strong>{v.quote ? <p>“{v.quote}”</p> : <p>원문은 표시할 수 없는 글입니다.</p>}</li>
        ))}
        {ev.rules.map((r) => (
          <li key={`r-${r.title}`} className="ask-card"><span className="ask-kind">규칙</span><strong>{r.title}</strong><p>{r.detail}</p></li>
        ))}
      </ul>
    </details>
  )
}

function History({ items, current }: { items: Conversation[] | null; current: string | null }) {
  return (
    <nav aria-label="최근 대화" className="ask-history">
      {/* 전체 로드 — 주소만 바꾼 화면에서 눌러도 대화 상태가 확실히 비워진다. */}
      <a href="/ask" className="pub-btn">새 대화</a>
      {items === null ? <p className="ask-muted">대화 목록 확인 불가</p>
        : items.length === 0 ? <p className="ask-muted">아직 대화가 없습니다.</p>
          : (
            <ul>
              {items.map((c) => (
                <li key={c.id}><a href={`/ask?c=${c.id}`} aria-current={c.id === current ? 'page' : undefined}><span>{c.title}</span></a></li>
              ))}
            </ul>
          )}
    </nav>
  )
}

export function AskClient({ conversations, initialMessages, initialId, loadError }: {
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
  const sheet = useRef<HTMLDialogElement>(null)
  const end = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLTextAreaElement>(null)
  const busy = step !== null
  const talking = messages.length > 0

  useEffect(() => { if (messages.length) end.current?.scrollIntoView({ block: 'end' }) }, [messages])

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
        return rollback(j.code ?? 'server', j.error ?? '요청에 실패했습니다.')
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
      if (!finished) throw new Error('답변이 중간에 끊겼습니다.')
    } catch (e) {
      const message = e instanceof Error && /[가-힣]/.test(e.message) ? e.message : '연결에 실패했습니다.'
      if (!accepted) return rollback('network', message)
      setMessages((all) => (all[all.length - 1]?.role === 'assistant' && !all[all.length - 1].content ? all.slice(0, -1) : all))
      setError({ code: 'server', message })
    } finally {
      setStep(null)
      input.current?.focus()
    }
  }

  const composer = (
    <form className="ask-composer" onSubmit={(e) => { e.preventDefault(); void send(text) }}>
      <label htmlFor="ask-input" className="ask-sr">질문</label>
      <textarea
        id="ask-input" name="question" ref={input} className="pub-field ask-input" rows={talking ? 2 : 4} maxLength={QUESTION_MAX}
        value={text} placeholder="만들고 있는 소프트웨어에 대해 물어보세요…" autoComplete="off"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          // 한글 조합 중의 Enter 는 글자 확정이다 — 전송하지 않는다.
          if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(text) }
        }}
      />
      <div className="ask-composer-foot">
        <span className="ask-muted">Enter 전송 · Shift+Enter 줄바꿈</span>
        <button type="submit" className="pub-btn pub-btn--primary" disabled={busy}>{busy ? '답하는 중…' : '보내기'}<IconArrowRight /></button>
      </div>
    </form>
  )

  const alert = error ? (
    <div className="ask-alert" role="alert">
      <strong>{error.code === 'limit' || error.code === 'cap' ? '횟수 초과' : '오류'}</strong>
      <p>{error.message}</p>
    </div>
  ) : null

  return (
    <div className="ask">
      <aside className="ask-side"><History items={list} current={id} /></aside>
      <button type="button" className="pub-btn ask-sheet-open" onClick={() => sheet.current?.showModal()}>최근 대화</button>
      <dialog ref={sheet} className="ask-sheet" aria-label="최근 대화" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
        <div className="ask-sheet-body">
          <button type="button" className="pub-btn ask-sheet-close" aria-label="닫기" onClick={() => sheet.current?.close()}><IconX /></button>
          <History items={list} current={id} />
        </div>
      </dialog>

      <div className={talking ? 'ask-main ask-main--talk' : 'ask-main'}>
        {talking ? (
          <>
            <h1 className="ask-sr">소프트웨어에게 물어보기</h1>
            <ol className="ask-log">
              {messages.map((m, i) => (
                <li key={i} className={m.role === 'user' ? 'ask-q' : 'ask-a'}>
                  <span className="ask-sr">{m.role === 'user' ? '내 질문' : '답변'}</span>
                  {m.content ? <p className="ask-text">{m.content}</p> : (
                    <div className="ask-wait"><p className="ask-muted">{step ?? ''}…</p><div className="ask-skel" /><div className="ask-skel ask-skel--short" /></div>
                  )}
                  {m.role === 'assistant' && m.evidence ? <EvidenceView ev={m.evidence} /> : null}
                </li>
              ))}
            </ol>
            <div className="ask-dock">{alert}{composer}<div ref={end} /></div>
          </>
        ) : (
          <div className="ask-start">
            <h1 className="ask-title">소프트웨어에게 물어보기</h1>
            <p className="ask-lead">사례와 후기, 점검 규칙을 근거로 답합니다. 근거가 없으면 없다고 말합니다.</p>
            {alert}
            {composer}
            <ul className="ask-chips">
              {CHIPS.map((c) => <li key={c}><button type="button" disabled={busy} onClick={() => void send(c)}>{c}</button></li>)}
            </ul>
          </div>
        )}
        <p className="ask-sr" role="status">{status}</p>
      </div>
    </div>
  )
}
