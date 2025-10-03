import React, { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  Group,
  Button,
  Stack,
  TagsInput,
} from '@mantine/core';
import type { Card, CardFormData } from '../../types';
import { DEFAULT_HASHTAGS } from '../../utils/constants';
import { formatHashtag, validateHashtag } from '../../utils/cardUtils';

interface CardFormProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: CardFormData) => void;
  initialData?: Card;
  title?: string;
}

export const CardForm: React.FC<CardFormProps> = ({
  opened,
  onClose,
  onSubmit,
  initialData,
  title = '新增卡片',
}) => {
  const [formData, setFormData] = useState<CardFormData>({
    subject: '',
    hashtags: [],
  });

  const [errors, setErrors] = useState<{
    subject?: string;
    hashtags?: string;
  }>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        subject: initialData.subject,
        hashtags: initialData.hashtags,
      });
    } else {
      setFormData({
        subject: '',
        hashtags: [],
      });
    }
    setErrors({});
  }, [initialData, opened]);

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!formData.subject.trim()) {
      newErrors.subject = '主題為必填欄位';
    }

    const invalidTags = formData.hashtags.filter(tag => !validateHashtag(tag));
    if (invalidTags.length > 0) {
      newErrors.hashtags = `無效的標籤格式: ${invalidTags.join(', ')}`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const processedData: CardFormData = {
      subject: formData.subject.trim(),
      hashtags: formData.hashtags.map(tag => formatHashtag(tag)),
    };

    onSubmit(processedData);
    onClose();
  };

  const handleHashtagChange = (value: string[]) => {
    setFormData(prev => ({
      ...prev,
      hashtags: value,
    }));
  };

  // TagsInput 使用簡單的字串陣列即可
  const defaultHashtagOptions = [...DEFAULT_HASHTAGS];

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={title}
      size="md"
      centered
      withinPortal
      zIndex={1000}
      styles={{
        inner: {
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        },
      }}
    >
      <form onSubmit={handleSubmit}>
        <Stack gap="md">
          <TextInput
            label="主題"
            placeholder="輸入卡片主題..."
            value={formData.subject}
            onChange={e =>
              setFormData(prev => ({ ...prev, subject: e.target.value }))
            }
            error={errors.subject}
            required
            data-autofocus
          />

          <div>
            <TagsInput
              label="標籤"
              placeholder="選擇預設標籤或輸入新標籤後按 Enter"
              data={defaultHashtagOptions}
              value={formData.hashtags}
              onChange={handleHashtagChange}
              maxTags={10}
              error={errors.hashtags}
              splitChars={[',', ' ', '|']}
              clearable
              description="最多可新增 10 個標籤。可從下拉選單選擇或自行輸入"
              comboboxProps={{
                zIndex: 1001,
                withinPortal: true,
              }}
            />
          </div>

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