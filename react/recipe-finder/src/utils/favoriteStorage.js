// ============================================================
// 역할: 즐겨찾기를 브라우저 localStorage 에 저장하고 읽어 오는 함수
// - localStorage 는 "글자(문자열)"만 저장할 수 있어서
//   저장할 때는 JSON.stringify, 읽을 때는 JSON.parse 로 변환합니다.
// - 브라우저를 껐다 켜거나 새로고침해도 데이터가 남아 있습니다.
// ============================================================

const STORAGE_KEY = 'recipe_favorites';

/** 저장된 즐겨찾기 읽기 (없거나 깨져 있으면 빈 배열) */
export function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

/** 즐겨찾기 목록 저장 */
export function saveFavorites(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}
