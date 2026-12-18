// 회사 정보 설문 정본(v71ex §6, Tally VpPle6 그대로) — 화면과 서버가 같이 쓴다. import 없음(셀프테스트가 node 로 부른다).
// 문구는 지시서에서 옮긴 것이다. 임의로 고치지 마라.

export type Question = {
  key: string
  required: boolean
  type: 'text' | 'textarea' | 'radio' | 'checkbox'
  title: string
  desc?: string
  placeholder?: string
  options?: string[]
  /** 고르면 직접 입력칸이 열리는 선택지 */
  other?: string
  max?: number
  /** 숫자 질문: "모름" 빠른 선택 */
  unknown?: boolean
}

/** v71fd 단계 B-5 스위치: "지금 가장 풀고 싶은 사업 문제" 1문항(선택 질문 맨 앞). 기본 꺼짐. 빌드 때 값이 박힌다(NEXT_PUBLIC). */
export const TOP_PROBLEM_ON = process.env.NEXT_PUBLIC_ASK_TOP_PROBLEM === '1'
export const SURVEY_VERSION = TOP_PROBLEM_ON ? 'v2' : 'v1'
export const CONSENT_VERSION = 'v1'
export const ANSWER_LIMIT = 2000
const NOT_MONTHLY = '월 결제가 아님 (예: 연 12만 원, 건당 5천 원)'

export const STEP_INTRO = [
  [
    '이 정보로 답변을 귀사 숫자에 맞춰 드립니다. 필수 5문항, 약 2분입니다.',
    "장부를 열어 보실 필요 없습니다. 기억나는 어림값이면 충분하고, 모르는 칸은 '모름'이라고 적어 주세요. 어림값은 답변에서도 어림값으로 다룹니다. 손님의 이름·연락처 같은 개인정보는 적지 말아 주세요.",
  ],
  [`여기부터는 선택 질문 ${TOP_PROBLEM_ON ? 7 : 6}개입니다. 모두 건너뛰셔도 서비스를 쓰실 수 있습니다. 답해 주시는 만큼 답변이 귀사에 더 맞아집니다.`],
]

export const CONSENT_LINES = [
  '개인정보 수집·이용 안내',
  '· 수집 항목: 로그인 이메일, 회사(서비스) 이름, 설문에 적어 주신 답변, 질문 내용',
  '· 이용 목적: 맞춤 답변 제공, 서비스 품질 개선, 서비스 관련 회신',
  '· 보존 기간: 탈퇴 또는 삭제 요청 시까지 (최대 3년)',
  '· 답변을 만들기 위해 입력하신 내용이 AI 모델 제공사(Anthropic, 미국)의 처리 과정에 전달됩니다.',
  '· 회사 이름을 뺀 통계로만 서비스 개선에 사용하며, 외부에 공개하거나 제3자에게 제공하지 않습니다.',
  '· 열람·삭제 요청: hanazi8282@gmail.com',
  '동의를 거부하실 수 있으나, 거부하시면 서비스를 이용하실 수 없습니다.',
]
export const CONSENT_CHECK = '[필수] 위 내용에 동의합니다'
export const AGE_CHECK = '[필수] 만 14세 이상입니다'

const TOP_PROBLEM: Question = { key: 'o0', required: false, type: 'textarea', title: '지금 가장 풀고 싶은 사업 문제는 무엇인가요?', desc: '한두 줄이면 됩니다. 앱 오류 같은 기술 문제보다, 손님을 모으거나 결제로 이어지게 하는 일처럼 사업에서 막힌 곳을 적어 주세요. 이 답을 가장 먼저 다룹니다.', placeholder: '예: 무료로 쓰는 분은 느는데 유료로 넘어오는 분이 거의 없습니다' }

