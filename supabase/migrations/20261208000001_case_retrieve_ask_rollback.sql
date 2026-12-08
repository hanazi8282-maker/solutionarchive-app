-- 되돌리기: 20261208000001_case_retrieve_ask.sql. 함수 하나만 지운다(데이터 없음).
-- 지운 뒤 /ask 는 자동으로 기존 case_retrieve 로 돌아간다(lib/ask/guard.ts retrieveAskCases 폴백).
DROP FUNCTION IF EXISTS public.case_retrieve_ask(text, text[], text, text, integer, text);
