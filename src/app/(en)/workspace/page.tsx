import { WorkspaceView } from '@/components/views/WorkspaceView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: 'Research workspace · POSI',
  description: 'A local-first research workspace: saved publications, tags, notes, saved searches and history, stored only in your browser (IndexedDB), with BibTeX, RIS and CSL-JSON import and export.',
  alternates: pageAlternates('/workspace/'),
}

export default function Page() {
  return (
    <div className="wrap">
      <WorkspaceView />
    </div>
  )
}
