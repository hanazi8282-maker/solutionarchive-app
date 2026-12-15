-- 20261215000002 되돌리기. 이 마이그가 만든 새 보기 2개·표 3개만 지운다(기존 표 무관).
-- ⚠️ 발송이 시작된 뒤라면 응답 행이 함께 사라진다 — 그때는 §10.2 예외 1(데이터 삭제)이므로 사람 판단 뒤에만 돌린다.
DROP VIEW IF EXISTS public.solution_case_candidates;
DROP VIEW IF EXISTS public.solution_send_status;
DROP TABLE IF EXISTS public.card_failure_points;
DROP TABLE IF EXISTS public.solution_feedback;
DROP TABLE IF EXISTS public.solution_sends;
