// 從獨立配置檔案匯入選項
// 可以在 src/config/cardOptions.ts 中修改這些選項
export {
  SUBJECT_OPTIONS as DEFAULT_SUBJECTS,
  HASHTAG_OPTIONS as DEFAULT_HASHTAGS,
  HASHTAG_COLORS,
} from '../config/cardOptions';

export const GRID_CONFIG = {
  GAP: 16,
  MIN_CARD_WIDTH: 250,
  MAX_CARD_WIDTH: 300,
  MIN_CARD_HEIGHT: 120,
  PADDING: {
    XS: 16,
    SM: 16,
    MD: 24,
    LG: 32,
    XL: 48,
  },
} as const;

export const BREAKPOINTS = {
  XS: 320,
  SM: 375,
  MD: 768,
  LG: 1024,
  XL: 1200,
} as const;

export const LOCAL_STORAGE_KEYS = {
  CARDS: 'trello-cards',
  BOARDS: 'trello-boards',
  SETTINGS: 'trello-settings',
  CUSTOM_SUBJECTS: 'trello-custom-subjects',
  CUSTOM_HASHTAGS: 'trello-custom-hashtags',
} as const;

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

export const BOARD_COLORS = [
  '#e3f2fd', // 淺藍
  '#f3e5f5', // 淺紫
  '#e8f5e9', // 淺綠
  '#fff3e0', // 淺橙
  '#fce4ec', // 淺粉
  '#f1f8e9', // 淺黃綠
  '#e0f2f1', // 淺青
  '#fff9c4', // 淺黃
] as const;

export const getBoardColor = (index: number): string => {
  return BOARD_COLORS[index % BOARD_COLORS.length];
};