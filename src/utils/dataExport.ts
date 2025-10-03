import type { Board } from '../types';

export interface ExportData {
  version: string;
  exportedAt: string;
  boards: Board[];
}

/**
 * 匯出所有看板資料為 JSON 檔案
 */
export const exportBoards = (boards: Board[]): void => {
  const data: ExportData = {
    version: '1.0.0',
    exportedAt: new Date().toISOString(),
    boards,
  };

  const jsonString = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `song-remark-backup-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * 從 JSON 檔案匯入看板資料
 */
export const importBoards = (file: File): Promise<Board[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const content = event.target?.result as string;
        const data: ExportData = JSON.parse(content);

        // 驗證資料格式
        if (!data.boards || !Array.isArray(data.boards)) {
          throw new Error('無效的資料格式');
        }

        // 轉換日期字串為 Date 物件
        const boards: Board[] = data.boards.map(board => ({
          ...board,
          createdAt: new Date(board.createdAt),
          updatedAt: new Date(board.updatedAt),
          cards: board.cards.map(card => ({
            ...card,
            createdAt: new Date(card.createdAt),
            updatedAt: new Date(card.updatedAt),
          })),
        }));

        resolve(boards);
      } catch (error) {
        reject(error instanceof Error ? error : new Error('匯入失敗'));
      }
    };

    reader.onerror = () => {
      reject(new Error('檔案讀取失敗'));
    };

    reader.readAsText(file);
  });
};

/**
 * 匯出為 Markdown 格式
 */
export const exportAsMarkdown = (boards: Board[]): void => {
  let markdown = `# Song Remark 看板\n\n`;
  markdown += `匯出時間: ${new Date().toLocaleString('zh-TW')}\n\n---\n\n`;

  boards.forEach((board, index) => {
    markdown += `## ${index + 1}. ${board.title}\n\n`;

    if (board.cards.length === 0) {
      markdown += `*此看板尚無卡片*\n\n`;
    } else {
      board.cards.forEach((card, cardIndex) => {
        markdown += `### ${cardIndex + 1}. ${card.subject}\n\n`;
        if (card.hashtags.length > 0) {
          markdown += `**標籤**: ${card.hashtags.join(' ')}\n\n`;
        }
        markdown += `---\n\n`;
      });
    }
  });

  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = `song-remark-${new Date().toISOString().split('T')[0]}.md`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
