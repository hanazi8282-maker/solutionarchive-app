-- 롤백: 설문 답이 함께 지워진다. 행이 있으면 먼저 내보낸 뒤 실행한다.
drop table if exists public.ask_company_profiles;
