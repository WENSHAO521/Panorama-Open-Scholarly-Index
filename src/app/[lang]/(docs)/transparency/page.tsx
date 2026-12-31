import { TransparencyView, transparencyMetadata } from '@/components/views/docs/TransparencyView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/transparency/', transparencyMetadata, TransparencyView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
