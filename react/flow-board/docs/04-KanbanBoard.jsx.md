# KanbanBoard.jsx

## 위치
`flow-board/src/components/KanbanBoard.jsx`

## 역할
HTML5 Drag and Drop API를 활용해 **칸반 보드의 카드 드래그 앤 드롭 이동**을 담당하는 핵심 컴포넌트입니다.

칸반 보드는 업무·프로젝트를 진행 상태별로 나눠 관리하는 화면입니다. 예:

```
할 일          진행 중         완료
회원가입 구현   로그인 구현     화면 설계
DB 설계
```

카드를 마우스로 끌어 다른 컬럼으로 옮길 수 있습니다.

### 이 컴포넌트의 핵심 기능 4가지
1. 컬럼을 화면에 출력한다.
2. 각 컬럼에 해당하는 카드만 출력한다.
3. 카드를 드래그할 수 있다.
4. 카드를 다른 컬럼에 놓으면 소속 컬럼을 변경한다.

---

## 1. import 부분

```jsx
import { useState } from 'react';
import Column from './Column';
```

| import | 역할 |
|--------|------|
| `useState` | 드래그 중인 카드·마우스가 올라간 컬럼을 기억 |
| `Column` | 개별 컬럼 UI. KanbanBoard는 전체 보드, Column은 한 컬럼 |

---

## 2. 컴포넌트와 Props

```jsx
function KanbanBoard({
  columns,
  cards,
  onAddCard,
  onMoveCard,
  onDeleteCard,
  onUpdateCard,
}) {
```

| prop | 타입 | 설명 |
|------|------|------|
| `columns` | 배열 | 컬럼 목록 |
| `cards` | 배열 | 전체 카드 목록 |
| `onAddCard` | 함수 | 카드 추가 콜백 |
| `onMoveCard` | 함수 | 카드 이동 콜백 |
| `onDeleteCard` | 함수 | 카드 삭제 콜백 |
| `onUpdateCard` | 함수 | 카드 수정 콜백 |

부모에서 예시:

```jsx
<KanbanBoard
  columns={columns}
  cards={cards}
  onAddCard={addCard}
  onMoveCard={moveCard}
  onDeleteCard={deleteCard}
  onUpdateCard={updateCard}
/>
```

**중요:** KanbanBoard는 카드 배열을 직접 바꾸지 않습니다.  
데이터는 부모가 가지고, 변경이 필요하면 `onMoveCard` 등 **부모 함수를 호출**합니다. (상태 끌어올리기)

---

## 3. 상태(State) 정의

드래그 과정에서 “지금 어떤 상태인지”를 기억하기 위해 두 가지 State를 씁니다.

```jsx
const [draggedCard, setDraggedCard] = useState(null);
const [dragOverColumn, setDragOverColumn] = useState(null);
```

| 상태 | 기억하는 정보 |
|------|----------------|
| `draggedCard` | **어떤 카드**를 끌고 있는가? |
| `dragOverColumn` | **어느 컬럼** 위에 마우스가 있는가? |

### draggedCard
현재 마우스로 집어 든(드래그 중인) 카드 객체.

예: 「회원가입 구현」 카드를 잡으면

```js
{
  id: '1',
  text: '회원가입 구현',
  columnId: 'ideas',
  createdAt: 1234567890
}
```

처음에는 드래그 중인 카드가 없으므로 `null`입니다.

### dragOverColumn
드래그 중인 마우스가 현재 올라가 있는 **목적지 컬럼 ID**.

예: 진행중 컬럼 위라면 `dragOverColumn = 'progress'`.  
이 값으로 `drag-over` CSS 클래스를 걸어 테두리 강조 등 시각 효과를 줍니다.

---

## 4. 이벤트 핸들러별 순차 흐름

### ① 드래그 시작: `handleDragStart(e, card)`

사용자가 카드를 집어 드래그를 시작할 때 발생합니다.

```jsx
const handleDragStart = (e, card) => {
  setDraggedCard(card);
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', card.id);
  e.target.style.opacity = '0.5';
};
```

| 코드 | 설명 |
|------|------|
| `setDraggedCard(card)` | React state에 카드 객체 전체 저장 |
| `effectAllowed = 'move'` | 이 작업이 **이동**임을 브라우저에 알림 |
| `setData('text/plain', card.id)` | HTML5 DnD API로 카드 ID를 담아 둠 |
| `opacity = '0.5'` | 원본 카드를 반투명하게 표시 |

