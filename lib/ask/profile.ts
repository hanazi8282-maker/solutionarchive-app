// 회사 정보 설문 저장(ask_company_profiles). 서버만 접근하고 세션 이메일로만 거른다.
// 답·이메일은 로그에 남기지 않는다.
import { db } from '../consult/runs.ts'
import { CONSENT_VERSION, SURVEY_VERSION, type Answers } from './survey.ts'

export type Profile = { answers: Answers; companyName: string }

export async function getProfile(email: string): Promise<Profile | null> {
  const { data, error } = await (await db())
    .from('ask_company_profiles').select('company_name,answers').eq('owner_email', email.toLowerCase()).maybeSingle()
  if (error) throw new Error(`회사 정보 조회 실패: ${error.message}`)
  return data ? { answers: data.answers as Answers, companyName: data.company_name as string } : null
}

/** 새로 저장 — 동의·시각은 서버가 채운다. */
export async function createProfile(email: string, answers: Answers): Promise<void> {
  const now = new Date().toISOString()
  const { error } = await (await db()).from('ask_company_profiles').upsert({
    owner_email: email.toLowerCase(), company_name: String(answers.q1), answers,
    survey_version: SURVEY_VERSION, consent_version: CONSENT_VERSION, consented_at: now, age_confirmed: true, required_done_at: now,
  }, { onConflict: 'owner_email', ignoreDuplicates: true })
  if (error) throw new Error(`회사 정보 저장 실패: ${error.message}`)
}

/** 수정 — 동의 기록은 건드리지 않는다. */
export async function updateProfile(email: string, answers: Answers): Promise<void> {
  const { error } = await (await db()).from('ask_company_profiles')
    .update({ company_name: String(answers.q1), answers, survey_version: SURVEY_VERSION, updated_at: new Date().toISOString() })
    .eq('owner_email', email.toLowerCase())
  if (error) throw new Error(`회사 정보 저장 실패: ${error.message}`)
}