export const QUESTIONS: Question[] = [
  { key: 'q1', required: true, type: 'text', title: '회사(서비스) 이름', placeholder: '예: 서비스 이름' },
  { key: 'q2', required: true, type: 'text', unknown: true, title: '지난 한 달 동안 새로 가입한 사람(곳)은 몇 명쯤인가요?', desc: "앱 설치·체험 신청·매장 가입 등 귀사가 '새 손님'으로 세는 기준이면 되고, 어림값이면 됩니다.", placeholder: '예: 지난달 약 1,200명' },
  { key: 'q3', required: true, type: 'text', unknown: true, title: '그중 핵심 기능을 한 번이라도 써 본 사람은 몇 명쯤인가요?', desc: "예: 첫 녹음을 끝낸 사람, 첫 전사를 받은 사람, 마켓 연동을 마친 곳. 정확히 모르면 '절반쯤'처럼 적거나 '모름'이라고 적어 주세요.", placeholder: '예: 약 300명' },
  { key: 'q4', required: true, type: 'text', unknown: true, title: '지난 한 달 동안 새로 유료 결제를 시작한 사람(곳)은 몇 명쯤인가요?', desc: '기존 손님의 재결제는 빼고, 처음 결제한 경우만 세어 주세요.', placeholder: '예: 약 40명' },
  { key: 'q5', required: true, type: 'radio', title: '손님 한 명(한 곳)이 한 달에 내는 돈은 보통 얼마인가요?', desc: '여러 요금제가 있으면 가장 많이 팔리는 요금제 기준으로 골라 주세요.', options: ['1만 원 미만', '1만~3만 원', '3만~10만 원', '10만~30만 원', '30만 원 이상', NOT_MONTHLY], other: NOT_MONTHLY },
  ...(TOP_PROBLEM_ON ? [TOP_PROBLEM] : []),
  { key: 'o1', required: false, type: 'radio', title: '두 달 전에 결제를 시작한 손님 10명 중, 지금도 결제 중인 사람은 몇 명쯤인가요?', options: ['0~2명', '3~5명', '6~8명', '9~10명', '연 결제·건당 결제라 해당 없음', '모르겠음'] },
  { key: 'o2', required: false, type: 'text', title: '돈을 가장 많이, 오래 내는 손님은 어떤 사람(곳)인가요?', desc: '예: 직원 5명 안팎 카페 사장님. 회사·팀 단위로 사는 곳이 있으면 함께 적어 주세요.', placeholder: '예: 직원 5~10명 식당 사장님' },
  { key: 'o3', required: false, type: 'checkbox', max: 2, title: '새 손님이 가장 많이 오는 곳을 두 군데까지 골라 주세요', options: ['네이버·구글 검색', '앱스토어 검색', '지인 소개·입소문', '유료 광고', 'SNS·콘텐츠', '커뮤니티·카페', '직접 영업', '제휴·마켓 입점', '모르겠음', '기타'], other: '기타' },
  { key: 'o4', required: false, type: 'textarea', title: '최근 그만둔 손님들이 가장 많이 남긴 그만둔 이유 상위 2개는 무엇인가요?', desc: '기억나는 대로 한두 줄이면 충분합니다. 그 손님들이 대신 쓰는 방법(엑셀·카톡, 범용 AI, 다른 앱, 사람에게 맡기기 등)이 짐작이 된다면 함께 적어 주세요. 모르면 이유만 적어도 됩니다. 손님 이름·연락처는 빼고 적어 주세요.', placeholder: '1) 쓰기 번거로워서  2) 필요할 때만 써서  (대신 쓰는 방법: 엑셀에 직접 적는 것 같습니다)' },
  { key: 'o5', required: false, type: 'textarea', title: '지난 3개월 동안 손님을 늘리려고 시도한 일 3가지와 결과를 적어 주세요', desc: "한 줄씩 3줄이면 됩니다. '무엇을 + 얼마 동안 + 결과' 순서로 적어 주세요. 잘 안 된 것도 좋습니다. 이미 해 본 방법은 다시 권하지 않기 위한 질문입니다.", placeholder: '1) 인스타 광고 한 달 → 가입은 늘었지만 결제는 그대로  2) 블로그 4개 → 문의 없음  3) 무료 체험 7일로 늘림 → 결제 조금 증가' },
  { key: 'o6', required: false, type: 'radio', title: '앞으로 4주 동안 새 방법을 시험한다면, 어느 범위까지 가능한가요?', desc: '가장 현실적인 한 가지만 골라 주세요. 이 범위 안에서만 제안합니다.', options: ['문구·메시지만 바꾸기 (개발 없이, 대표 혼자 가능)', '화면·기능까지 조금 고치기 (개발 시간 있음)', '광고비를 써서 시험하기 (월 30만 원 이하)', '화면 수정과 광고비 모두 가능', '지금은 시간·돈 모두 어려움'] },
]