**구분해서 이해할 점**

- `setDraggedCard(card)` → **React 상태**에 객체 저장  
- `e.dataTransfer.setData(...)` → **드래그 이벤트 간 데이터 전달** (드롭 시 `getData`로 꺼냄)

### ② 목적지 컬럼 위를 지나갈 때: `handleDragOver` / `handleDragLeave`

```jsx
const handleDragOver = (e, columnId) => {
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
  setDragOverColumn(columnId);
};

const handleDragLeave = () => {
  setDragOverColumn(null);
};
```

**handleDragOver** — 카드가 특정 컬럼 위를 지나거나 머물 때

| 코드 | 설명 |
|------|------|
| `e.preventDefault()` | 브라우저는 기본적으로 드롭을 막음 → **반드시** 호출해야 드롭 가능 |
| `dropEffect = 'move'` | 마우스를 놓으면 이동이 수행됨을 지정 |
| `setDragOverColumn(columnId)` | 현재 컬럼 ID 저장 → CSS `drag-over`로 강조 |

**handleDragLeave** — 컬럼 영역을 벗어날 때  
`dragOverColumn`을 `null`로 되돌려 강조 효과를 제거합니다.

### ③ 카드를 내려놓을 때: `handleDrop(e, targetColumnId)`

```jsx
const handleDrop = (e, targetColumnId) => {
  e.preventDefault();
  const cardId = e.dataTransfer.getData('text/plain');
  if (cardId && draggedCard && draggedCard.columnId !== targetColumnId) {
    onMoveCard(cardId, targetColumnId);
  }
  setDraggedCard(null);
  setDragOverColumn(null);
};
```

실행 순서:

1. `preventDefault()`로 기본 동작 차단  
2. `getData`로 드래그 시작 때 담아 둔 `cardId` 꺼내기  
3. `cardId`와 `draggedCard`가 있는지 확인  
4. **현재 컬럼 ≠ 목적지 컬럼**일 때만 이동  
5. `onMoveCard(cardId, targetColumnId)` 호출 (부모에게 이동 요청)  
6. 드래그 상태 초기화  

**핵심:** 여기서는 카드 배열을 직접 수정하지 않고, 부모의 `onMoveCard`에 ID만 전달합니다.

### ④ 드래그 종료: `handleDragEnd(e)`

드래그 성공·취소와 관계없이 마우스를 뗄 때 최종 실행됩니다.

```jsx
const handleDragEnd = (e) => {
  e.target.style.opacity = '1';
  setDraggedCard(null);
  setDragOverColumn(null);
};
```

- 카드 투명도 복원 (`1`)  
- `draggedCard`, `dragOverColumn` 초기화 → 보드를 원상태로  

### 한눈에 보는 흐름

```
1. onDragStart (Card)
   → cardId를 dataTransfer에 저장
   → draggedCard 설정
   → opacity 0.5

2. onDragOver (column-wrapper)
   → preventDefault로 드롭 허용
   → dragOverColumn 업데이트 (강조)

3. onDrop (column-wrapper)
   → cardId 조회
   → 컬럼이 다르면 onMoveCard 호출
   → 상태 초기화

4. onDragEnd (Card)
   → opacity 복원
   → 상태 초기화
```

---

## 5. JSX 렌더링 구조

```jsx
return (
  <main className="board">
    {columns.map((column) => (
      <div
        key={column.id}
        className={`column-wrapper ${dragOverColumn === column.id ? 'drag-over' : ''}`}
        onDragOver={(e) => handleDragOver(e, column.id)}
        onDragLeave={handleDragLeave}
        onDrop={(e) => handleDrop(e, column.id)}
      >
        <Column
          column={column}
          cards={cards.filter((c) => c.columnId === column.id)}
          onAddCard={onAddCard}
          onDeleteCard={onDeleteCard}
          onUpdateCard={onUpdateCard}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          isDragging={draggedCard?.columnId === column.id}
        />
      </div>
    ))}
  </main>
);
```

### ① `<main className="board">`
전체 칸반 보드 영역. CSS `.board`로 컬럼을 가로(그리드) 배치합니다.

