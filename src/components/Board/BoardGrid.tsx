import { useMemo, memo, type ReactElement } from 'react';
import { Box, Title, Button, Group, Paper, Menu } from '@mantine/core';
import { IconPlus, IconChevronDown } from '@tabler/icons-react';
import { useViewportSize } from '@mantine/hooks';
import { DraggableCard, Card } from '../Card';
import { CardConnector } from './CardConnector';
import type { Card as CardType } from '../../types';
import { calculateGridColumns } from '../../utils/gridUtils';
import { GRID_CONFIG } from '../../utils/constants';
import { useDragDrop } from '../../hooks/useDragDrop';
import { SUBJECT_OPTIONS } from '../../config/cardOptions';

interface BoardGridProps {
  boardId: string;
  title: string;
  color: string;
  cards: CardType[];
  onEditCard: (card: CardType) => void;
  onDeleteCard: (cardId: string) => void;
  onReorderCards: (newCards: CardType[]) => void;
  onAddCard: (presetSubject?: string) => void;
  dragHandleProps?: Record<string, unknown>;
}

export const BoardGrid = memo<BoardGridProps>(({
  boardId: _boardId,
  title,
  color,
  cards,
  onEditCard,
  onDeleteCard,
  onReorderCards,
  onAddCard,
  dragHandleProps,
}) => {
  const { width } = useViewportSize();

  const gridColumns = useMemo(() => {
    return calculateGridColumns(width);
  }, [width]);

  const gridSpacing = useMemo(() => {
    if (width < 768) return 16; // Mobile
    if (width < 1024) return 20; // Tablet
    return 24; // Desktop
  }, [width]);

  // 卡片行之間的垂直間距
  const rowSpacing = useMemo(() => {
    if (width < 768) return 24; // Mobile
    if (width < 1024) return 32; // Tablet
    return 40; // Desktop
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
  } = useDragDrop(cards, onReorderCards);

  // 將卡片分組為每行,並在行與行之間、卡片與卡片之間加入連接器
  const renderCardsWithConnectors = useMemo(() => {
    const rows: ReactElement[] = [];
    let currentRow: ReactElement[] = [];

    cards.forEach((card, index) => {
      // 判斷當前卡片在哪一行
      const cardPosition = index % gridColumns;

      // 如果不是該行的第一個卡片,加入水平箭頭
      if (cardPosition > 0) {
        currentRow.push(
          <CardConnector key={`connector-h-${index}`} type="horizontal" />
        );
      }

      // 加入卡片
      currentRow.push(
        <DraggableCard
          key={card.id}
          card={card}
          onEdit={onEditCard}
          onDelete={onDeleteCard}
        />
      );

      // 如果是該行的最後一個卡片,或是最後一張卡片
      if (cardPosition === gridColumns - 1 || index === cards.length - 1) {
        // 如果還有下一行,在該行後面加入換行箭頭
        const hasNextRow = index < cards.length - 1;

        // 將當前行包裝為一個 flex 容器
        rows.push(
          <Box
            key={`row-${Math.floor(index / gridColumns)}`}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: `${gridSpacing}px`,
              width: '100%',
            }}
          >
            <Box style={{ display: 'flex', alignItems: 'center', gap: `${gridSpacing}px`, flex: 1 }}>
              {currentRow}
            </Box>
            {hasNextRow && (
              <Box style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CardConnector type="wrap" />
              </Box>
            )}
          </Box>
        );

        // 重置當前行
        currentRow = [];
      }
    });

    return rows;
  }, [cards, gridColumns, gridSpacing, onEditCard, onDeleteCard]);

  return (
    <Paper
      shadow="sm"
      radius="md"
      p="md"
      style={{
        backgroundColor: color,
        width: '100%',
      }}
    >
      {/* 看板標題和新增按鈕 */}
      <Group justify="space-between" mb="md">
        <Title
          order={3}
          size="h4"
          style={{ cursor: dragHandleProps ? 'grab' : 'default' }}
          {...dragHandleProps}
        >
          {title}
        </Title>
        <Menu
          trigger="hover"
          openDelay={500}
          closeDelay={200}
          position="bottom-end"
        >
          <Menu.Target>
            <Button
              size="xs"
              leftSection={<IconPlus size={16} />}
              rightSection={<IconChevronDown size={14} />}
              onClick={() => onAddCard()}
              title="新增卡片 | 長按或 hover 顯示快速選單"
            >
              新增卡片
            </Button>
          </Menu.Target>

          <Menu.Dropdown>
            <Menu.Label>快速新增</Menu.Label>
            {SUBJECT_OPTIONS.map((subject) => (
              <Menu.Item key={subject} onClick={() => onAddCard(subject)}>
                {subject}
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      </Group>

      {/* 卡片網格 */}
      <Box p={containerPadding}>
        <DndContext
          sensors={sensors}
          collisionDetection={collisionDetection}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={cardIds} strategy={strategy}>
            <Box
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: `${rowSpacing}px`,
                width: '100%',
              }}
            >
              {renderCardsWithConnectors}
            </Box>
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
    </Paper>
  );
});

BoardGrid.displayName = 'BoardGrid';