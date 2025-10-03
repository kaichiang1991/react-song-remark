export interface Card {
  id: string;
  subject: string;
  hashtags: string[];
  position: {
    x: number;
    y: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface BoardState {
  cards: Card[];
  gridSize: {
    columns: number;
    rows: number;
  };
  selectedCard?: string;
}

export type CardFormData = Pick<Card, 'subject' | 'hashtags'>;

export interface DragEndEvent {
  active: {
    id: string;
  };
  over?: {
    id: string;
  };
}

export type ResponsiveBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface GridPosition {
  x: number;
  y: number;
  width?: number;
  height?: number;
}