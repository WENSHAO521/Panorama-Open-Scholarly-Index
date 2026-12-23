import { CoreCollectionView, coreCollectionMetadata } from '@/components/views/CoreCollectionView'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/core-collection/', coreCollectionMetadata, CoreCollectionView)

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
