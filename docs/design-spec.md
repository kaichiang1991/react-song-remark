# 設計規格文件 (Design Specification)

## 🎨 設計系統概述
建立一個現代、直覺且響應式的卡片管理介面，以 Material Design 3.0 和 Mantine 設計語言為基礎，針對觸控裝置優化。

## 🎯 設計原則

### 1. 簡潔性 (Simplicity)
- **極簡介面**：移除不必要的視覺元素
- **清晰資訊層級**：重要資訊突出顯示
- **直覺操作**：符合使用者期望的互動模式

### 2. 可用性 (Usability)
- **觸控友善**：適當的觸控區域大小
- **無障礙支援**：符合 WCAG 2.1 AA 標準
- **回饋機制**：即時的視覺和觸覺回饋

### 3. 一致性 (Consistency)
- **設計語言統一**：遵循 Mantine 設計規範
- **互動模式一致**：相同操作在不同場景下行為一致
- **視覺風格統一**：顏色、字體、間距保持一致

## 🎨 視覺設計系統

### 1. 色彩系統

#### 1.1 主色調 (Primary Colors)
```css
:root {
  /* Mantine 預設藍色系 */
  --mantine-primary-0: #e7f5ff;
  --mantine-primary-1: #d0ebff;
  --mantine-primary-2: #a5d8ff;
  --mantine-primary-3: #74c0fc;
  --mantine-primary-4: #339af0;
  --mantine-primary-5: #228be6; /* 主色 */
  --mantine-primary-6: #1c7ed6;
  --mantine-primary-7: #1971c2;
  --mantine-primary-8: #1864ab;
  --mantine-primary-9: #145a96;
}
```

#### 1.2 語義色彩 (Semantic Colors)
```css
:root {
  /* 成功 */
  --color-success: #40c057;
  --color-success-light: #d3f9d8;

  /* 警告 */
  --color-warning: #fd7e14;
  --color-warning-light: #fff4e6;

  /* 錯誤 */
  --color-error: #fa5252;
  --color-error-light: #ffe0e0;

  /* 資訊 */
  --color-info: #339af0;
  --color-info-light: #e7f5ff;
}
```

#### 1.3 中性色彩 (Neutral Colors)
```css
:root {
  /* 文字色彩 */
  --color-text-primary: #212529;
  --color-text-secondary: #495057;
  --color-text-disabled: #adb5bd;

  /* 背景色彩 */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f8f9fa;
  --color-bg-tertiary: #e9ecef;

  /* 邊框色彩 */
  --color-border-light: #e9ecef;
  --color-border-medium: #ced4da;
  --color-border-dark: #adb5bd;
}
```

#### 1.4 Hashtag 色彩系統
```css
:root {
  /* 預設 Hashtag 顏色（8 種循環使用） */
  --hashtag-color-1: #339af0; /* 藍色 */
  --hashtag-color-2: #40c057; /* 綠色 */
  --hashtag-color-3: #fd7e14; /* 橙色 */
  --hashtag-color-4: #e64980; /* 粉色 */
  --hashtag-color-5: #9775fa; /* 紫色 */
  --hashtag-color-6: #20c997; /* 青色 */
  --hashtag-color-7: #ffd43b; /* 黃色 */
  --hashtag-color-8: #ff6b6b; /* 紅色 */
}
```

### 2. 字體系統

#### 2.1 字體家族
```css
:root {
  /* 系統字體優先 */
  --font-family-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI',
                        Roboto, 'Helvetica Neue', Arial, sans-serif;

  /* 等寬字體（程式碼） */
  --font-family-mono: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono',
                      Consolas, 'Courier New', monospace;
}
```

#### 2.2 字體尺寸階層
```css
:root {
  /* 標題 */
  --font-size-h1: 2rem;    /* 32px */
  --font-size-h2: 1.5rem;  /* 24px */
  --font-size-h3: 1.25rem; /* 20px */

  /* 內文 */
  --font-size-lg: 1.125rem; /* 18px */
  --font-size-md: 1rem;     /* 16px */
  --font-size-sm: 0.875rem; /* 14px */
  --font-size-xs: 0.75rem;  /* 12px */
}
```

#### 2.3 字重 (Font Weight)
```css
:root {
  --font-weight-light: 300;
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
}
```

### 3. 間距系統

#### 3.1 基礎間距 (基於 8px 網格)
```css
:root {
  --spacing-xs: 0.25rem; /* 4px */
  --spacing-sm: 0.5rem;  /* 8px */
  --spacing-md: 1rem;    /* 16px */
  --spacing-lg: 1.5rem;  /* 24px */
  --spacing-xl: 2rem;    /* 32px */
  --spacing-xxl: 3rem;   /* 48px */
}
```

