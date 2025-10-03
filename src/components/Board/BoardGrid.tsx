import { useMemo, memo } from 'react';
import { SimpleGrid, Box } from '@mantine/core';
import { useViewportSize } from '@mantine/hooks';
import { DraggableCard, Card } from '../Card';
import type { Card as CardType } from '../../types';
import { calculateGridColumns } from '../../utils/gridUtils';
import { GRID_CONFIG } from '../../utils/constants';
import { useDragDrop } from '../../hooks/useDragDrop';

interface BoardGridProps {
  cards: CardType[];
  onEditCard: (card: CardType) => void;
  onDeleteCard: (cardId: string) => void;
  onMoveCard: (cardId: string, newPosition: { x: number; y: number }) => void;
}

export const BoardGrid = memo<BoardGridProps>(({
  cards,
  onEditCard,
  onDeleteCard,
  onMoveCard,
}) => {
  const { width } = useViewportSize();

  const gridColumns = useMemo(() => {
    return calculateGridColumns(width);
  }, [width]);

  const gridSpacing = useMemo(() => {
    if (width < 768) return 'md'; // Mobile
    if (width < 1024) return 'lg'; // Tablet
    return 'xl'; // Desktop
  }, [width]);

  const containerPadding = useMemo(() => {
    if (width < 768) return GRID_CONFIG.PADDING.SM;
    if (width < 1024) return GRID_CONFIG.PADDING.MD;
    return GRID_CONFIG.PADDING.LG;
  }, [width]);

  const {
    sensors,
    activeCard,
    cardIds,
    handleDragStart,
    handleDragEnd,
    DndContext,
    DragOverlay,
    SortableContext,
    collisionDetection,
    strategy,
  } = useDragDrop(cards, onMoveCard);

  return (
    <Box p={containerPadding}>
      <DndContext
        sensors={sensors}
        collisionDetection={collisionDetection}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={cardIds} strategy={strategy}>
          <SimpleGrid
            cols={gridColumns}
            spacing={gridSpacing}
            style={{
              alignItems: 'start',
            }}
          >
            {cards.map(card => (
              <DraggableCard
                key={card.id}
                card={card}
                onEdit={onEditCard}
                onDelete={onDeleteCard}
              />
            ))}
          </SimpleGrid>
        </SortableContext>

        <DragOverlay>
          {activeCard ? (
            <Card
              card={activeCard}
              isDragging={true}
            />
          ) : null}
        </DragOverlay>
      </DndContext>
    </Box>
  );
});

BoardGrid.displayName = 'BoardGrid';