import { useState, useEffect } from 'react';
import type { Board, BoardFormData, Card, CardFormData } from '../types';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

export function useBoards() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 從 localStorage 載入歌曲資料
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEYS.BOARDS);
    if (stored) {
      try {
        const parsedBoards: Board[] = JSON.parse(stored);
        // 轉換日期字串為 Date 物件
        const boardsWithDates = parsedBoards.map(board => ({
          ...board,
          createdAt: new Date(board.createdAt),
          updatedAt: new Date(board.updatedAt),
          cards: board.cards.map(card => ({
            ...card,
            createdAt: new Date(card.createdAt),
            updatedAt: new Date(card.updatedAt),
          })),
        }));
        setBoards(boardsWithDates);
      } catch (error) {
        console.error('Failed to parse boards from localStorage:', error);
      }
    }
    setIsLoaded(true);
  }, []);

  // 儲存歌曲資料到 localStorage (只在載入完成後才執行)
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.BOARDS, JSON.stringify(boards));
    }
  }, [boards, isLoaded]);

  // 新增歌曲
  const addBoard = (data: BoardFormData) => {
    setBoards(prev => {
      const newBoard: Board = {
        id: `board-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
        title: data.title,
        cards: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return [...prev, newBoard];
    });
  };

  // 更新歌曲
  const updateBoard = (boardId: string, data: Partial<BoardFormData>) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? { ...board, ...data, updatedAt: new Date() }
          : board
      )
    );
  };

  // 刪除歌曲
  const deleteBoard = (boardId: string) => {
    setBoards(prev => prev.filter(board => board.id !== boardId));
  };

  // 重新排序歌曲(不需要更新顏色,顏色由 BoardGrid 根據 index 動態決定)
  const reorderBoards = (newBoards: Board[]) => {
    setBoards(newBoards);
  };

  // 新增段落到指定歌曲
  const addCardToBoard = (boardId: string, cardData: CardFormData) => {
    const newCard: Card = {
      id: `card-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`,
      subject: cardData.subject,
      hashtags: cardData.hashtags,
      position: { x: 0, y: 0 },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              cards: [...board.cards, newCard],
              updatedAt: new Date(),
            }
          : board
      )
    );
  };

  // 更新指定歌曲的段落
  const updateCardInBoard = (
    boardId: string,
    cardId: string,
    updates: Partial<Pick<Card, 'subject' | 'hashtags'>>
  ) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              cards: board.cards.map(card =>
                card.id === cardId
                  ? { ...card, ...updates, updatedAt: new Date() }
                  : card
              ),
              updatedAt: new Date(),
            }
          : board
      )
    );
  };

  // 刪除指定歌曲的段落
  const deleteCardFromBoard = (boardId: string, cardId: string) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              cards: board.cards.filter(card => card.id !== cardId),
              updatedAt: new Date(),
            }
          : board
      )
    );
  };

  // 重新排序指定歌曲的段落
  const reorderCardsInBoard = (boardId: string, newCards: Card[]) => {
    setBoards(prev =>
      prev.map(board =>
        board.id === boardId
          ? {
              ...board,
              cards: newCards,
              updatedAt: new Date(),
            }
          : board
      )
    );
  };

  // 匯入歌曲資料
  const importBoards = (importedBoards: Board[]) => {
    setBoards(importedBoards);
  };

  // 清空所有歌曲
  const clearAllBoards = () => {
    setBoards([]);
  };

  return {
    boards,
    addBoard,
    updateBoard,
    deleteBoard,
    reorderBoards,
    addCardToBoard,
    updateCardInBoard,
    deleteCardFromBoard,
    reorderCardsInBoard,
    importBoards,
    clearAllBoards,
  };
}
