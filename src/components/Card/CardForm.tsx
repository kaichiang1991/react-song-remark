import React, { useState, useEffect } from 'react';
import {
  Modal,
  TextInput,
  Group,
  Button,
  Stack,
  TagsInput,
  Text,
} from '@mantine/core';
import type { ComboboxItem, TagsInputProps } from '@mantine/core';
import type { Card, CardFormData } from '../../types';
import { formatHashtag, validateHashtag } from '../../utils/cardUtils';
import { TAG_MENU_OPTIONS } from '../../config/tagMenuOptions';
import type { TagMenuItem } from '../../config/tagMenuOptions';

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

  // 將巢狀選單轉換為帶有群組標記的選項
  const convertToTagsInputData = (items: TagMenuItem[]): ComboboxItem[] => {
    const result: ComboboxItem[] = [];

    items.forEach(item => {
      if (item.children) {
        // 加入群組標題(僅用於顯示)
        result.push({
          value: `__group__${item.label}`,
          label: item.label,
          disabled: true,
        });
        // 加入子選項,顯示格式為 ${groupName}-${tagName}
        item.children.forEach(child => {
          result.push({
            value: child.value,
            label: `  ${item.label}-${child.label}`,
          });
        });
      } else {
        result.push({
          value: item.value,
          label: item.label,
        });
      }
    });

    return result;
  };

  const tagSelectData = convertToTagsInputData(TAG_MENU_OPTIONS);

  // 自訂選項渲染,讓群組標題有不同的樣式
  const renderSelectOption: NonNullable<TagsInputProps['renderOption']> = ({ option }) => {
    // 支援字串或物件兩種 option 型別
    const valueStr = typeof option === 'string' ? option : option.value;
    const labelText = typeof option === 'string'
      ? option
      : 'label' in option && typeof option.label === 'string'
        ? option.label
        : option.value;

    if (valueStr.startsWith('__group__')) {
      return (
        <Text fw={700} size="sm" c="dimmed" mt="xs">
          {labelText}
        </Text>
      );
    }
    return <Text>{labelText}</Text>;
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

          <TagsInput
            label="標籤"
            placeholder="從分類選單中選擇或輸入新標籤後按 Enter"
            data={tagSelectData}
            value={formData.hashtags}
            onChange={handleHashtagChange}
            maxTags={10}
            error={errors.hashtags}
            splitChars={[',', ' ', '|']}
            clearable
            renderOption={renderSelectOption}
            description="最多可新增 10 個標籤。可從分類選單選擇或自行輸入"
            comboboxProps={{
              zIndex: 1001,
              withinPortal: true,
            }}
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