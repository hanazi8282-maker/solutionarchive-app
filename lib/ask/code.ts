// 로그인 코드 모양(v71ez). 화면과 서버가 같이 쓴다. import 없음.
// ⚠️ Supabase Authentication 의 Email OTP Length 가 6 이어야 맞는다(기본값이 8 인 프로젝트가 있다).
export const CODE_LENGTH = 6
/** 입력·붙여넣기에서 숫자만 남긴다. */
export const cleanCode = (raw: string) => raw.replace(/\D/g, '').slice(0, CODE_LENGTH)
export const isCode = (s: string) => s.length === CODE_LENGTH && cleanCode(s) === s
