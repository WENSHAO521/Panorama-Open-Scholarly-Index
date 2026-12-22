'use client'

import { PageLink } from '@/components/PageLink'
import { useEffect } from 'react'
import { PageHeader } from '@/components/db'

// Shown in place of a Chinese page that failed in the browser, inside the site's header and footer (as the English
// error page).
export default function PageError({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  useEffect(() => { console.error(error) }, [error])
  return (
    <div className="wrap">
      <PageHeader tone="red" art="gap" title="页面出错了" actions={<>
        <button type="button" className="btn btn-primary" onClick={() => retry()}>重试</button>
        <button type="button" className="btn" onClick={() => window.location.reload()}>刷新页面</button>
        <PageLink href="/zh/" className="btn">首页</PageLink>
      </>}>
        <p>
          显示此页面时出现问题。请重试；如果您正在使用浏览器的翻译功能，刷新页面后重新翻译通常可以解决。
        </p>
      </PageHeader>
    </div>
  )
}
