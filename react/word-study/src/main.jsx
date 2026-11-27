// ============================================================
// 역할: React 앱의 시작점. <div id="root"> 안에 App 을 그립니다.
// ============================================================
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // 전체 스타일 (전역으로 적용됨)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
