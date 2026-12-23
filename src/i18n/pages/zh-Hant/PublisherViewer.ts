import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: '正在載入出版商', errorTitle: '無法載入該出版商', missingTitle: '未找到該出版商',
  errorBody: '出版商檔案未能載入。請檢查網路連線後重新整理頁面。',
  missingBody: (id: string) => `沒有鍵為「${id}」的出版商。`, noKey: '未提供出版商鍵。', browse: '瀏覽出版商',
}
