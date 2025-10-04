import { memo, useMemo } from 'react';
import { Box, Button, Group } from '@mantine/core';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import {
  DndContext,
  DragOverlay,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { DraggableBoard } from './DraggableBoard';
import type { Board, Card as CardType } from '../../types';

interface BoardContainerProps {
  boards: Board[];
  onReorderBoards: (newBoards: Board[]) => void;
  onAddBoard: () => void;
  onDeleteBoard: (boardId: string) => void;
  onClearAllBoards: () => void;
  onEditCard: (boardId: string, card: CardType) => void;
  onDeleteCard: (boardId: string, cardId: string) => void;
  onReorderCards: (boardId: string, newCards: CardType[]) => void;
  onAddCard: (boardId: string, presetSubject?: string) => void;
}

export const BoardContainer = memo<BoardContainerProps>(({
  boards,
  onReorderBoards,
  onAddBoard,
  onDeleteBoard,
  onClearAllBoards,
  onEditCard,
  onDeleteCard,
  onReorderCards,
  onAddCard,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const boardIds = useMemo(() => boards.map(board => board.id), [boards]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = boards.findIndex(board => board.id === active.id);
    const newIndex = boards.findIndex(board => board.id === over.id);

    if (oldIndex === -1 || newIndex === -1) {
      return;
    }

    const newBoards = [...boards];
    const [movedBoard] = newBoards.splice(oldIndex, 1);
    newBoards.splice(newIndex, 0, movedBoard);

    onReorderBoards(newBoards);
  };

  const handleClearAll = () => {
    const confirmed = window.confirm(
      `確定要刪除所有歌曲嗎？目前共有 ${boards.length} 首歌曲，此操作無法復原。`
    );
    if (confirmed) {
      onClearAllBoards();
    }
  };

  return (
    <Box>
      {/* 新增歌曲按鈕 */}
      <Group justify="flex-end" mb="xl" p="md">
        <Button
          variant="light"
          color="red"
          leftSection={<IconTrash size={20} />}
          onClick={handleClearAll}
          size="md"
        >
          刪除所有歌曲
        </Button>
        <Button
          leftSection={<IconPlus size={20} />}
          onClick={onAddBoard}
          size="md"
        >
          新增歌曲
        </Button>
      </Group>

      {/* 歌曲容器 - 垂直排列 */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={boardIds} strategy={verticalListSortingStrategy}>
          <Box
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px',
              padding: '16px',
              width: '100%',
            }}
          >
            {boards.map((board, index) => (
              <DraggableBoard
                key={board.id}
                board={board}
                boardIndex={index}
                onEditCard={(card) => onEditCard(board.id, card)}
                onDeleteCard={(cardId) => onDeleteCard(board.id, cardId)}
                onDeleteBoard={() => onDeleteBoard(board.id)}
                onReorderCards={(newCards) => onReorderCards(board.id, newCards)}
                onAddCard={(presetSubject) => onAddCard(board.id, presetSubject)}
              />
            ))}
          </Box>
        </SortableContext>

        <DragOverlay>
          {/* 拖曳中的歌曲預覽 */}
          {null}
        </DragOverlay>
      </DndContext>
    </Box>
  );
});

BoardContainer.displayName = 'BoardContainer';
