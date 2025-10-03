import type { Card } from '../types';
// 改用配置檔案中的函數
export { getHashtagColor } from '../config/cardOptions';

export const generateCardId = (): string => {
  return `card-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
};

export const createCard = (subject: string, hashtags: string[]): Card => {
  const now = new Date();
  return {
    id: generateCardId(),
    subject,
    hashtags,
    position: { x: 0, y: 0 },
    createdAt: now,
    updatedAt: now,
  };
};

export const updateCard = (card: Card, updates: Partial<Card>): Card => {
  return {
    ...card,
    ...updates,
    updatedAt: new Date(),
  };
};

export const formatHashtag = (tag: string): string => {
  const cleanTag = tag.trim();
  return cleanTag.startsWith('#') ? cleanTag : `#${cleanTag}`;
};

export const validateHashtag = (tag: string): boolean => {
  const cleanTag = tag.trim();
  // 允許字母、數字、中文、空格、連字號等常見字元
  // 只禁止開頭的 # 號重複出現
  if (cleanTag.length === 0) return false;

  const withoutHash = cleanTag.startsWith('#') ? cleanTag.slice(1) : cleanTag;
  return withoutHash.length > 0 && !withoutHash.includes('#');
};

export const sortCardsByDate = (cards: Card[], ascending = false): Card[] => {
  return [...cards].sort((a, b) => {
    const dateA = new Date(a.createdAt).getTime();
    const dateB = new Date(b.createdAt).getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

export const filterCardsByHashtag = (cards: Card[], hashtag: string): Card[] => {
  const normalizedTag = formatHashtag(hashtag);
  return cards.filter(card =>
    card.hashtags.some(tag => tag.toLowerCase() === normalizedTag.toLowerCase())
  );
};

export const searchCards = (cards: Card[], query: string): Card[] => {
  const lowercaseQuery = query.toLowerCase();
  return cards.filter(card =>
    card.subject.toLowerCase().includes(lowercaseQuery) ||
    card.hashtags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};