### ② `columns.map()`
컬럼 배열을 하나씩 화면에 그립니다. 컬럼이 4개면 map이 4번 돕니다.

### ③ `key={column.id}`
React가 반복 요소를 구분하도록 고유 ID를 지정합니다.

### ④ 조건부 CSS 클래스

```jsx
className={`column-wrapper ${
  dragOverColumn === column.id ? 'drag-over' : ''
}`}
```

삼항 연산자로 해석하면:

```js
if (dragOverColumn === column.id) {
  // 'column-wrapper drag-over'  → 드롭 가능 위치 강조
} else {
  // 'column-wrapper'
}
```

### ⑤ 이벤트 연결

| 이벤트 | 역할 |
|--------|------|
| `onDragOver` | 컬럼 위에 있을 때 → `handleDragOver(e, column.id)` |
| `onDragLeave` | 컬럼을 벗어날 때 → `handleDragLeave` |
| `onDrop` | 놓을 때 → `handleDrop(e, column.id)` |

`column.id`를 함께 넘기므로 **어느 컬럼에 놓았는지** 알 수 있습니다.

### ⑥ Column에 넘기는 props

| prop | 의미 |
|------|------|
| `column` | 현재 컬럼 정보 `{ id, title, color }` |
| `cards` | `cards.filter(c => c.columnId === column.id)` — **이 컬럼 카드만** |
| `onAddCard` | 카드 추가 (부모 → 보드 → 컬럼) |
| `onDeleteCard` / `onUpdateCard` | 삭제·수정 |
| `onDragStart` / `onDragEnd` | Card에서 드래그 시작·종료 시 호출 |
| `isDragging` | `draggedCard?.columnId === column.id` — 이 컬럼에서 드래그 중이면 true |

### column-wrapper의 역할
- 각 Column을 감싸는 div  
- `onDragOver` / `onDragLeave` / `onDrop`을 **여기서** 처리 (카드 영역보다 넓은 드롭 영역)  
- `drag-over` 클래스로 시각적 피드백  

---

## 6. HTML5 Drag and Drop API 요약

| API | 역할 |
|-----|------|
| `setData` / `getData` | 드래그 중 데이터(카드 ID) 전달 |
| `effectAllowed = 'move'` | 이동 동작임을 명시 |
| `dropEffect = 'move'` | 드롭 시 이동임을 표시 |
| `preventDefault` in `onDragOver` | 드롭 허용에 **필수** |

---

## 7. 디테일 체크포인트 (오타)

설명 자료에 가끔 나오는 예시:

```js
// 잘못된 예 (n 누락)
isDragging={draggedCard?.columId === column.id}
```

실제 코드는 올바르게 **`columnId`** 를 사용합니다.

```jsx
isDragging={draggedCard?.columnId === column.id}
```

`columId`로 쓰면 `isDragging`이 항상 falsy가 되어 출발 컬럼 흐림 효과가 동작하지 않습니다.

---

## 전체 코드 (참고)

```jsx
import { useState } from 'react';
import Column from './Column';

function KanbanBoard({ columns, cards, onAddCard, onMoveCard, onDeleteCard, onUpdateCard }) {
  const [draggedCard, setDraggedCard] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState(null);

  const handleDragStart = (e, card) => {
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', card.id);
    e.target.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.target.style.opacity = '1';
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e, columnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e, targetColumnId) => {
    e.preventDefault();
    const cardId = e.dataTransfer.getData('text/plain');
    if (cardId && draggedCard && draggedCard.columnId !== targetColumnId) {
      onMoveCard(cardId, targetColumnId);
    }
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  return (
    <main className="board">
      {columns.map((column) => (
        <div
          key={column.id}
          className={`column-wrapper ${dragOverColumn === column.id ? 'drag-over' : ''}`}
          onDragOver={(e) => handleDragOver(e, column.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <Column
            column={column}
            cards={cards.filter((c) => c.columnId === column.id)}
            onAddCard={onAddCard}
            onDeleteCard={onDeleteCard}
            onUpdateCard={onUpdateCard}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            isDragging={draggedCard?.columnId === column.id}
          />
        </div>
      ))}
    </main>
  );
}

export default KanbanBoard;
```
