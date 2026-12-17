import { Suspense } from 'react'
import { JournalCompareView } from '@/components/views/JournalCompareView'

export const metadata = { title: 'Compare journals · POSI' }

export default function Page() {
  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <JournalCompareView />
      </Suspense>
    </div>
  )
}
