-- v71fd 단계 H §10.7: 가벼운 지식 그래프 + 빈자리 표. 뷰 2개만 만든다(추가 전용, 기존 표·행 무변경).
-- 상태: 미적용(서브에이전트 작성). 적용은 역할 세션이 §10.2 절차로 — 뷰 생성뿐이라 예외 1~8 에 걸리지 않는다.
--
-- kg_card_relations: 업종(domain) – 단계(stage) – 장(chapter) – 하위주제(sub_topic) – 방법(mechanism_norm) – 결과 종류/지표 결.
--   한 행 = 그 조합의 카드 수. 목적 검색이 "같은 방법, 다른 업종"을 찾을 때 이 뷰를 읽는다.
-- kg_gap_table: 같은 축에서 카드 수가 적은 칸부터(단계 H 수집 순서의 근거).
--
-- ⚠️ 지시서는 sub_topic_norm 을 "이미 있다"고 적었지만 이 리포 마이그에는 없다(2026-12-15 grep). 그래서 원본 sub_topic 을 쓴다.
-- ⚠️ 문제 종류 5분류(단계 B)·해결 가지(단계 D) 칸은 아직 없다. 생기면 이 두 뷰에 GROUP BY 축으로 더한다(뷰 재정의 = 비파괴).

CREATE OR REPLACE VIEW public.kg_card_relations WITH (security_invoker = true) AS
SELECT COALESCE(s.domain, 'unknown')          AS domain,
       s.stage,
       e.chapter,
       COALESCE(e.sub_topic, 'unknown')       AS sub_topic,
       COALESCE(e.mechanism_norm, 'unknown')  AS mechanism_norm,
       e.result_class,
       COALESCE(e.result_grain, 'unknown')    AS result_grain,
       count(*)                               AS cards,
       count(*) FILTER (WHERE e.result_class IN ('negative','mixed')) AS cards_fail_or_mixed,
       count(DISTINCT e.source_key)           AS sources
FROM public.ss_episode_tags_current e
JOIN public.ss_story_labels_current s
  ON s.source_key = e.source_key AND s.slug = e.slug AND s.label_run = e.label_run
GROUP BY 1, 2, 3, 4, 5, 6, 7;

CREATE OR REPLACE VIEW public.kg_gap_table WITH (security_invoker = true) AS
SELECT stage, chapter, mechanism_norm,
       sum(cards)               AS cards,
       sum(cards_fail_or_mixed) AS cards_fail_or_mixed,
       count(DISTINCT domain)   AS domains
FROM public.kg_card_relations
GROUP BY stage, chapter, mechanism_norm
ORDER BY sum(cards) ASC;

REVOKE ALL ON public.kg_card_relations, public.kg_gap_table FROM anon, authenticated;

-- 확인(양성): SELECT count(*) FROM public.kg_card_relations;  SELECT * FROM public.kg_gap_table WHERE stage IN ('prelaunch','zero_rev') LIMIT 20;
-- 확인(음성): SELECT has_table_privilege('anon','public.kg_card_relations','SELECT');  -- false 여야 한다
