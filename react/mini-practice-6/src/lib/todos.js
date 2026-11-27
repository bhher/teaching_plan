import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import { db, firebaseConfigured } from './firebase';

/** Firestore 컬렉션 이름 */
const TODOS = 'todos';

function requireDb() {
  if (!firebaseConfigured || !db) {
    throw new Error('Firebase가 설정되지 않았습니다. .env.local을 확인하세요.');
  }
  return db;
}

/**
 * 할 일 실시간 구독
 * - 데이터가 바뀌면 onChange(todos) 호출
 * - 반환값: 구독 해제 함수 (useEffect cleanup에서 호출)
 */
export function subscribeTodos(onChange, onError) {
  const firestore = requireDb();
  const q = query(collection(firestore, TODOS), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snap) => {
      const todos = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id, // Firestore 문서 ID (문자열)
          text: String(data.text || ''),
          completed: Boolean(data.completed),
          createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
        };
      });
      onChange(todos);
    },
    (err) => onError?.(err)
  );
}

/** 할 일 추가 */
export async function addTodo(text) {
  const firestore = requireDb();
  const trimmed = String(text || '').trim();
  if (!trimmed) return null;

  const ref = await addDoc(collection(firestore, TODOS), {
    text: trimmed,
    completed: false,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

/** 완료 여부 토글 */
export async function toggleTodo(id, completed) {
  const firestore = requireDb();
  await updateDoc(doc(firestore, TODOS, id), { completed });
}

/** 할 일 삭제 */
export async function deleteTodo(id) {
  const firestore = requireDb();
  await deleteDoc(doc(firestore, TODOS, id));
}
