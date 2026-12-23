import { pageAlternates } from '@/i18n/alternates'
import { Suspense } from 'react'
import { JournalCompareView } from '@/components/views/JournalCompareView'

export const metadata = {
  title: 'Compare journals',
  description: 'Compare what POSI records for up to four journals side by side: details, indicators and Citation Ranking.',
  alternates: pageAlternates('/journals/compare/'),
}

export default function Page() {
  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <JournalCompareView />
      </Suspense>
    </div>
  )
}
