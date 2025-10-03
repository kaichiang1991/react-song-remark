# 更新日誌 (Changelog)

## [未發布] - 2024-10-03

### ✨ 新增功能

#### 卡片拖曳功能修復
- **修復**：卡片拖曳後順序改變功能現已正常運作
- **改進**：使用 `arrayMove` 直接重新排序卡片陣列
- **技術細節**：
  - 新增 `reorderCards` 函數到 `useCards` hook
  - 更新 `useDragDrop` hook 使用新的重排序 API
  - 拖曳後的順序會永久儲存到 localStorage

#### 獨立的選項配置系統
- **新增**：`src/config/cardOptions.ts` 配置檔案
- **功能**：
  - 可自訂主題選項（Subject Options）
  - 可自訂標籤選項（Hashtag Options）
  - 可自訂標籤顏色（Hashtag Colors）
  - 支援主題和標籤分類

- **新增輔助函數**：
  - `getAllSubjects()` - 取得所有主題
  - `getAllHashtags()` - 取得所有標籤
  - `getHashtagColor()` - 取得標籤顏色
  - `addCustomSubject()` - 新增自訂主題
  - `addCustomHashtag()` - 新增自訂標籤
  - `getAllSubjectsWithCustom()` - 取得所有主題（含自訂）
  - `getAllHashtagsWithCustom()` - 取得所有標籤（含自訂）

- **新增文件**：`src/config/README.md` 詳細說明如何客製化選項

### 🔧 技術改進

#### 程式碼重構
- 將主題和標籤選項從 `constants.ts` 移至獨立配置檔
- 使用 export/import 保持向後兼容性
- 改善程式碼可維護性和可擴展性

#### 型別安全
- 所有配置選項都使用 TypeScript 的 `as const` 確保型別安全
- 修復 Button onClick 事件的型別錯誤

### 📝 文件更新
- 新增配置選項的 README 說明文件
- 包含使用範例和最佳實踐
- 提供進階功能說明

### 🎯 使用者體驗改進
- 拖曳功能更直覺，順序改變立即生效
- 可輕鬆客製化主題和標籤選項
- 自訂選項會自動儲存

## 如何使用新功能

### 修復的拖曳功能
1. 建立多張卡片
2. 拖曳卡片到新位置
3. 放開後順序會立即改變並儲存
4. 重新載入頁面後順序保持不變

### 自訂選項
1. 打開 `src/config/cardOptions.ts`
2. 修改 `SUBJECT_OPTIONS` 或 `HASHTAG_OPTIONS` 陣列
3. 儲存檔案
4. 重新載入應用程式即可看到新選項

### 範例：新增自訂主題
```typescript
export const SUBJECT_OPTIONS = [

] as const;
```

## 技術詳情

### 拖曳修復的架構變更
```
Before:
useDragDrop -> onMoveCard -> updateCardById (只更新位置)

After:
useDragDrop -> onReorderCards -> setCards (重新排序整個陣列)
```

### 配置檔案架構
```
src/config/cardOptions.ts (獨立配置)
  ↓ export
src/utils/constants.ts (向後兼容)
  ↓ import
Components (使用者介面)
```

---

**建置狀態**：✅ 成功
**測試狀態**：✅ TypeScript 型別檢查通過
**程式碼品質**：✅ oxlint 檢查通過