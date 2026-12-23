import { Suspense } from 'react'
import { JournalProfileView } from '@/components/views/JournalProfileView'
import { journalProfileMetadata } from '@/components/views/journal-metadata'
import { translatedPage } from '@/i18n/routes'

const page = translatedPage('/journal/', journalProfileMetadata, () => (
  <div className="wrap">
    <Suspense fallback={null}>
      <JournalProfileView />
    </Suspense>
  </div>
))

export const dynamicParams = false
export const generateStaticParams = page.params
export const generateMetadata = page.metadata
export default page.Page
