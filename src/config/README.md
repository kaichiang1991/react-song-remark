# 卡片選項配置說明

這個資料夾包含了卡片系統的可配置選項。您可以輕鬆地修改這些檔案來客製化您的卡片管理系統。

## 📝 檔案說明

### `cardOptions.ts`
主要的配置檔案，包含所有可自訂的選項。

## 🎨 可配置的選項

### 1. 主題選項 (Subject Options)

在 `SUBJECT_OPTIONS` 中定義您常用的主題類型：

```typescript
export const SUBJECT_OPTIONS = [
  // ... 在這裡新增您的主題
] as const;
```

**如何新增主題：**
1. 打開 `cardOptions.ts`
2. 在 `SUBJECT_OPTIONS` 陣列中新增您的主題
3. 儲存檔案，重新載入應用程式

### 2. 標籤選項 (Hashtag Options)

在 `HASHTAG_OPTIONS` 中定義您常用的標籤：

```typescript
export const HASHTAG_OPTIONS = [
  '#緊急',
  '#重要',
  '#待確認',
  // ... 在這裡新增您的標籤
] as const;
```

**注意事項：**
- 標籤必須以 `#` 開頭
- 標籤不能包含空格
- 建議使用簡短、易記的標籤名稱

### 3. 標籤顏色 (Hashtag Colors)

在 `HASHTAG_COLORS` 中定義標籤的顏色：

```typescript
export const HASHTAG_COLORS = [
  '#339af0', // 藍色
  '#40c057', // 綠色
  // ... 在這裡新增或修改顏色
] as const;
```

**顏色說明：**
- 使用十六進位色碼（例如 `#339af0`）
- 顏色會根據標籤文字的雜湊值循環使用
- 相同的標籤永遠使用相同的顏色

### 4. 分類設定（可選）

您可以使用 `SUBJECT_CATEGORIES` 和 `HASHTAG_CATEGORIES` 來組織您的選項：

```typescript
export const SUBJECT_CATEGORIES = {
  工作: ['工作任務', '會議記錄', '專案規劃'],
  個人: ['個人計畫', '購物清單', '靈感想法'],
  // ... 自訂分類
} as const;
```

## 🔧 使用範例

### 範例 1：新增「健康」類別的主題

```typescript
export const SUBJECT_OPTIONS = [
  // ... 現有主題
  '健康運動',
  '飲食計畫',
  '睡眠記錄',
] as const;
```

### 範例 2：新增專案管理相關標籤

```typescript
export const HASHTAG_OPTIONS = [
  // ... 現有標籤
  '#前端',
  '#後端',
  '#測試',
  '#部署',
  '#bug修復',
] as const;
```

### 範例 3：自訂顏色主題

```typescript
export const HASHTAG_COLORS = [
  '#FF6B6B', // 珊瑚紅
  '#4ECDC4', // 青綠色
  '#45B7D1', // 天藍色
  '#FFA07A', // 淺鮭色
  '#98D8C8', // 薄荷綠
] as const;
```

## 💡 進階功能

### 自訂主題和標籤

使用者在應用程式中建立的自訂主題和標籤會自動儲存到 localStorage：

- **自訂主題**：儲存在 `custom-subjects` 鍵中
- **自訂標籤**：儲存在 `custom-hashtags` 鍵中

### 輔助函數

配置檔案提供了以下輔助函數：

```typescript
// 取得所有主題（包含自訂）
getAllSubjectsWithCustom()

// 取得所有標籤（包含自訂）
getAllHashtagsWithCustom()

// 取得標籤顏色
getHashtagColor(tagText)

// 新增自訂主題
addCustomSubject(subject)

// 新增自訂標籤
addCustomHashtag(hashtag)
```

## 🎯 最佳實踐

1. **保持簡潔**：不要新增太多選項，以免選擇困難
2. **語義明確**：使用清楚、易懂的名稱
3. **一致性**：保持命名風格一致
4. **顏色對比**：確保顏色有足夠的對比度，方便閱讀
5. **定期整理**：移除不常用的選項

## 🔄 重置設定

如果您想重置所有設定，可以：

1. 清除瀏覽器的 localStorage
2. 或刪除以下鍵值：
   - `custom-subjects`
   - `custom-hashtags`

## 📚 相關文件

- [技術規格文件](../../docs/technical-spec.md)
- [功能規格文件](../../docs/functional-spec.md)
- [設計規格文件](../../docs/design-spec.md)

---

**需要協助？**
如果您在配置過程中遇到問題，請參考專案的主要 README 或提出 Issue。