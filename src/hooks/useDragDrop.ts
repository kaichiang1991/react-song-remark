import { useState, useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import type { Card as CardType } from '../types';

export const useDragDrop = (
  cards: CardType[],
  onMoveCard: (cardId: string, newPosition: { x: number; y: number }) => void
) => {
  const [activeCard, setActiveCard] = useState<CardType | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    const { active } = event;
    const card = cards.find(c => c.id === active.id);
    setActiveCard(card || null);
  }, [cards]);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    setActiveCard(null);

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = cards.findIndex(card => card.id === active.id);
    const newIndex = cards.findIndex(card => card.id === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newCards = arrayMove(cards, oldIndex, newIndex);

      newCards.forEach((card, index) => {
        const gridColumns = 4;
        const position = {
          x: index % gridColumns,
          y: Math.floor(index / gridColumns),
        };

        if (card.position.x !== position.x || card.position.y !== position.y) {
          onMoveCard(card.id, position);
        }
      });
    }
  }, [cards, onMoveCard]);

  const cardIds = cards.map(card => card.id);

  return {
    sensors,
    activeCard,
    cardIds,
    handleDragStart,
    handleDragEnd,
    DndContext,
    DragOverlay,
    SortableContext,
    collisionDetection: closestCenter,
    strategy: rectSortingStrategy,
  };
};