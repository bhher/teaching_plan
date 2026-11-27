import { useEffect, useState } from 'react';
import KanbanBoard from './components/KanbanBoard';
import { firebaseConfigured } from './lib/firebase';
import {
  addCard as addCardRemote,
  deleteCard as deleteCardRemote,
  moveCard as moveCardRemote,
  subscribeCards,
  updateCard as updateCardRemote,
} from './lib/cards';

const INITIAL_COLUMNS = [
  { id: 'ideas', title: '아이디어', color: '#7c3aed' },
  { id: 'today', title: '오늘', color: '#0891b2' },
  { id: 'progress', title: '진행중', color: '#ea580c' },
  { id: 'done', title: '완료', color: '#16a34a' },
];

function App() {
  const [columns] = useState(INITIAL_COLUMNS);
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(firebaseConfigured);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!firebaseConfigured) {
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const unsub = subscribeCards(
      (next) => {
        setCards(next);
        setLoading(false);
        setError('');
      },
      (err) => {
        console.error(err);
        setError(err.message || 'Firestore 구독에 실패했습니다.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const run = async (fn) => {
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (err) {
      console.error(err);
      setError(err.message || '저장에 실패했습니다.');
    } finally {
      setBusy(false);
    }
  };

  const addCard = (columnId, text) => run(() => addCardRemote(columnId, text));
  const moveCard = (cardId, targetColumnId) => run(() => moveCardRemote(cardId, targetColumnId));
  const deleteCard = (cardId) => run(() => deleteCardRemote(cardId));
  const updateCard = (cardId, newText) => run(() => updateCardRemote(cardId, newText));

  return (
    <div className="app">
      <header className="header">
        <h1 className="logo">Flow</h1>
        <p className="tagline">Firebase에 저장되는 칸반 보드</p>
        {firebaseConfigured && (
          <p className="meta-line">
            {loading ? '불러오는 중…' : busy ? '저장 중…' : '실시간 동기화 중'}
          </p>
        )}
      </header>

      {!firebaseConfigured && (
        <div className="banner warn">
          Firebase 설정이 없습니다. <code>.env.example</code>을 복사해{' '}
          <code>.env.local</code>에 프로젝트 값을 넣은 뒤 <code>npm run dev</code>를 재시작하세요.
        </div>
      )}

      {error && <div className="banner error">{error}</div>}

      {firebaseConfigured && !loading && (
        <KanbanBoard
          columns={columns}
          cards={cards}
          onAddCard={addCard}
          onMoveCard={moveCard}
          onDeleteCard={deleteCard}
          onUpdateCard={updateCard}
        />
      )}
    </div>
  );
}

export default App;
