# 技術規格文件 (Technical Specification)

## 📋 專案概述
建立一個類似 Trello 的前端靜態網頁應用程式，支援卡片拖拽和管理功能。

## 🛠 技術棧

### 核心框架
- **React**: 19.1.1（最新版本，支援並發特性）
- **TypeScript**: ~5.9.3（型別安全）
- **Vite**: ^7.1.7（快速建置工具）

### UI 元件庫
- **Mantine UI**: 7.x（提供完整的響應式元件系統）
  - `@mantine/core` - 核心元件
  - `@mantine/hooks` - 實用 hooks
  - `@mantine/form` - 表單處理
  - `@emotion/react` - CSS-in-JS 樣式

### 拖拽功能
- **@dnd-kit/core**: 核心拖拽功能
- **@dnd-kit/sortable**: 排序功能
- **@dnd-kit/utilities**: 拖拽工具函數

### 程式碼品質
- **oxlint**: 快速的 JavaScript/TypeScript linter
- **Prettier**: 程式碼格式化工具
- **ESLint**: JavaScript 語法檢查

## 🏗 專案架構

### 目錄結構
```
src/
├── components/          # 可重用元件
│   ├── Card/           # 卡片相關元件
│   │   ├── Card.tsx
│   │   ├── CardForm.tsx
│   │   └── index.ts
│   ├── Board/          # 看板相關元件
│   │   ├── Board.tsx
│   │   ├── BoardGrid.tsx
│   │   └── index.ts
│   ├── UI/             # 通用 UI 元件
│   │   ├── HashtagSelector.tsx
│   │   ├── SubjectSelector.tsx
│   │   └── index.ts
│   └── Layout/         # 佈局元件
│       ├── AppShell.tsx
│       └── index.ts
├── hooks/              # 自定義 Hooks
│   ├── useCards.ts     # 卡片狀態管理
│   ├── useDragDrop.ts  # 拖拽邏輯
│   └── useLocalStorage.ts # 本地存儲
├── types/              # TypeScript 型別定義
│   ├── card.ts
│   ├── board.ts
│   └── index.ts
├── utils/              # 工具函數
│   ├── cardUtils.ts
│   ├── gridUtils.ts
│   └── constants.ts
├── styles/             # 全域樣式
│   ├── global.css
│   └── variables.css
├── App.tsx             # 主應用程式
├── main.tsx            # 應用程式入口
└── vite-env.d.ts       # Vite 型別聲明
```

## 📱 響應式設計規格

### 斷點設計
基於 Mantine 的斷點系統：

| 裝置類型 | 螢幕寬度 | 網格欄數 | 卡片尺寸 | 優先級 |
|---------|----------|----------|----------|--------|
| iPhone  | 320px+   | 1-2 欄   | 大型觸控 | 🥈 |
| iPad    | 768px+   | 3-4 欄   | 中等大小 | 🥇 |
| 桌面    | 1024px+  | 4-6 欄   | 緊湊佈局 | 🥉 |

### CSS Grid 配置
```css
.board-grid {
  display: grid;
  gap: 16px;
  padding: 16px;

  /* iPhone */
  grid-template-columns: 1fr;

  /* iPad */
  @media (min-width: 768px) {
    grid-template-columns: repeat(3, 1fr);
  }

  /* 桌面 */
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

## 🎯 核心功能規格

### 1. 卡片系統
```typescript
interface Card {
  id: string;
  subject: string;
  hashtags: string[];
  position: {
    x: number;
    y: number;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

### 2. 拖拽系統
- **dnd-kit 配置**：
  - `DndContext` 提供全域拖拽上下文
  - `useDraggable` 讓卡片可拖拽
  - `useDroppable` 定義放置區域
  - `rectCollisionDetection` 實現自動對齊

### 3. 狀態管理
- **本地狀態**：使用 React 19 的 `useState` 和 `useReducer`
- **資料持久化**：localStorage 儲存卡片資料
- **效能最佳化**：`useMemo` 和 `useCallback` 防止不必要的重新渲染

## 🔧 建置配置

### Vite 配置 (vite.config.ts)
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
```

### TypeScript 配置重點
- **嚴格模式**：啟用所有嚴格型別檢查
- **路徑別名**：設定 `@/` 指向 `src/`
- **JSX 支援**：React 19 的最新 JSX 轉換

### 程式碼品質配置
- **oxlint 規則**：JavaScript/TypeScript 最佳實踐
- **Prettier 格式**：統一的程式碼風格
- **Git hooks**：提交前自動檢查

## 🚀 效能最佳化策略

### 1. 元件最佳化
- **React.memo**：防止不必要的重新渲染
- **useMemo**：快取複雜計算結果
- **useCallback**：穩定化函數引用

### 2. 拖拽效能
- **虛擬化**：大量卡片時使用虛擬滾動
- **節流**：限制拖拽事件頻率
- **Web Workers**：複雜計算移到背景線程

### 3. 資源最佳化
- **代碼分割**：動態導入非關鍵元件
- **Tree shaking**：移除未使用的程式碼
- **Asset 最佳化**：圖片壓縮和懶載入

## 🔒 安全性考量

### 1. 資料驗證
- **輸入驗證**：所有使用者輸入需驗證
- **XSS 防護**：適當的內容轉義
- **型別安全**：TypeScript 確保型別正確性

### 2. 本地存儲
- **資料加密**：敏感資料加密儲存
- **容量限制**：防止 localStorage 溢出
- **資料備份**：定期備份使用者資料

## 📊 監控和除錯

### 1. 開發工具
- **React DevTools**：元件狀態檢查
- **Redux DevTools**：狀態變化追蹤
- **Performance 分析**：識別效能瓶頸

### 2. 錯誤處理
- **Error Boundaries**：React 錯誤捕獲
- **Try-catch**：同步錯誤處理
- **Promise.catch**：非同步錯誤處理

## 🧪 測試策略

### 1. 單元測試
- **Vitest**：快速的測試執行器
- **Testing Library**：React 元件測試
- **覆蓋率目標**：80% 程式碼覆蓋率

### 2. 整合測試
- **拖拽測試**：模擬使用者拖拽操作
- **響應式測試**：不同螢幕尺寸驗證
- **無障礙測試**：鍵盤和螢幕閱讀器

## 📦 部署規格

### 1. 靜態網站建置
- **輸出目錄**：`dist/`
- **資源最佳化**：自動壓縮和合併
- **瀏覽器支援**：ES2020+ 現代瀏覽器

### 2. 部署平台建議
- **Netlify**：簡單部署，CDN 加速
- **Vercel**：前端最佳化平台
- **GitHub Pages**：免費靜態網站託管

## 🔄 版本控制

### Git 工作流程
- **主分支**：`main` - 穩定的生產代碼
- **開發分支**：`develop` - 整合開發中的功能
- **功能分支**：`feature/*` - 獨立功能開發
- **提交規範**：Conventional Commits 格式

---

最後更新：2024-10-02
版本：1.0.0