import React, { useState, useRef } from 'react';
import { Box, Title, Text, Stack, Button, Group } from '@mantine/core';
import { IconPlus, IconDownload, IconUpload } from '@tabler/icons-react';
import { CardForm } from '../Card';
import { BoardForm } from './BoardForm';
import { BoardContainer } from './BoardContainer';
import { useBoards } from '../../hooks/useBoards';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import type { Card as CardType, CardFormData, BoardFormData } from '../../types';
import { exportBoards, importBoards as importBoardsUtil } from '../../utils/dataExport';

interface BoardProps {
  title?: string;
}

export const Board: React.FC<BoardProps> = ({ title = 'Song Remark' }) => {
  const {
    boards,
    addBoard,
    reorderBoards,
    addCardToBoard,
    updateCardInBoard,
    deleteCardFromBoard,
    reorderCardsInBoard,
    importBoards: importBoardsToHook,
    deleteBoard,
    clearAllBoards,
  } = useBoards();

  const [cardFormOpened, setCardFormOpened] = useState(false);
  const [boardFormOpened, setBoardFormOpened] = useState(false);
  const [editingCard, setEditingCard] = useState<CardType | undefined>();
  const [currentBoardId, setCurrentBoardId] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 處理新增歌曲
  const handleAddBoard = () => {
    setBoardFormOpened(true);
  };

  const handleBoardFormSubmit = (data: BoardFormData) => {
    addBoard(data);
  };

  // 處理新增段落
  const handleAddCard = (boardId: string, presetSubject?: string) => {
    setCurrentBoardId(boardId);
    setEditingCard(undefined);

    // 如果有預設主題,創建一個臨時的編輯段落物件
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

  // 處理編輯段落
  const handleEditCard = (boardId: string, card: CardType) => {
    setCurrentBoardId(boardId);
    setEditingCard(card);
    setCardFormOpened(true);
  };

  const handleCardFormSubmit = (data: CardFormData) => {
    if (editingCard && editingCard.id) {
      // 編輯現有段落
      updateCardInBoard(currentBoardId, editingCard.id, data);
    } else {
      // 新增段落
      addCardToBoard(currentBoardId, data);
    }
  };

  // 處理刪除段落
  const handleDeleteCard = (boardId: string, cardId: string) => {
    const confirmed = window.confirm('確定要刪除這個段落嗎？');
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

  // 處理匯出
  const handleExport = () => {
    exportBoards(boards);
  };

  // 處理匯入
  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const importedBoards = await importBoardsUtil(file);
      const confirmed = window.confirm(
        `即將匯入 ${importedBoards.length} 首歌曲,這將會覆蓋目前的所有資料。確定要繼續嗎？`
      );

      if (confirmed) {
        importBoardsToHook(importedBoards);
        alert('匯入成功！');
      }
    } catch (error) {
      alert(`匯入失敗: ${error instanceof Error ? error.message : '未知錯誤'}`);
    }

    // 清空 input 以允許重複選擇同一檔案
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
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
        <Group justify="space-between" py="md">
          <Stack gap="xs">
            <Title order={2} size="h1">
              {title}
            </Title>
            <Text c="dimmed" size="sm">
              {boards.length} 首歌曲，共 {boards.reduce((sum, board) => sum + board.cards.length, 0)} 個筆記
            </Text>
          </Stack>

          {/* 匯入匯出按鈕 */}
          <Group gap="sm">
            <Button
              variant="light"
              leftSection={<IconUpload size={16} />}
              onClick={handleImportClick}
            >
              匯入
            </Button>

            <Button
              variant="light"
              leftSection={<IconDownload size={16} />}
              onClick={handleExport}
            >
              匯出
            </Button>
          </Group>

          {/* 隱藏的檔案輸入 */}
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </Group>

        {/* Board Content */}
        {isEmpty ? (
          <Stack align="center" gap="md" py="xl">
            <Text size="lg" c="dimmed" ta="center">
              還沒有任何歌曲
            </Text>
            <Text size="sm" c="dimmed" ta="center">
              點擊下方的「新增歌曲」按鈕來建立第一首歌曲
            </Text>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddBoard}
              variant="light"
              size="lg"
            >
              建立第一首歌曲
            </Button>
          </Stack>
        ) : (
          <BoardContainer
            boards={boards}
            onReorderBoards={reorderBoards}
            onAddBoard={handleAddBoard}
            onDeleteBoard={deleteBoard}
            onClearAllBoards={clearAllBoards}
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
          title={editingCard ? '編輯段落' : '新增段落'}
        />

        {/* Board Form Modal */}
        <BoardForm
          opened={boardFormOpened}
          onClose={handleCloseBoardForm}
          onSubmit={handleBoardFormSubmit}
          title="新增歌曲"
        />
      </Stack>
    </Box>
  );
};