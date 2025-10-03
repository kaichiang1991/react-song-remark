import { memo } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from './Card';
import type { Card as CardType } from '../../types';

interface DraggableCardProps {
  card: CardType;
  onEdit?: (card: CardType) => void;
  onDelete?: (cardId: string) => void;
  isDragging?: boolean;
}

export const DraggableCard = memo<DraggableCardProps>(({
  card,
  onEdit,
  onDelete,
  isDragging = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({
    id: card.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isSortableDragging ? 0.5 : 1,
    minWidth: '8rem'
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <Card
        card={card}
        onEdit={onEdit}
        onDelete={onDelete}
        isDragging={isDragging || isSortableDragging}
      />
    </div>
  );
});

DraggableCard.displayName = 'DraggableCard';