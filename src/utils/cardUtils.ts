import type { Card } from '../types';
import { HASHTAG_COLORS } from './constants';

export const generateCardId = (): string => {
  return `card-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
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

export const getHashtagColor = (tagText: string): string => {
  const hash = tagText.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);

  const colorIndex = Math.abs(hash) % HASHTAG_COLORS.length;
  return HASHTAG_COLORS[colorIndex];
};

export const formatHashtag = (tag: string): string => {
  const cleanTag = tag.trim();
  return cleanTag.startsWith('#') ? cleanTag : `#${cleanTag}`;
};

export const validateHashtag = (tag: string): boolean => {
  const cleanTag = tag.trim();
  return cleanTag.length > 1 && /^#?[^\s#]+$/.test(cleanTag);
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