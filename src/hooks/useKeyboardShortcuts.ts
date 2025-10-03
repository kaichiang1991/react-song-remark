import { useEffect, useCallback } from 'react';

interface KeyboardShortcutsOptions {
  onAddCard?: () => void;
  onEscape?: () => void;
  onEnter?: () => void;
  disabled?: boolean;
}

export const useKeyboardShortcuts = ({
  onAddCard,
  onEscape,
  onEnter,
  disabled = false,
}: KeyboardShortcutsOptions) => {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (disabled) return;

      // 檢查是否在輸入框中
      const isInInput =
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target as HTMLElement)?.contentEditable === 'true';

      // Ctrl+N 或 Cmd+N 新增卡片
      if ((event.ctrlKey || event.metaKey) && event.key === 'n') {
        event.preventDefault();
        onAddCard?.();
        return;
      }

      // 如果在輸入框中，只處理特定的按鍵
      if (isInInput) {
        if (event.key === 'Escape') {
          event.preventDefault();
          onEscape?.();
        }
        return;
      }

      // 其他快捷鍵只在非輸入框中有效
      switch (event.key) {
        case 'Escape':
          event.preventDefault();
          onEscape?.();
          break;
        case 'Enter':
          event.preventDefault();
          onEnter?.();
          break;
      }
    },
    [disabled, onAddCard, onEscape, onEnter]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return {
    // 可以回傳一些狀態或方法供元件使用
  };
};