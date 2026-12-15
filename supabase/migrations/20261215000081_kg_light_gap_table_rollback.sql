-- 롤백: 새 뷰 2개만 지운다. 기존 표·데이터는 건드리지 않는다.
BEGIN;
DROP VIEW IF EXISTS public.kg_gap_table;
DROP VIEW IF EXISTS public.kg_card_relations;
COMMIT;
