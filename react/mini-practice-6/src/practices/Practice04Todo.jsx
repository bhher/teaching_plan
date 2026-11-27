import { useState, useMemo, useEffect } from 'react';
import { firebaseConfigured } from '../lib/firebase';
import {
  subscribeTodos,
  addTodo as addTodoToDb,
  toggleTodo as toggleTodoInDb,
  deleteTodo as deleteTodoInDb,
} from '../lib/todos';

/**
 * ④ Todo List + Firebase Firestore
 *
 * 5번 실습과의 차이:
 * - 로컬 useState만 쓰지 않고, Firestore에 저장
 * - onSnapshot으로 실시간 동기화 (새로고침해도 유지)
 */
export default function Practice04Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(firebaseConfigured);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  // Firebase 설정이 되어 있으면 실시간 구독 시작
  useEffect(() => {
    if (!firebaseConfigured) {
      setLoading(false);
      return undefined;
    }

    setLoading(true);
    const unsubscribe = subscribeTodos(
      (list) => {
        setTodos(list);
        setLoading(false);
        setError('');
      },
      (err) => {
        console.error(err);
        setError(err.message || '할 일을 불러오지 못했습니다.');
        setLoading(false);
      }
    );

    // 컴포넌트가 사라질 때 구독 해제 (메모리 누수 방지)
    return () => unsubscribe();
  }, []);

  const addTodo = async () => {
    const text = input.trim();
    if (!text || saving) return;

    if (!firebaseConfigured) {
      setError('.env.local에 Firebase 설정을 넣어 주세요.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      await addTodoToDb(text);
      setInput('');
      // 목록은 onSnapshot이 자동으로 갱신
    } catch (err) {
      console.error(err);
      setError(err.message || '추가에 실패했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const toggleTodo = async (id, completed) => {
    if (!firebaseConfigured) return;
    try {
      setError('');
      // 다음 상태(완료 ↔ 미완료)를 DB에 저장
      await toggleTodoInDb(id, !completed);
    } catch (err) {
      console.error(err);
      setError(err.message || '상태 변경에 실패했습니다.');
    }
  };

  const deleteTodo = async (id) => {
    if (!firebaseConfigured) return;
    try {
      setError('');
      await deleteTodoInDb(id);
    } catch (err) {
      console.error(err);
      setError(err.message || '삭제에 실패했습니다.');
    }
  };

  const completedCount = useMemo(() => {
    return todos.filter((todo) => todo.completed).length;
  }, [todos]);

  return (
    <div className="panel">
      <h2>④ 📝 Todo List + Firebase</h2>
      <p className="goal">
        학습: Firestore 저장 · onSnapshot 실시간 구독 · 추가/토글/삭제
      </p>

      {!firebaseConfigured && (
        <div className="banner warn">
          Firebase 미설정 — <code>.env.example</code>을 복사해{' '}
          <code>.env.local</code>에 키를 넣고, Firestore 규칙을 연 뒤
          서버를 다시 시작하세요. (README 참고)
        </div>
      )}

      {firebaseConfigured && (
        <div className="banner ok">
          Firebase 연결됨 · 컬렉션 <code>todos</code> · 새로고침해도 유지됩니다
        </div>
      )}

      {error && <div className="banner err">{error}</div>}

      <div className="row">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="할 일 입력"
          disabled={!firebaseConfigured || saving}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        />
        <button
          type="button"
          className="btn"
          onClick={addTodo}
          disabled={!firebaseConfigured || saving}
        >
          {saving ? '저장 중…' : '추가'}
        </button>
      </div>

      {loading ? (
        <p className="muted">불러오는 중…</p>
      ) : todos.length === 0 ? (
        <p className="muted">할 일이 없습니다. 위에서 추가해 보세요.</p>
      ) : (
        todos.map((todo) => (
          <div
            className={`todo-item ${todo.completed ? 'done' : ''}`}
            key={todo.id}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id, todo.completed)}
              disabled={!firebaseConfigured}
            />
            <span style={{ flex: 1 }}>{todo.text}</span>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={() => deleteTodo(todo.id)}
              disabled={!firebaseConfigured}
            >
              삭제
            </button>
          </div>
        ))
      )}

      <div className="stats">
        전체 {todos.length}개 · 완료 {completedCount}개
      </div>

      <div className="hint">
        흐름: .env.local → firebase.js → todos.js(CRUD) → useEffect(onSnapshot) →
        UI
      </div>
    </div>
  );
}
