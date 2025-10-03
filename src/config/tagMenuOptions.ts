/**
 * 標籤選單選項配置檔案
 * 支援巢狀結構的標籤選單
 */

export interface TagMenuItem {
  label: string;
  value: string;
  children?: TagMenuItem[];
}

/**
 * 巢狀標籤選單選項
 * 結構: 樂器類別 -> 演奏技巧/風格
 */
export const TAG_MENU_OPTIONS: TagMenuItem[] = [
  {
    label: '吉他',
    value: '#吉他',
    children: [
      { label: 'Solo', value: '#吉他-Solo' },
      { label: 'Rhythm', value: '#吉他-Rhythm' },
      { label: 'Funk Rhythm', value: '#吉他-Funk-Rhythm' },
    ],
  },
  {
    label: 'Bass',
    value: '#Bass',
    children: [
      { label: 'Solo', value: '#Bass-Solo' },
    ],
  },
  {
    label: 'EP',
    value: '#EP',
    children: [
      { label: 'Solo', value: '#EP-Solo' },
      { label: 'Rhythm', value: '#EP-Rhythm' },
    ],
  },
];

/**
 * 將巢狀選單扁平化為字串陣列
 * 用於 TagsInput 的 data 屬性
 */
export function getFlatTagOptions(): string[] {
  const flattenOptions = (items: TagMenuItem[]): string[] => {
    return items.reduce<string[]>((acc, item) => {
      acc.push(item.value);
      if (item.children) {
        acc.push(...flattenOptions(item.children));
      }
      return acc;
    }, []);
  };

  return flattenOptions(TAG_MENU_OPTIONS);
}

/**
 * 根據標籤值取得完整的標籤路徑
 * 例如: '#吉他-Solo' -> ['吉他', 'Solo']
 */
export function getTagPath(tagValue: string): string[] {
  const findPath = (
    items: TagMenuItem[],
    target: string,
    currentPath: string[] = []
  ): string[] | null => {
    for (const item of items) {
      if (item.value === target) {
        return [...currentPath, item.label];
      }
      if (item.children) {
        const result = findPath(item.children, target, [...currentPath, item.label]);
        if (result) return result;
      }
    }
    return null;
  };

  return findPath(TAG_MENU_OPTIONS, tagValue) || [tagValue];
}