#### 3.2 元件內間距
```css
.card {
  padding: var(--spacing-md); /* 16px */
}

.card-header {
  margin-bottom: var(--spacing-sm); /* 8px */
}

.hashtag {
  margin: var(--spacing-xs); /* 4px */
  padding: var(--spacing-xs) var(--spacing-sm); /* 4px 8px */
}
```

### 4. 陰影系統

#### 4.1 高度層級
```css
:root {
  /* 卡片陰影 */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.12);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);

  /* 拖拽時陰影 */
  --shadow-dragging: 0 20px 25px rgba(0, 0, 0, 0.15);

  /* 按鈕陰影 */
  --shadow-button: 0 2px 4px rgba(0, 0, 0, 0.1);
}
```

## 📱 元件設計規格

### 1. 卡片 (Card) 設計

#### 1.1 卡片結構
```
┌─────────────────────────┐
│ [×]                     │ ← 刪除按鈕 (右上角)
│                         │
│ Subject 文字內容         │ ← 主題區域
│                         │
│ #tag1 #tag2 #tag3      │ ← 標籤區域
│                         │
│         建立時間         │ ← 時間戳記 (右下角)
└─────────────────────────┘
```

#### 1.2 卡片樣式規格
```css
.card {
  /* 基礎樣式 */
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border-light);
  border-radius: 8px;
  box-shadow: var(--shadow-sm);

  /* 尺寸 */
  min-height: 120px;
  max-width: 300px;
  padding: var(--spacing-md);

  /* 互動狀態 */
  transition: all 0.2s ease;
  cursor: grab;
}

.card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.card.dragging {
  opacity: 0.8;
  box-shadow: var(--shadow-dragging);
  transform: rotate(5deg);
  cursor: grabbing;
}
```

#### 1.3 響應式卡片尺寸
```css
/* iPhone (320px+) */
@media (max-width: 767px) {
  .card {
    min-height: 140px;
    padding: var(--spacing-lg);
  }
}

/* iPad (768px+) */
@media (min-width: 768px) and (max-width: 1023px) {
  .card {
    min-height: 120px;
    padding: var(--spacing-md);
  }
}

/* 桌面 (1024px+) */
@media (min-width: 1024px) {
  .card {
    min-height: 100px;
    padding: var(--spacing-sm) var(--spacing-md);
  }
}
```

### 2. Hashtag 設計

#### 2.1 Hashtag 視覺樣式
```css
.hashtag {
  /* 基礎樣式 */
  display: inline-block;
  background: var(--hashtag-color-1);
  color: white;
  border-radius: 12px;
  padding: 2px 8px;
  margin: 2px;

  /* 字體 */
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-medium);

  /* 動畫 */
  transition: all 0.2s ease;
}

.hashtag:hover {
  transform: scale(1.05);
  opacity: 0.9;
}
```

#### 2.2 Hashtag 色彩分配演算法
```typescript
const getHashtagColor = (tagText: string): string => {
  // 基於標籤文字內容的 hash 值決定顏色
  const hash = tagText.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);

  const colorIndex = Math.abs(hash) % 8 + 1;
  return `var(--hashtag-color-${colorIndex})`;
};
```

### 3. 按鈕設計

#### 3.1 主要按鈕 (Primary Button)
```css
.btn-primary {
  background: var(--mantine-primary-5);
  color: white;
  border: none;
  border-radius: 6px;
  padding: 8px 16px;
  font-weight: var(--font-weight-medium);
  box-shadow: var(--shadow-button);
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background: var(--mantine-primary-6);
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(0);
  box-shadow: var(--shadow-sm);
}
```

#### 3.2 觸控區域最佳化
```css
/* 最小觸控區域：44px × 44px */
.btn {
  min-width: 44px;
  min-height: 44px;

  /* 視覺大小可以較小，但觸控區域保持 44px */
  position: relative;
}

.btn::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 44px;
  height: 44px;
  z-index: -1;
}
```

### 4. 表單元件設計

#### 4.1 輸入框 (Input Field)
```css
.input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-border-medium);
  border-radius: 6px;
  font-size: var(--font-size-md);
  background: var(--color-bg-primary);
  transition: border-color 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--mantine-primary-5);
  box-shadow: 0 0 0 3px rgba(34, 139, 230, 0.1);
}
```

#### 4.2 下拉選單 (Select)
```css
.select {
  position: relative;
  width: 100%;
}

.select-trigger {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-border-medium);
  border-radius: 6px;
  background: white;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.select-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: white;
  border: 1px solid var(--color-border-light);
  border-radius: 6px;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  max-height: 200px;
  overflow-y: auto;
}
```

## 🎭 動畫和過渡效果

### 1. 卡片動畫

#### 1.1 卡片出現動畫
```css
@keyframes card-enter {
  from {
    opacity: 0;
    transform: translateY(20px) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.card-enter {
  animation: card-enter 0.3s ease-out;
}
```

