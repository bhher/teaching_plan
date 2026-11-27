import { useState, type CSSProperties, type DragEvent } from 'react';
import Card from './Card';
import CardForm from './CardForm';
import type {
  AddCardHandler,
  Card as KanbanCard,
  Column as BoardColumn,
  DeleteCardHandler,
  UpdateCardHandler,
} from '../types/kanban';

interface ColumnProps {
  column: BoardColumn;
  cards: KanbanCard[];
  onAddCard: AddCardHandler;
  onDeleteCard: DeleteCardHandler;
  onUpdateCard: UpdateCardHandler;
  onDragStart: (e: DragEvent<HTMLDivElement>, card: KanbanCard) => void;
  onDragEnd: (e: DragEvent<HTMLDivElement>) => void;
  isDragging: boolean;
}

function Column({
  column,
  cards,
  onAddCard,
  onDeleteCard,
  onUpdateCard,
  onDragStart,
  onDragEnd,
  isDragging,
}: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = (text: string) => {
    onAddCard(column.id, text);
    setIsAdding(false);
  };

  const columnStyle = {
    '--column-accent': column.color,
  } as CSSProperties;

  return (
    <section className="column" style={columnStyle}>
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="column-count">{cards.length}</span>
      </div>
      <div className={`column-cards ${isDragging ? 'dragging' : ''}`}>
        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onDelete={onDeleteCard}
            onUpdate={onUpdateCard}
            onDragStart={onDragStart}
            onDragEnd={onDragEnd}
          />
        ))}
      </div>
      {isAdding ? (
        <CardForm
          onSubmit={handleAdd}
          onCancel={() => setIsAdding(false)}
          placeholder="작업 내용 입력..."
        />
      ) : (
        <button
          className="add-btn"
          onClick={() => setIsAdding(true)}
          aria-label="카드 추가"
        >
          + 카드 추가
        </button>
      )}
    </section>
  );
}

export default Column;
