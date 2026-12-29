// ============================================================
// 역할: React 앱의 시작점.
//  - BrowserRouter : 주소(URL)에 따라 화면을 바꾸는 React Router 를 앱 전체에 적용
// ============================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css'; // 전체 스타일 (Bootstrap 다음에 적용되어 색상 등을 덮어씀)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
