// 역할: React 앱의 시작점. App 컴포넌트를 index.html 의 #root 에 연결합니다.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css'; // 전체 스타일 (전역으로 적용됨)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
