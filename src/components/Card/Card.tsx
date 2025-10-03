import React, { memo } from 'react';
import { Paper, Text, Group, Badge, ActionIcon, Box } from '@mantine/core';
import { IconX } from '@tabler/icons-react';
import type { Card as CardType } from '../../types';
import { getHashtagColor } from '../../utils/cardUtils';

interface CardProps {
  card: CardType;
  onEdit?: (card: CardType) => void;
  onDelete?: (cardId: string) => void;
  style?: React.CSSProperties;
  isDragging?: boolean;
}

export const Card = memo<CardProps>(({
  card,
  onEdit,
  onDelete,
  style,
  isDragging = false
}) => {
  const handleEdit = () => {
    onEdit?.(card);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(card.id);
  };

  return (
    <Paper
      shadow={isDragging ? 'lg' : 'sm'}
      radius="md"
      p="md"
      style={{
        cursor: 'grab',
        transition: 'all 0.2s ease',
        opacity: isDragging ? 0.8 : 1,
        transform: isDragging ? 'rotate(5deg)' : 'none',
        minHeight: '120px',
        position: 'relative',
        userSelect: 'none',
        ...style,
      }}
      onClick={handleEdit}
      onDoubleClick={handleEdit}
    >
      {onDelete && (
        <ActionIcon
          variant="subtle"
          color="red"
          size="sm"
          onClick={handleDelete}
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
          }}
          aria-label="刪除卡片"
        >
          <IconX size={16} />
        </ActionIcon>
      )}

      <Box mb="sm">
        <Text
          fw={500}
          size="sm"
          style={{
            wordBreak: 'break-word',
            lineHeight: 1.4,
          }}
        >
          {card.subject}
        </Text>
      </Box>

      {card.hashtags.length > 0 && (
        <Group gap={4} mb="xs">
          {card.hashtags.map((tag, index) => (
            <Badge
              key={`${tag}-${index}`}
              size="xs"
              variant="filled"
              style={{
                backgroundColor: getHashtagColor(tag),
                fontSize: '10px',
              }}
            >
              {tag}
            </Badge>
          ))}
        </Group>
      )}

      <Text
        size="xs"
        c="dimmed"
        style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          fontSize: '10px',
        }}
      >
        {new Date(card.createdAt).toLocaleDateString('zh-TW', {
          month: 'short',
          day: 'numeric',
        })}
      </Text>
    </Paper>
  );
});

Card.displayName = 'Card';