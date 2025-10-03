import React, { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  Group,
  Button,
  Stack,
  ColorInput,
} from '@mantine/core';
import type { Board, BoardFormData } from '../../types';

interface BoardFormProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: BoardFormData) => void;
  initialData?: Board;
  title?: string;
}

const DEFAULT_COLORS = [
  '#e3f2fd', // 淺藍
  '#f3e5f5', // 淺紫
  '#e8f5e9', // 淺綠
  '#fff3e0', // 淺橙
  '#fce4ec', // 淺粉
  '#f1f8e9', // 淺黃綠
  '#e0f2f1', // 淺青
  '#fff9c4', // 淺黃
];

export const BoardForm: React.FC<BoardFormProps> = ({
  opened,
  onClose,
  onSubmit,
  initialData,
  title = '新增看板',
}) => {
  const [formData, setFormData] = useState<BoardFormData>({
    title: '',
    color: DEFAULT_COLORS[0],
  });

  const [errors, setErrors] = useState<{
    title?: string;
  }>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
        color: initialData.color,
      });
    } else {
      setFormData({
        title: '',
        color: DEFAULT_COLORS[0],
      });
    }
    setErrors({});
  }, [initialData, opened]);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.title.trim()) {
      newErrors.title = '看板標題為必填欄位';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const processedData: BoardFormData = {
      title: formData.title.trim(),
      color: formData.color,
    };

    onSubmit(processedData);
    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={title}
      size="md"
      centered
      withinPortal
      zIndex={1000}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput
            label="看板標題"
            placeholder="輸入看板標題..."
            value={formData.title}
            onChange={e =>
              setFormData(prev => ({ ...prev, title: e.target.value }))
            }
            error={errors.title}
            required
            data-autofocus
          />

          <ColorInput
            label="看板底色"
            placeholder="選擇看板底色"
            value={formData.color}
            onChange={color => setFormData(prev => ({ ...prev, color }))}
            swatches={DEFAULT_COLORS}
            format="hex"
          />

          <Group justify="flex-end" mt="md">
            <Button variant="subtle" onClick={onClose}>
              取消
            </Button>
            <Button type="submit">
              {initialData ? '更新' : '建立'}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
};
