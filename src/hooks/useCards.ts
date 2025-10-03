import { useCallback } from 'react';
import type { Card, CardFormData } from '../types';
import { useLocalStorage } from './useLocalStorage';
import { createCard, updateCard } from '../utils/cardUtils';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

export const useCards = () => {
  const [cards, setCards] = useLocalStorage<Card[]>(LOCAL_STORAGE_KEYS.CARDS, []);

  const addCard = useCallback((data: CardFormData) => {
    const newCard = createCard(data.subject, data.hashtags);
    setCards(prev => [...prev, newCard]);
    return newCard;
  }, [setCards]);

  const updateCardById = useCallback((cardId: string, updates: Partial<Card>) => {
    setCards(prev =>
      prev.map(card =>
        card.id === cardId ? updateCard(card, updates) : card
      )
    );
  }, [setCards]);

  const deleteCard = useCallback((cardId: string) => {
    setCards(prev => prev.filter(card => card.id !== cardId));
  }, [setCards]);

  const moveCard = useCallback((cardId: string, newPosition: { x: number; y: number }) => {
    updateCardById(cardId, { position: newPosition });
  }, [updateCardById]);

  const reorderCards = useCallback((newCardsOrder: Card[]) => {
    setCards(newCardsOrder);
  }, [setCards]);

  const findCard = useCallback((cardId: string) => {
    return cards.find(card => card.id === cardId);
  }, [cards]);

  const clearAllCards = useCallback(() => {
    setCards([]);
  }, [setCards]);

  return {
    cards,
    addCard,
    updateCardById,
    deleteCard,
    moveCard,
    reorderCards,
    findCard,
    clearAllCards,
  };
};