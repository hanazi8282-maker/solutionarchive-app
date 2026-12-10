'use client'

// 회사 정보 설문(v71ex §5·§6) — 온보딩(new)과 수정(edit)이 같이 쓴다. 최종 검사는 서버(PUT /api/ask/profile).
import { useEffect, useState } from 'react'
import { AGE_CHECK, CONSENT_CHECK, CONSENT_LINES, QUESTIONS, STEP_INTRO, validateAnswers, type Answers, type Others, type Question } from '@/lib/ask/survey'

const DRAFT_KEY = 'ask-survey-draft'
const keysOf = (required: boolean) => QUESTIONS.filter((q) => q.required === required).map((q) => q.key)

export function SurveyForm({ mode, email, initial }: { mode: 'new' | 'edit'; email: string; initial?: { answers: Answers; others: Others } }) {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<Answers>(initial?.answers ?? {})
  const [others, setOthers] = useState<Others>(initial?.others ?? {})
  const [consent, setConsent] = useState(false)
  const [age, setAge] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [failed, setFailed] = useState('')
  const [busy, setBusy] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [dirty, setDirty] = useState(false)

  // 수정 화면은 임시저장이 없어, 저장 전에 나가려 하면 묻는다.
  useEffect(() => {
    if (mode !== 'edit' || !dirty) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [mode, dirty])

  // 새로고침해도 입력이 남게. 수정 화면은 저장된 값이 우선이다.
  useEffect(() => {
    if (mode === 'new') try {
      const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as { answers: Answers; others: Others } | null
      // 서버 렌더와 첫 화면을 같게 한 뒤 불러온다.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (d) { setAnswers(d.answers ?? {}); setOthers(d.others ?? {}) }
    } catch { /* 임시저장 없음 */ }
    setLoaded(true)
  }, [mode])
  useEffect(() => {
    if (mode === 'new' && loaded) try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, others })) } catch { /* 저장 못 해도 계속 */ }
  }, [answers, others, mode, loaded])

  function show(found: Record<string, string>) {
    setErrors(found)
    const first = Object.keys(found)[0]
    // 화면에 오류가 그려진 뒤 그 질문으로 옮긴다.
    if (first) requestAnimationFrame(() => {
      const box = document.getElementById(`sv-${first}`)
      box?.scrollIntoView({ block: 'center' })
      box?.querySelector<HTMLElement>('input, textarea')?.focus()
    })
  }

  function next() {
    const v = validateAnswers(answers, others, keysOf(true))
    const found = v.ok ? {} : { ...v.errors }
    if (mode === 'new' && !(consent && age)) found.consent = '두 항목에 모두 동의해 주세요.'
    if (Object.keys(found).length) return show(found)
    setErrors({})
    setStep(1)
    window.scrollTo(0, 0)
  }

  async function save(skipOptional: boolean) {
    const keys = skipOptional ? keysOf(true) : undefined
    const v = validateAnswers(answers, others, keys)
    if (!v.ok) { if (Object.keys(v.errors).some((k) => k.startsWith('q'))) setStep(0); return show(v.errors) }
    const picked = Object.fromEntries(Object.entries(answers).filter(([k]) => !keys || keys.includes(k)))
    setBusy(true)
    setFailed('')
    try {
      const res = await fetch('/api/ask/profile', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers: picked, others, consent, age }) })
      if (!res.ok) {
        const j = (await res.json().catch(() => ({}))) as { error?: string; errors?: Record<string, string> }
        setBusy(false)
        setFailed(j.error ?? '저장하지 못했습니다. 다시 시도해 주세요.')
        if (j.errors) show(j.errors)
        return
      }
      try { sessionStorage.removeItem(DRAFT_KEY) } catch { /* 무시 */ }
      if (mode === 'new') return window.location.assign('/ask')
      setBusy(false)
      setSaved(true)
      setDirty(false)
    } catch {
      setBusy(false)
      setFailed('저장하지 못했습니다. 다시 시도해 주세요.')
    }
  }

  const set = (key: string, value: string | string[]) => { setSaved(false); setDirty(true); setAnswers((a) => ({ ...a, [key]: value })); setErrors((e) => { const rest = { ...e }; delete rest[key]; return rest }) }

  function field(q: Question) {
    const value = answers[q.key]
    const text = typeof value === 'string' ? value : ''
    const list = Array.isArray(value) ? value : []
    const describe = [q.desc ? `sv-${q.key}-desc` : '', errors[q.key] ? `sv-${q.key}-err` : ''].filter(Boolean).join(' ') || undefined
    const otherOn = q.other && (text === q.other || list.includes(q.other))
    return (
      <fieldset className="sv-q" id={`sv-${q.key}`} key={q.key} aria-describedby={describe}>
        <legend>{q.title}{!q.required ? <span className="sv-badge">선택</span> : null}</legend>
        {q.desc ? <p className="ask-muted" id={`sv-${q.key}-desc`}>{q.desc}</p> : null}
        {q.type === 'text' ? <input className="ask-field" name={q.key} autoComplete="off" aria-label={q.title} value={text} maxLength={2000} placeholder={q.placeholder} onChange={(e) => set(q.key, e.target.value)} /> : null}
        {q.type === 'textarea' ? <textarea className="ask-field" name={q.key} autoComplete="off" aria-label={q.title} rows={4} value={text} maxLength={2000} placeholder={q.placeholder} onChange={(e) => set(q.key, e.target.value)} /> : null}
        {q.unknown ? <button type="button" className="sv-chip" onClick={() => set(q.key, '모름')}>모름</button> : null}
        {q.options ? (
          <div className="sv-options">
            {q.options.map((o) => {
              const on = q.type === 'checkbox' ? list.includes(o) : text === o
              return (
                <label key={o} className="sv-option" data-on={on || undefined}>
                  <input type={q.type === 'checkbox' ? 'checkbox' : 'radio'} name={q.key} checked={on}
                    disabled={q.type === 'checkbox' && !on && list.length >= (q.max ?? Infinity)}
                    onChange={() => set(q.key, q.type === 'checkbox' ? (on ? list.filter((x) => x !== o) : [...list, o]) : o)} />
                  <span>{o}</span>
                </label>
              )
            })}
          </div>
        ) : null}
        {q.max ? <p className="ask-muted">{q.max}개까지 고를 수 있습니다.</p> : null}
        {otherOn ? <input className="ask-field" name={`${q.key}-other`} autoComplete="off" aria-label={`${q.title} 직접 입력`} placeholder="직접 입력…" maxLength={200} value={others[q.key] ?? ''} onChange={(e) => { setDirty(true); setOthers((o) => ({ ...o, [q.key]: e.target.value })) }} /> : null}
        {errors[q.key] ? <p className="sv-error" id={`sv-${q.key}-err`} role="alert">{errors[q.key]}</p> : null}
      </fieldset>
    )
  }

  const questions = QUESTIONS.filter((q) => q.required === (step === 0))

  return (
    <main className="sv">
      <form className="sv-card" noValidate onSubmit={(e) => { e.preventDefault(); if (step === 0) next(); else void save(false) }}>
        <h1>{mode === 'new' ? '회사 정보' : '회사 정보 수정'}</h1>
        <ol className="sv-steps" aria-label="진행 단계">
          <li aria-current={step === 0 ? 'step' : undefined}>1 필수</li>
          <li aria-current={step === 1 ? 'step' : undefined}>2 선택</li>
        </ol>
        {STEP_INTRO[step].map((p) => <p className="ask-muted" key={p}>{p}</p>)}
        {questions.map((q, i) => (
          <div key={q.key}>
            {field(q)}
            {step === 0 && i === 0 ? (
              <div className="sv-q">
                <label htmlFor="sv-email" className="sv-label">로그인한 이메일</label>
                <input id="sv-email" name="email" autoComplete="off" spellCheck={false} className="ask-field" value={email} readOnly />
              </div>
            ) : null}
          </div>
        ))}
        {step === 0 && mode === 'new' ? (
          <fieldset className="sv-q" id="sv-consent">
            <legend className="ask-sr">동의</legend>
            <div className="sv-consent">{CONSENT_LINES.map((l) => <p key={l}>{l}</p>)}</div>
            <label className="sv-option" data-on={consent || undefined}><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /><span>{CONSENT_CHECK}</span></label>
            <label className="sv-option" data-on={age || undefined}><input type="checkbox" checked={age} onChange={(e) => setAge(e.target.checked)} /><span>{AGE_CHECK}</span></label>
            {errors.consent ? <p className="sv-error" role="alert">{errors.consent}</p> : null}
          </fieldset>
        ) : null}
        <p className="sv-error" aria-live="polite">{failed}</p>
        {saved ? <p role="status">저장했습니다. <a href="/ask">질문하러 가기</a></p> : null}
        <div className="sv-actions">
          {step === 0 ? <button type="submit" className="ask-btn ask-btn--primary">다음</button> : (
            <>
              <button type="button" className="ask-btn" onClick={() => setStep(0)}>이전</button>
              {mode === 'new' ? <button type="button" className="ask-btn" disabled={busy} onClick={() => void save(true)}>건너뛰고 시작하기</button> : null}
              <button type="submit" className="ask-btn ask-btn--primary" disabled={busy}>{busy ? '저장 중…' : mode === 'new' ? '저장하고 시작하기' : '저장'}</button>
            </>
          )}
        </div>
      </form>
    </main>
  )
}
