export type ColumnId = 'ideas' | 'today' | 'progress' | 'done' | (string & {});

export interface Column {
  id: ColumnId;
  title: string;
  color: string;
}

export interface Card {
  id: string;
  text: string;
  columnId: ColumnId;
  createdAt: number;
}

export type AddCardHandler = (columnId: ColumnId, text: string) => void;
export type MoveCardHandler = (cardId: string, targetColumnId: ColumnId) => void;
export type DeleteCardHandler = (cardId: string) => void;
export type UpdateCardHandler = (cardId: string, newText: string) => void;
