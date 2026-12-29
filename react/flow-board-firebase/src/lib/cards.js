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

const CARDS = 'cards';

function requireDb() {
  if (!firebaseConfigured || !db) {
    throw new Error('Firebase가 설정되지 않았습니다. .env.local을 확인하세요.');
  }
  return db;
}

/** 카드 실시간 구독 (createdAt 오름차순) */
export function subscribeCards(onChange, onError) {
  const firestore = requireDb();
  const q = query(collection(firestore, CARDS), orderBy('createdAt', 'asc'));
  return onSnapshot(
    q,
    (snap) => {
      const cards = snap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          text: String(data.text || ''),
          columnId: String(data.columnId || 'ideas'),
          createdAt: data.createdAt?.toMillis?.() ?? Date.now(),
        };
      });
      onChange(cards);
    },
    (err) => onError?.(err)
  );
}

export async function addCard(columnId, text) {
  const firestore = requireDb();
  const trimmed = String(text || '').trim();
  if (!trimmed) return null;
  const ref = await addDoc(collection(firestore, CARDS), {
    text: trimmed,
    columnId,
    createdAt: serverTimestamp(),
  });
  return ref.id;
}

export async function moveCard(cardId, targetColumnId) {
  const firestore = requireDb();
  await updateDoc(doc(firestore, CARDS, cardId), { columnId: targetColumnId });
}

export async function updateCard(cardId, newText) {
  const firestore = requireDb();
  const trimmed = String(newText || '').trim();
  if (!trimmed) return;
  await updateDoc(doc(firestore, CARDS, cardId), { text: trimmed });
}

export async function deleteCard(cardId) {
  const firestore = requireDb();
  await deleteDoc(doc(firestore, CARDS, cardId));
}
