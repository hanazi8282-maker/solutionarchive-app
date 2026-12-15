// v71fd 단계 G-4 — 한 번 클릭 응답·실행 결과 1문항 저장. 표: 20261215000002(적용 대기). 스위치 SOLUTION_FEEDBACK_ENABLED=on 이 아니면 경로가 404.
// 추가 전용(INSERT 만, 중복은 무시). 조회·저장 실패는 던진다 — "응답 없음"으로 접지 않는다(§7.1).
import { createHash, randomBytes } from 'node:crypto'
import { db } from '../consult/runs.ts'
import { CHOICES, isOn, slotOf, type Choice } from './compose.ts'

export const feedbackEnabled = () => isOn(process.env.SOLUTION_FEEDBACK_ENABLED)
export const newToken = () => randomBytes(16).toString('hex')
export const isToken = (t: string) => /^[0-9a-f]{32}$/.test(t)
export const RESULT_MAX = 2000

export type Parsed = { ok: true; choice: Choice; slot: string; text: string | null } | { ok: false; code: 'choice' | 'slot' | 'text' }
/** 쿼리·폼 값 검사. result 는 글이 있어야 하고, 3종 클릭은 카드 자리(h·b0~b9)가 있어야 한다. */
export function parseFeedback(a: unknown, c: unknown, text: unknown): Parsed {
  const choice = String(a ?? '') as Choice
  if (!(choice in CHOICES) && choice !== 'result') return { ok: false, code: 'choice' }
  if (choice === 'result') {
    const t = String(text ?? '').trim()
    return t && t.length <= RESULT_MAX ? { ok: true, choice, slot: '', text: t } : { ok: false, code: 'text' }
  }
  const slot = String(c ?? '')
  return /^(h|b\d)$/.test(slot) ? { ok: true, choice, slot, text: null } : { ok: false, code: 'slot' }
}

/** 저장. 묶음을 못 찾으면 'unknown_send', 자리에 카드가 없으면 'unknown_slot'. 같은 클릭 두 번은 첫 행 유지. */
export async function recordFeedback(token: string, p: Extract<Parsed, { ok: true }>, ua: string): Promise<'ok' | 'unknown_send' | 'unknown_slot'> {
  const sb = await db()
  const { data: send, error } = await sb.from('solution_sends').select('id,huk_card_id,basic_card_ids').eq('token', token).maybeSingle()
  if (error) throw new Error(`묶음 조회 실패: ${error.message}`)
  if (!send) return 'unknown_send'
  const card = p.choice === 'result' ? null : slotOf(send.huk_card_id as string | null, (send.basic_card_ids as string[]) ?? [], p.slot)
  if (p.choice !== 'result' && !card) return 'unknown_slot'
  const row = { send_id: send.id, card_id: card, choice: p.choice, result_text: p.text, ua_hash: createHash('sha256').update(ua).digest('hex').slice(0, 16) }
  const q = p.choice === 'result' ? sb.from('solution_feedback').insert(row) : sb.from('solution_feedback').upsert(row, { onConflict: 'send_id,card_id,choice', ignoreDuplicates: true })
  const { error: e2 } = await q
  if (e2) throw new Error(`응답 저장 실패: ${e2.message}`)
  return 'ok'
}
