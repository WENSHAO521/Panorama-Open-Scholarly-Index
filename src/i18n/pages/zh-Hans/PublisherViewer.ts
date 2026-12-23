import type { text as en } from '../en/PublisherViewer'

export const text: typeof en = {
  loading: '正在加载出版商', errorTitle: '无法加载该出版商', missingTitle: '未找到该出版商',
  errorBody: '出版商文件未能加载。请检查网络连接后刷新页面。',
  missingBody: (id: string) => `没有键为“${id}”的出版商。`, noKey: '未提供出版商键。', browse: '浏览出版商',
}
