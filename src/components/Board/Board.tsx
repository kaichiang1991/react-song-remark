import React, { useState } from 'react';
import { Box, Title, Text, Stack, Button } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';
import { CardForm } from '../Card';
import { BoardForm } from './BoardForm';
import { BoardContainer } from './BoardContainer';
import { useBoards } from '../../hooks/useBoards';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import type { Card as CardType, CardFormData, BoardFormData } from '../../types';

interface BoardProps {
  title?: string;
}

export const Board: React.FC<BoardProps> = ({ title = '我的看板系統' }) => {
  const {
    boards,
    addBoard,
    reorderBoards,
    addCardToBoard,
    updateCardInBoard,
    deleteCardFromBoard,
    reorderCardsInBoard,
  } = useBoards();

  const [cardFormOpened, setCardFormOpened] = useState(false);
  const [boardFormOpened, setBoardFormOpened] = useState(false);
  const [editingCard, setEditingCard] = useState<CardType | undefined>();
  const [currentBoardId, setCurrentBoardId] = useState<string>('');

  // 處理新增看板
  const handleAddBoard = () => {
    setBoardFormOpened(true);
  };

  const handleBoardFormSubmit = (data: BoardFormData) => {
    addBoard(data);
  };

  // 處理新增卡片
  const handleAddCard = (boardId: string, presetSubject?: string) => {
    setCurrentBoardId(boardId);
    setEditingCard(undefined);

    // 如果有預設主題,創建一個臨時的編輯卡片物件
    if (presetSubject) {
      const tempCard: CardType = {
        id: '',
        subject: presetSubject,
        hashtags: [],
        position: { x: 0, y: 0 },
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      setEditingCard(tempCard);
    }

    setCardFormOpened(true);
  };

  // 處理編輯卡片
  const handleEditCard = (boardId: string, card: CardType) => {
    setCurrentBoardId(boardId);
    setEditingCard(card);
    setCardFormOpened(true);
  };

  const handleCardFormSubmit = (data: CardFormData) => {
    if (editingCard && editingCard.id) {
      // 編輯現有卡片
      updateCardInBoard(currentBoardId, editingCard.id, data);
    } else {
      // 新增卡片
      addCardToBoard(currentBoardId, data);
    }
  };

  // 處理刪除卡片
  const handleDeleteCard = (boardId: string, cardId: string) => {
    const confirmed = window.confirm('確定要刪除這張卡片嗎？');
    if (confirmed) {
      deleteCardFromBoard(boardId, cardId);
    }
  };

  const handleCloseCardForm = () => {
    setCardFormOpened(false);
    setEditingCard(undefined);
    setCurrentBoardId('');
  };

  const handleCloseBoardForm = () => {
    setBoardFormOpened(false);
  };

  // 鍵盤快捷鍵
  useKeyboardShortcuts({
    onAddCard: handleAddBoard,
    onEscape: () => {
      handleCloseCardForm();
      handleCloseBoardForm();
    },
    disabled: false,
  });

  const isEmpty = boards.length === 0;

  return (
    <Box px="md" style={{ width: '100%', maxWidth: '100%' }}>
      <Stack gap="md">
        {/* Header */}
        <Stack gap="xs" py="md">
          <Title order={2} size="h1">
            {title}
          </Title>
          <Text c="dimmed" size="sm">
            {boards.length} 個看板，共 {boards.reduce((sum, board) => sum + board.cards.length, 0)} 張卡片
          </Text>
        </Stack>

        {/* Board Content */}
        {isEmpty ? (
          <Stack align="center" gap="md" py="xl">
            <Text size="lg" c="dimmed" ta="center">
              還沒有任何看板
            </Text>
            <Text size="sm" c="dimmed" ta="center">
              點擊下方的「新增看板」按鈕來建立第一個看板
            </Text>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddBoard}
              variant="light"
              size="lg"
            >
              建立第一個看板
            </Button>
          </Stack>
        ) : (
          <BoardContainer
            boards={boards}
            onReorderBoards={reorderBoards}
            onAddBoard={handleAddBoard}
            onEditCard={handleEditCard}
            onDeleteCard={handleDeleteCard}
            onReorderCards={reorderCardsInBoard}
            onAddCard={handleAddCard}
          />
        )}

        {/* Card Form Modal */}
        <CardForm
          opened={cardFormOpened}
          onClose={handleCloseCardForm}
          onSubmit={handleCardFormSubmit}
          initialData={editingCard}
          title={editingCard ? '編輯卡片' : '新增卡片'}
        />

        {/* Board Form Modal */}
        <BoardForm
          opened={boardFormOpened}
          onClose={handleCloseBoardForm}
          onSubmit={handleBoardFormSubmit}
          title="新增看板"
        />
      </Stack>
    </Box>
  );
};