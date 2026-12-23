import { RankingsView, rankingsMetadata } from '@/components/views/RankingsView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/rankings/', rankingsMetadata, RankingsView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
