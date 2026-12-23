import { CiteView } from '@/components/views/CiteView'
import { citeMetadata } from '@/components/views/cite-metadata'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/cite/', citeMetadata, () => <CiteView />)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
