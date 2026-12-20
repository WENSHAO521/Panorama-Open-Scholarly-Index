import { StatusView } from '@/components/views/StatusView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: 'Status · POSI',
  description: 'Live checks of the POSI data layer and the scholarly services this site calls from your browser, with the data snapshot and rating release in this build.',
  alternates: pageAlternates('/status/'),
}

export default function Page() {
  return (
    <div className="wrap">
      <StatusView />
    </div>
  )
}
