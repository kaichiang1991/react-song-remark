export const DEFAULT_SUBJECTS = [
  '工作任務',
  '個人計畫',
  '學習筆記',
  '購物清單',
  '會議記錄',
  '靈感想法',
  '待辦事項',
  '專案規劃',
] as const;

export const DEFAULT_HASHTAGS = [
  '#緊急',
  '#重要',
  '#待確認',
  '#進行中',
  '#已完成',
  '#暫停',
  '#想法',
  '#購買',
  '#學習',
  '#工作',
] as const;

export const HASHTAG_COLORS = [
  '#339af0', // 藍色
  '#40c057', // 綠色
  '#fd7e14', // 橙色
  '#e64980', // 粉色
  '#9775fa', // 紫色
  '#20c997', // 青色
  '#ffd43b', // 黃色
  '#ff6b6b', // 紅色
] as const;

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
  SETTINGS: 'trello-settings',
  CUSTOM_SUBJECTS: 'trello-custom-subjects',
  CUSTOM_HASHTAGS: 'trello-custom-hashtags',
} as const;

export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;