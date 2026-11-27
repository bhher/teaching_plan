// Vite 설정 파일: React 문법(JSX)을 사용할 수 있게 해 주는 플러그인을 등록합니다.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
