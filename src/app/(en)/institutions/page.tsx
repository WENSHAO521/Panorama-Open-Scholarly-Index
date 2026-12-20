import { Suspense } from 'react'
import { InstitutionsView } from '@/components/views/InstitutionsView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: 'Institutions · POSI',
  description: 'Search research institutions in the Research Organization Registry (ROR), with persistent ROR IDs.',
  alternates: pageAlternates('/institutions/'),
}

export default function Page() {
  return (
    <div className="wrap">
      <Suspense fallback={null}>
        <InstitutionsView />
      </Suspense>
    </div>
  )
}
