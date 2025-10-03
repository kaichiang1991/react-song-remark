import React, { useState } from 'react';
import { Container, Group, Button, Title, Text, Stack, Kbd, Menu } from '@mantine/core';
import { IconPlus, IconChevronDown } from '@tabler/icons-react';
import { CardForm } from '../Card';
import { useCards } from '../../hooks/useCards';
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts';
import type { Card as CardType, CardFormData } from '../../types';
import { BoardGrid } from './BoardGrid';

interface BoardProps {
  title?: string;
}

export const Board: React.FC<BoardProps> = ({ title = '我的卡片看板' }) => {
  const { cards, addCard, updateCardById, deleteCard, reorderCards } = useCards();
  const [formOpened, setFormOpened] = useState(false);
  const [editingCard, setEditingCard] = useState<CardType | undefined>();

  const handleAddCard = (presetSubject?: string) => {
    setEditingCard(undefined);
    // 如果有預設主題，創建一個臨時的編輯卡片物件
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
    setFormOpened(true);
  };

  const handleEditCard = (card: CardType) => {
    setEditingCard(card);
    setFormOpened(true);
  };

  const handleFormSubmit = (data: CardFormData) => {
    // 如果 editingCard 存在且有 id，表示是編輯現有卡片
    if (editingCard && editingCard.id) {
      updateCardById(editingCard.id, {
        subject: data.subject,
        hashtags: data.hashtags,
      });
    } else {
      // 否則是新增卡片
      addCard(data);
    }
  };

  const handleDeleteCard = (cardId: string) => {
    const confirmed = window.confirm('確定要刪除這張卡片嗎？');
    if (confirmed) {
      deleteCard(cardId);
    }
  };

  const handleCloseForm = () => {
    setFormOpened(false);
    setEditingCard(undefined);
  };

  // 鍵盤快捷鍵
  useKeyboardShortcuts({
    onAddCard: handleAddCard,
    onEscape: handleCloseForm,
    disabled: false,
  });

  const isEmpty = cards.length === 0;

  return (
    <Container size="xl" px="md">
      <Stack gap="md">
        {/* Header */}
        <Group justify="space-between" align="center" py="md">
          <div>
            <Title order={2} size="h1">
              {title}
            </Title>
            <Text c="dimmed" size="sm">
              {cards.length} 張卡片
            </Text>
          </div>
          <Menu
            trigger="hover"
            openDelay={500}
            closeDelay={200}
            position="bottom-end"
          >
            <Menu.Target>
              <Button
                leftSection={<IconPlus size={16} />}
                rightSection={<IconChevronDown size={14} />}
                onClick={() => handleAddCard()}
                size="md"
                title="新增卡片 (Ctrl+N) | 長按或 hover 顯示快速選單"
              >
                新增卡片
                <Text size="xs" c="dimmed" ml="xs">
                  <Kbd size="xs">Ctrl+N</Kbd>
                </Text>
              </Button>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>快速新增</Menu.Label>
              <Menu.Item onClick={() => handleAddCard('前奏 Intro')}>
                前奏 Intro
              </Menu.Item>
              <Menu.Item onClick={() => handleAddCard('主歌 Verse')}>
                主歌 Verse
              </Menu.Item>
              <Menu.Item onClick={() => handleAddCard('副歌 Chorus')}>
                副歌 Chorus
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>

        {/* Board Content */}
        {isEmpty ? (
          <Stack align="center" gap="md" py="xl">
            <Text size="lg" c="dimmed" ta="center">
              還沒有任何卡片
            </Text>
            <Text size="sm" c="dimmed" ta="center">
              點擊上方的「新增卡片」按鈕來建立第一張卡片
            </Text>
            <Button
              leftSection={<IconPlus size={16} />}
              onClick={handleAddCard}
              variant="light"
              size="lg"
            >
              建立第一張卡片
            </Button>
          </Stack>
        ) : (
          <BoardGrid
            cards={cards}
            onEditCard={handleEditCard}
            onDeleteCard={handleDeleteCard}
            onReorderCards={reorderCards}
          />
        )}

        {/* Card Form Modal */}
        <CardForm
          opened={formOpened}
          onClose={handleCloseForm}
          onSubmit={handleFormSubmit}
          initialData={editingCard}
          title={editingCard ? '編輯卡片' : '新增卡片'}
        />
      </Stack>
    </Container>
  );
};