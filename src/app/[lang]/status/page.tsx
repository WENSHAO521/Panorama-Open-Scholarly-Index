import { StatusView } from '@/components/views/StatusView'
import { pageAlternates } from '@/i18n/alternates'
import { translatedPage, type TranslatedLocale } from '@/i18n/routes'

const META: Record<TranslatedLocale, { title: string; description: string }> = {
  'zh-Hans': {
    title: '服务状态 · POSI',
    description: '实时检查 POSI 数据层与本站从浏览器调用的学术服务，并列出本构建的数据快照与评级发布。',
  },
}

const page = translatedPage('/status/', l => ({ ...META[l], alternates: pageAlternates('/status/', l) }), () => (
  <div className="wrap">
    <StatusView />
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
