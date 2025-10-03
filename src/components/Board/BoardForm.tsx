import React, { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  Group,
  Button,
  Stack,
} from '@mantine/core';
import type { Board, BoardFormData } from '../../types';

interface BoardFormProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: BoardFormData) => void;
  initialData?: Board;
  title?: string;
}

export const BoardForm: React.FC<BoardFormProps> = ({
  opened,
  onClose,
  onSubmit,
  initialData,
  title = '新增看板',
}) => {
  const [formData, setFormData] = useState<BoardFormData>({
    title: '',
  });

  const [errors, setErrors] = useState<{
    title?: string;
  }>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title,
      });
    } else {
      setFormData({
        title: '',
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
