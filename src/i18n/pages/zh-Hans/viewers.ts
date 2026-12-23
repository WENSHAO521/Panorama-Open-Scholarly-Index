import type { ViewerMeta } from '@/i18n/viewer-meta'

export const viewers: ViewerMeta = {
  institutions: {
    title: '机构 · POSI',
    description: '在研究机构注册库（ROR）中检索研究机构，附持久 ROR ID。',
  },
  publisher: {
    title: '出版商',
    description: '在 POSI 中有收录期刊的出版商，由公开数据分片在浏览器中生成。',
  },
  status: {
    title: '服务状态 · POSI',
    description: '实时检查 POSI 数据层与本站从浏览器调用的学术服务，并列出本构建的数据快照与评级发布。',
  },
  work: {
    title: '文献',
    description: '文献详情：作者、摘要、期刊、引用次数与现成的引文格式。',
  },
  workspace: {
    title: '研究工作区 · POSI',
    description: '本地优先的研究工作区：保存的文献、标签、笔记、保存的检索与检索历史，只存放在你的浏览器（IndexedDB）中，支持 BibTeX、RIS 与 CSL-JSON 导入导出。',
  },
}
