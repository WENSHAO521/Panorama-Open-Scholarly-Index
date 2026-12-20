import { WorkspaceView } from '@/components/views/WorkspaceView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: '研究工作区 · POSI',
  description: '本地优先的研究工作区：保存的文献、标签、笔记、保存的检索与检索历史，只存放在你的浏览器（IndexedDB）中，支持 BibTeX、RIS 与 CSL-JSON 导入导出。',
  alternates: pageAlternates('/workspace/', 'zh-Hans'),
}

export default function Page() {
  return (
    <div className="wrap">
      <WorkspaceView />
    </div>
  )
}
