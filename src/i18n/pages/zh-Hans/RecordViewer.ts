import type { text as en } from '../en/RecordViewer'

export const text: typeof en = {
  loading: '正在加载记录', errorTitle: '无法加载该记录', missingTitle: '未找到该记录',
  errorBody: '记录文件未能加载。请检查网络连接后刷新页面。',
  missingBody: (code: string) => `没有键为“${code}”的记录。`, noKey: '未提供记录键。', browse: '浏览期刊',
}
