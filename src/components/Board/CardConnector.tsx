import { memo } from 'react';
import { Box } from '@mantine/core';
import { IconArrowRight, IconCornerRightDown } from '@tabler/icons-react';

interface CardConnectorProps {
  type: 'horizontal' | 'wrap';
}

/**
 * CardConnector 元件
 * 用於在卡片之間顯示連接箭頭
 *
 * - horizontal: 水平箭頭,用於同一行的卡片之間
 * - wrap: 換行箭頭,用於從行尾連接到下一行開頭
 */
export const CardConnector = memo<CardConnectorProps>(({ type }) => {
  if (type === 'horizontal') {
    return (
      <Box
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--mantine-color-gray-5)',
          minHeight: '120px',
        }}
      >
        <IconArrowRight size={32} stroke={2} />
      </Box>
    );
  }

  // 換行時的箭頭顯示 - 從右上到左下的轉角箭頭
  return (
    <Box
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--mantine-color-blue-5)',
        minHeight: '120px',
      }}
    >
      <IconCornerRightDown size={32} stroke={2.5} />
    </Box>
  );
});

CardConnector.displayName = 'CardConnector';
