import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { BoardGrid } from './BoardGrid';
import type { Board, Card as CardType } from '../../types';
import { getBoardColor } from '../../utils/constants';

interface DraggableBoardProps {
  board: Board;
  boardIndex: number;
  onEditCard: (card: CardType) => void;
  onDeleteCard: (cardId: string) => void;
  onDeleteBoard: () => void;
  onReorderCards: (newCards: CardType[]) => void;
  onAddCard: (presetSubject?: string) => void;
}

export const DraggableBoard = memo<DraggableBoardProps>(({
  board,
  boardIndex,
  onEditCard,
  onDeleteCard,
  onDeleteBoard,
  onReorderCards,
  onAddCard,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: board.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <BoardGrid
        boardId={board.id}
        title={board.title}
        boardIndex={boardIndex}
        color={getBoardColor(boardIndex)}
        cards={board.cards}
        onEditCard={onEditCard}
        onDeleteCard={onDeleteCard}
        onDeleteBoard={onDeleteBoard}
        onReorderCards={onReorderCards}
        onAddCard={onAddCard}
        dragHandleProps={listeners}
      />
    </div>
  );
});

DraggableBoard.displayName = 'DraggableBoard';
