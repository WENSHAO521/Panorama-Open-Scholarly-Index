import { OpenAccessView, openAccessMetadata } from '@/components/views/OpenAccessView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/journals/open-access/', openAccessMetadata, OpenAccessView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
