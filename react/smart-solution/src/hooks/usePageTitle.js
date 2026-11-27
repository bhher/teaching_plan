// ============================================================
// 역할: 페이지가 바뀔 때 브라우저 탭 제목을 바꿔 주는 함수 (사용자 정의 훅)
// 사용: usePageTitle('회사소개');  → 탭 제목: "회사소개 | SMART SOLUTION"
// ============================================================
import { useEffect } from 'react';

function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | SMART SOLUTION` : 'SMART SOLUTION - 주식회사 스마트솔루션';
  }, [title]);
}

export default usePageTitle;