/** 저장 형태: 글은 문자열, 체크박스는 문자열 배열, 직접 입력 선택지는 "선택지: 입력값". */
export type Answers = Record<string, string | string[]>
export type Others = Record<string, string>

const clean = (v: unknown) => (typeof v === 'string' ? v.replace(/<\/?[a-zA-Z!][^>]*>/g, '').trim() : '')

export type Validation = { ok: true; answers: Answers } | { ok: false; errors: Record<string, string> }

/** keys 를 주면 그 문항만 검사한다(1단계 화면용). 서버는 전체를 검사한다. */
export function validateAnswers(input: unknown, others: unknown, keys?: string[]): Validation {
  const raw = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const extra = (others && typeof others === 'object' ? others : {}) as Record<string, unknown>
  const answers: Answers = {}
  const errors: Record<string, string> = {}
  for (const q of QUESTIONS) {
    if (keys && !keys.includes(q.key)) continue
    const picked = q.type === 'checkbox'
      ? (Array.isArray(raw[q.key]) ? (raw[q.key] as unknown[]).map(clean).filter(Boolean) : [])
      : [clean(raw[q.key])].filter(Boolean)
    if (!picked.length) {
      if (q.required) errors[q.key] = '이 질문에 답해 주세요.'
      continue
    }
    if (picked.some((v) => v.length > ANSWER_LIMIT)) { errors[q.key] = `${ANSWER_LIMIT.toLocaleString('ko-KR')}자 이내로 적어 주세요.`; continue }
    if (q.options && picked.some((v) => !q.options!.includes(v))) { errors[q.key] = '목록에서 골라 주세요.'; continue }
    if (q.max && picked.length > q.max) { errors[q.key] = `${q.max}개까지 고를 수 있습니다.`; continue }
    const note = clean(extra[q.key]).slice(0, ANSWER_LIMIT)
    if (q.other && picked.includes(q.other)) {
      if (!note) { errors[q.key] = '직접 입력칸을 채워 주세요.'; continue }
      picked[picked.indexOf(q.other)] = `${q.other}: ${note}`
    }
    answers[q.key] = q.type === 'checkbox' ? picked : picked[0]
  }
  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, answers }
}

/** 저장 값 → 화면 값(수정 화면용). */
export function splitAnswers(stored: Answers): { answers: Answers; others: Others } {
  const answers: Answers = {}
  const others: Others = {}
  for (const q of QUESTIONS) {
    const v = stored[q.key]
    if (v === undefined) continue
    const un = (s: string) => {
      if (q.other && s.startsWith(`${q.other}: `)) { others[q.key] = s.slice(q.other.length + 2); return q.other }
      return s
    }
    answers[q.key] = Array.isArray(v) ? v.map(un) : un(v)
  }
  return { answers, others }
}

const LABEL: Record<string, string> = {
  o0: '지금 가장 풀고 싶은 사업 문제(가장 먼저 다룰 것)',
  q1: '회사(서비스) 이름', q2: '지난 한 달 새 가입', q3: '그중 핵심 기능 사용', q4: '지난 한 달 새 유료 결제', q5: '손님 1곳의 월 결제액',
  o1: '두 달 전 결제 손님 10명 중 남은 수', o2: '가장 오래·많이 내는 손님', o3: '새 손님이 오는 곳', o4: '그만둔 이유', o5: '최근 3개월 시도와 결과', o6: '4주 안에 가능한 범위',
}

/** 모델에게 줄 회사 정보 요약. 답한 것만. */
export function companyContext(answers: Answers): string {
  // "가장 풀고 싶은 사업 문제"(o0)가 있으면 맨 위
  const order = [...QUESTIONS.filter((q) => q.key === 'o0'), ...QUESTIONS.filter((q) => q.key !== 'o0')]
  return order.flatMap((q) => {
    const v = answers[q.key]
    const text = Array.isArray(v) ? v.join(', ') : v
    return text ? [`- ${LABEL[q.key]}: ${text.slice(0, 300)}`] : []
  }).join('\n')
}
