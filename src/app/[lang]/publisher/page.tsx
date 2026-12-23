import { Suspense } from 'react'
import { PublisherViewer } from '@/components/views/PublisherViewer'
import { translatedPage, type TranslatedLocale } from '@/i18n/routes'

const META: Record<TranslatedLocale, { title: string; description: string }> = {
  'zh-Hans': {
    title: '出版商',
    description: '在 POSI 中有收录期刊的出版商，由公开数据分片在浏览器中生成。',
  },
}

const page = translatedPage('/publisher/', l => ({ ...META[l], robots: { index: false } }), () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <PublisherViewer />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