#### 1.2 拖拽動畫
```css
.card-dragging {
  animation: subtle-float 2s ease-in-out infinite;
}

@keyframes subtle-float {
  0%, 100% { transform: translateY(0px) rotate(5deg); }
  50% { transform: translateY(-2px) rotate(5deg); }
}
```

### 2. 過渡效果時間

#### 2.1 標準過渡時間
```css
:root {
  --transition-fast: 0.15s;     /* 按鈕點擊 */
  --transition-normal: 0.3s;    /* 一般動畫 */
  --transition-slow: 0.5s;      /* 複雜動畫 */
}
```

#### 2.2 緩動函數
```css
:root {
  --ease-out-quad: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-out-quart: cubic-bezier(0.165, 0.84, 0.44, 1);
  --ease-in-out-quad: cubic-bezier(0.455, 0.03, 0.515, 0.955);
}
```

## 📱 響應式設計詳細規格

### 1. 斷點系統
```css
:root {
  --breakpoint-xs: 320px;   /* iPhone SE */
  --breakpoint-sm: 375px;   /* iPhone 標準 */
  --breakpoint-md: 768px;   /* iPad 直向 */
  --breakpoint-lg: 1024px;  /* iPad 橫向 */
  --breakpoint-xl: 1200px;  /* 桌面 */
}
```

### 2. Grid 佈局系統

#### 2.1 iPhone 佈局 (320px - 767px)
```css
.board-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
}

/* iPhone Plus/Max */
@media (min-width: 414px) {
  .board-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

#### 2.2 iPad 佈局 (768px - 1023px)
```css
@media (min-width: 768px) {
  .board-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-lg);
    padding: var(--spacing-lg);
  }
}

/* iPad 橫向 */
@media (min-width: 1024px) {
  .board-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

#### 2.3 桌面佈局 (1024px+)
```css
@media (min-width: 1024px) {
  .board-grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: var(--spacing-md);
    padding: var(--spacing-xl);
    max-width: 1400px;
    margin: 0 auto;
  }
}
```

## ♿ 無障礙設計規範

### 1. 色彩對比度
- **正常文字**：至少 4.5:1 對比度
- **大文字**：至少 3:1 對比度
- **UI 元件**：至少 3:1 對比度

### 2. 鍵盤導航
```css
/* 焦點指示器 */
*:focus {
  outline: 2px solid var(--mantine-primary-5);
  outline-offset: 2px;
}

/* 跳到主要內容的連結 */
.skip-link {
  position: absolute;
  top: -40px;
  left: 6px;
  background: var(--mantine-primary-5);
  color: white;
  padding: 8px;
  text-decoration: none;
  border-radius: 4px;
}

.skip-link:focus {
  top: 6px;
}
```

### 3. 螢幕閱讀器支援
```html
<!-- 卡片結構 -->
<div
  role="article"
  aria-label="卡片：工作任務"
  tabindex="0"
>
  <h3 id="card-title-1">工作任務</h3>
  <div
    role="list"
    aria-labelledby="card-title-1"
    aria-label="標籤列表"
  >
    <span role="listitem" aria-label="標籤：緊急">#緊急</span>
    <span role="listitem" aria-label="標籤：重要">#重要</span>
  </div>
</div>
```

## 🎨 主題系統

### 1. 淺色主題 (預設)
```css
[data-theme="light"] {
  --bg-primary: #ffffff;
  --bg-secondary: #f8f9fa;
  --text-primary: #212529;
  --text-secondary: #495057;
}
```

### 2. 深色主題 (未來擴展)
```css
[data-theme="dark"] {
  --bg-primary: #1a1b1e;
  --bg-secondary: #25262b;
  --text-primary: #f8f9fa;
  --text-secondary: #ced4da;
}
```

## 📐 設計檢查清單

### ✅ 視覺設計
- [ ] 色彩對比度符合 WCAG AA 標準
- [ ] 字體大小在各裝置上清晰可讀
- [ ] 觸控區域大小適當（最小 44px）
- [ ] 視覺層級清晰明確

### ✅ 互動設計
- [ ] 所有互動元素都有視覺回饋
- [ ] 拖拽操作流暢自然
- [ ] 載入狀態明確顯示
- [ ] 錯誤訊息清楚易懂

### ✅ 響應式設計
- [ ] 三種裝置斷點測試通過
- [ ] 橫直向切換流暢
- [ ] 內容在各尺寸下都完整顯示
- [ ] 效能在低端裝置上可接受

### ✅ 無障礙設計
- [ ] 鍵盤導航完整支援
- [ ] 螢幕閱讀器標籤正確
- [ ] 色彩不是唯一的資訊傳達方式
- [ ] 動畫可以被停用

---

最後更新：2024-10-02
版本：1.0.0