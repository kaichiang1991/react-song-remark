/**
 * 卡片選項配置檔案
 * 可以自由修改這些選項來客製化您的卡片系統
 */

/**
 * 預設主題選項（音樂編曲相關）
 * 可以在這裡新增或修改您常用的主題
 */
export const SUBJECT_OPTIONS = [
  '前奏 Intro',
  '主歌 Verse',
  '副歌 Chorus',
  '間奏 Interlude',
  '橋段 Bridge',
  '尾奏 Outro',
] as const;

/**
 * 預設標籤選項（音樂製作相關）
 * 可以在這裡新增或修改您常用的標籤
 */
export const HASHTAG_OPTIONS = [
  '#進行中',
  '#已完成',
  '#待修改',
  '#靈感',
  '#重要',
  '#緊急',
  '#吉他',
  '#鼓組',
  '#貝斯',
  '#鍵盤',
  '#人聲',
  '#混音',
  '#母帶',
  '#編曲',
  '#作詞',
  '#作曲',
] as const;

/**
 * 標籤顏色配置
 * 這些顏色會循環使用在不同的標籤上
 */
export const HASHTAG_COLORS = [
  '#339af0', // 藍色 - 工作相關
  '#40c057', // 綠色 - 已完成/健康
  '#fd7e14', // 橙色 - 重要/緊急
  '#e64980', // 粉色 - 個人/生活
  '#9775fa', // 紫色 - 學習/想法
  '#20c997', // 青色 - 財務/專案
  '#ffd43b', // 黃色 - 待確認/提醒
  '#ff6b6b', // 紅色 - 緊急/警告
  '#be4bdb', // 紫羅蘭 - 創意/娛樂
  '#15aabf', // 天藍色 - 社交/溝通
] as const;

/**
 * 主題分類（音樂製作專用）
 * 可以用來將主題分組顯示
 */
export const SUBJECT_CATEGORIES = {
  歌曲結構: ['前奏 Intro', '主歌 Verse', '副歌 Chorus', '過門 Interlude', '橋段 Bridge', '尾奏 Outro'],
  創作靈感: ['和弦進行', '旋律靈感', '歌詞片段'],
  製作階段: ['編曲想法', '混音筆記', '製作待辦'],
} as const;

/**
 * 標籤分類（音樂製作專用）
 * 可以用來將標籤分組顯示
 */
export const HASHTAG_CATEGORIES = {
  狀態: ['#進行中', '#已完成', '#待修改'],
  優先級: ['#緊急', '#重要', '#靈感'],
  樂器: ['#吉他', '#鼓組', '#貝斯', '#鍵盤', '#人聲'],
  製作階段: ['#編曲', '#作詞', '#作曲', '#混音', '#母帶'],
} as const;

/**
 * 取得所有主題選項
 */
export function getAllSubjects(): readonly string[] {
  return SUBJECT_OPTIONS;
}

/**
 * 取得所有標籤選項
 */
export function getAllHashtags(): readonly string[] {
  return HASHTAG_OPTIONS;
}

/**
 * 取得標籤顏色
 * @param tagText 標籤文字
 * @returns 對應的顏色代碼
 */
export function getHashtagColor(tagText: string): string {
  const hash = tagText.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);

  const colorIndex = Math.abs(hash) % HASHTAG_COLORS.length;
  return HASHTAG_COLORS[colorIndex];
}

/**
 * 新增自訂主題到本地儲存
 */
export function addCustomSubject(subject: string): void {
  const stored = localStorage.getItem('custom-subjects');
  const customSubjects = stored ? JSON.parse(stored) : [];

  if (!customSubjects.includes(subject)) {
    customSubjects.push(subject);
    localStorage.setItem('custom-subjects', JSON.stringify(customSubjects));
  }
}

/**
 * 取得自訂主題
 */
export function getCustomSubjects(): string[] {
  const stored = localStorage.getItem('custom-subjects');
  return stored ? JSON.parse(stored) : [];
}

/**
 * 新增自訂標籤到本地儲存
 */
export function addCustomHashtag(hashtag: string): void {
  const stored = localStorage.getItem('custom-hashtags');
  const customHashtags = stored ? JSON.parse(stored) : [];

  // 確保標籤以 # 開頭
  const formattedTag = hashtag.startsWith('#') ? hashtag : `#${hashtag}`;

  if (!customHashtags.includes(formattedTag)) {
    customHashtags.push(formattedTag);
    localStorage.setItem('custom-hashtags', JSON.stringify(customHashtags));
  }
}

/**
 * 取得自訂標籤
 */
export function getCustomHashtags(): string[] {
  const stored = localStorage.getItem('custom-hashtags');
  return stored ? JSON.parse(stored) : [];
}

/**
 * 取得所有主題（包含自訂）
 */
export function getAllSubjectsWithCustom(): string[] {
  return [...SUBJECT_OPTIONS, ...getCustomSubjects()];
}

/**
 * 取得所有標籤（包含自訂）
 */
export function getAllHashtagsWithCustom(): string[] {
  return [...HASHTAG_OPTIONS, ...getCustomHashtags()];
}