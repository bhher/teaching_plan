import { useState, type DragEvent } from 'react';
import Column from './Column';
import type {
  AddCardHandler,
  Card,
  Column as BoardColumn,
  ColumnId,
  DeleteCardHandler,
  MoveCardHandler,
  UpdateCardHandler,
} from '../types/kanban';

interface KanbanBoardProps {
  columns: BoardColumn[];
  cards: Card[];
  onAddCard: AddCardHandler;
  onMoveCard: MoveCardHandler;
  onDeleteCard: DeleteCardHandler;
  onUpdateCard: UpdateCardHandler;
}

function KanbanBoard({
  columns,
  cards,
  onAddCard,
  onMoveCard,
  onDeleteCard,
  onUpdateCard,
}: KanbanBoardProps) {
  const [draggedCard, setDraggedCard] = useState<Card | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<ColumnId | null>(null);

  const handleDragStart = (e: DragEvent<HTMLDivElement>, card: Card) => {
    setDraggedCard(card);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', card.id);
    e.currentTarget.style.opacity = '0.5';
  };

  const handleDragEnd = (e: DragEvent<HTMLDivElement>) => {
    e.currentTarget.style.opacity = '1';
    setDraggedCard(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>, columnId: ColumnId) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverColumn(columnId);
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>, targetColumnId: ColumnId) => {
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
