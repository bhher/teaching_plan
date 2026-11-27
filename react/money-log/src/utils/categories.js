/**
 * 수입·지출 카테고리 목록 (한곳에서만 관리)
 * TransactionForm, SearchFilter에서 공통으로 씁니다.
 */

export const INCOME_CATEGORIES = ['월급', '용돈', '부수입', '이자', '기타'];

export const EXPENSE_CATEGORIES = [
  '식비',
  '교통비',
  '쇼핑',
  '주거비',
  '통신비',
  '의료비',
  '문화생활',
  '교육비',
  '기타',
];

/** 유형에 맞는 카테고리 배열 반환 */
export function getCategoriesByType(type) {
  if (type === 'income') return INCOME_CATEGORIES;
  return EXPENSE_CATEGORIES;
}

/** 필터용: 수입+지출 전체 */
export const ALL_CATEGORIES = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
