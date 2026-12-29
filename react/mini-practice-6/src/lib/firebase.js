import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

/**
 * Firebase 앱 초기화
 *
 * 설정값은 .env.local 의 VITE_FIREBASE_* 에서 읽습니다.
 * (Vite는 VITE_ 로 시작하는 변수만 브라우저에 노출합니다)
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

function looksPlaceholder(value) {
  const v = String(value || '').trim();
  return !v || v.startsWith('your_') || v.includes('your_project');
}

/** .env.local이 제대로 채워졌는지 */
export const firebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    !looksPlaceholder(firebaseConfig.apiKey) &&
    !looksPlaceholder(firebaseConfig.projectId)
);

let app = null;
let db = null;

if (firebaseConfigured) {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { app, db };
