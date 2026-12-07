/**
 * /ask 전용 심볼·록업·아이콘(2026-12-07 지시서 2.2·2.7). 리포에 심볼 SVG 가 없어(브랜드는 글자 "SOLUTION ARCHIVE" 뿐) 새로 둔다.
 * 심볼은 임시안 — 정식 로고가 정해지면 SaMark 안의 도형만 바꾼다. 색은 currentColor, 맨 위 막대만 .sa-mark-top(액센트).
 */
import type { ReactNode } from 'react'

export function SaMark({ size = 24, title }: { size?: 24 | 28 | 36; title?: string }) {
  return (
    <svg className="sa-mark" width={size} height={size} viewBox="0 0 24 24" fill="currentColor"
      role={title ? 'img' : undefined} aria-label={title} aria-hidden={title ? undefined : true} focusable="false">
      <rect className="sa-mark-top" x="8" y="3" width="13" height="4" rx="2" />
      <rect x="3" y="10" width="18" height="4" rx="2" />
      <rect x="3" y="17" width="13" height="4" rx="2" />
    </svg>
  )
}

/** 워드마크는 실제 글자(Inter). lg 36 · md 28 · sm 24 심볼. 767px 이하의 md 축소는 CSS 가 맡는다. */
export function SaLockup({ size = 'lg', as: Tag = 'span', className }: { size?: 'sm' | 'md' | 'lg'; as?: 'h1' | 'span'; className?: string }) {
  return (
    <Tag className={`sa-lockup sa-lockup--${size}${className ? ` ${className}` : ''}`}>
      <SaMark size={size === 'lg' ? 36 : size === 'md' ? 28 : 24} />
      <span className="sa-lockup-word" translate="no">Solution Archive</span>
    </Tag>
  )
}

function Icon({ children, size = 22 }: { children: ReactNode; size?: number }) {
  return (
    <svg className="ask-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>
  )
}

export const IconMenu = () => <Icon><path d="M4 8h16M4 16h10" /></Icon>
export const IconPlus = () => <Icon><path d="M12 5v14M5 12h14" /></Icon>
export const IconEnter = () => <Icon><path d="M19 6v6a3 3 0 0 1-3 3H6" /><path d="M10 11l-4 4 4 4" /></Icon>
export const IconClose = () => <Icon><path d="M6 6l12 12M18 6L6 18" /></Icon>
export const IconChevron = () => <Icon size={16}><path d="M6 9l6 6 6-6" /></Icon>
export const IconWarn = () => <Icon size={20}><circle cx="12" cy="12" r="9" /><path d="M12 8v5" /><path d="M12 16.5v.01" /></Icon>
export const IconClock = () => <Icon size={20}><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></Icon>
export const IconDrawer = () => <Icon><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M4 12h16M10 8h4M10 16h4" /></Icon>
/** 인사이트(지시서에 없는 항목이라 새로 그림): 오르는 꺾은선. */
export const IconTrend = () => <Icon><path d="M4 19h16" /><path d="M5 15l4-4 3 3 6-7" /></Icon>
