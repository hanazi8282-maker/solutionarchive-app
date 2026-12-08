-- /ask 전용 사례 검색 함수(추가 전용). 기존 case_retrieve 는 컨설팅이 함께 써서 건드리지 않는다.
-- 문제: case_retrieve 는 `order by grade, company` 라 /ask 가 매번 이름순 앞쪽 회사만 받았다.
-- 이 함수: 거르는 조건은 case_retrieve 와 같고, 방식은 여러 개(p_mechanisms)를 받아 하나라도 겹치면 통과.
--   순서 = 요청한 방식과 겹치는 개수(많은 순) → 등급 → 질문별 고정 섞기 md5(case_id || p_seed).
--   분류·방식 조건이 없으면 겹침 수는 전부 0 이라, 그때는 관련도가 아니라 고르게 섞이는 효과뿐이다.
-- 호출: lib/ask/guard.ts retrieveAskCases(service_role). 함수가 없으면(이 파일 미적용) 기존 case_retrieve 로 돌아간다.
-- SECURITY INVOKER(기본) + search_path 고정, 실행 권한은 service_role 에만.
BEGIN;
CREATE OR REPLACE FUNCTION public.case_retrieve_ask(
  p_category text,
  p_mechanisms text[],
  p_outcome text,
  p_decision_keyword text,
  p_limit integer,
  p_seed text
)
RETURNS SETOF public.case_bank
LANGUAGE sql
STABLE
SET search_path = ''
AS $$
  select c.*
  from public.case_bank c
  where (p_category is null
         or (lower(p_category) in ('hr', 'hr_all') and c.category_l1 = 'HR·인사')
         or c.category_l2 = p_category
         or c.category_l1 ilike '%' || p_category || '%')
    and (p_mechanisms is null or cardinality(p_mechanisms) = 0 or c.mechanism && p_mechanisms)
    and (p_outcome is null or c.outcome = p_outcome)
    and (p_decision_keyword is null or concat_ws(' ', c.company, c.key_decision) ilike '%' || p_decision_keyword || '%')
  order by
    coalesce((select count(*) from unnest(c.mechanism) m where m = any(p_mechanisms)), 0) desc,
    c.grade,
    md5(c.case_id::text || coalesce(p_seed, ''))
  limit greatest(1, least(coalesce(p_limit, 20), 200));
$$;
REVOKE ALL ON FUNCTION public.case_retrieve_ask(text, text[], text, text, integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.case_retrieve_ask(text, text[], text, text, integer, text) TO service_role;
COMMIT;
-- 확인(양성): SELECT company, mechanism, grade FROM public.case_retrieve_ask('SaaS', ARRAY['pricing','subscription'], null, null, 6, 'a1');
--            → 두 방식을 다 가진 행이 먼저. 시드를 'b2' 로 바꾸면 같은 겹침 수·등급 안에서 순서가 바뀐다.
-- 확인(같은 조건): SELECT count(*) FROM public.case_retrieve_ask('SaaS', ARRAY['pricing'], null, null, 200, 'x')
--            = SELECT count(*) FROM public.case_retrieve('SaaS', 'pricing', null, null, 200);
-- 음성:      SELECT has_function_privilege('anon', 'public.case_retrieve_ask(text, text[], text, text, integer, text)', 'EXECUTE') = false;
