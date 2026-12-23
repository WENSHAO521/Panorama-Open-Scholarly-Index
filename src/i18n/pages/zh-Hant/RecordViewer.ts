import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: '正在載入記錄', errorTitle: '無法載入該記錄', missingTitle: '未找到該記錄',
  errorBody: '記錄檔案未能載入。請檢查網路連線後重新整理頁面。',
  missingBody: (code: string) => `沒有鍵為「${code}」的記錄。`, noKey: '未提供記錄鍵。', browse: '瀏覽期刊',
}
