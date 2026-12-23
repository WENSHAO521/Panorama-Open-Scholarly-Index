import { WorkspaceView } from '@/components/views/WorkspaceView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage, type TranslatedLocale } from '@/i18n/routes'

const META: Record<TranslatedLocale, { title: string; description: string }> = {
  'zh-Hans': {
    title: '研究工作区 · POSI',
    description: '本地优先的研究工作区：保存的文献、标签、笔记、保存的检索与检索历史，只存放在你的浏览器（IndexedDB）中，支持 BibTeX、RIS 与 CSL-JSON 导入导出。',
  },
}

const page = translatedPage('/workspace/', l => ({ ...META[l], alternates: pageAlternates('/workspace/', l) }), () => (
  <div className="wrap">
    <WorkspaceView />
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
