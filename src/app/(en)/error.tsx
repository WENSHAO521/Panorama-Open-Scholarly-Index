'use client'

import { PageLink } from '@/components/PageLink'
import { useEffect } from 'react'
import { PageHeader } from '@/components/db'

// Shown in place of a page that failed in the browser, inside the site's
// header and footer, instead of the framework's bare error screen.
export default function PageError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="wrap">
      <PageHeader tone="red" art="gap" title="This page stopped working" actions={<>
        <button type="button" className="btn btn-primary" onClick={() => retry()}>Try again</button>
        <button type="button" className="btn" onClick={() => window.location.reload()}>Reload the page</button>
        <PageLink href="/" className="btn">Home</PageLink>
      </>}>
        <p>
          Something went wrong while showing this page. Try again; if you are using your browser&rsquo;s translation,
          reloading the page and translating it again usually helps.
        </p>
      </PageHeader>
    </div>
  )
}
