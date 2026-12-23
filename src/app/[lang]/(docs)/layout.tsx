import { DocsSidebar } from '@/components/DocsSidebar'

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="wrap docs-shell">
      <DocsSidebar />
      <div className="min-w-0">{children}</div>
    </div>
  )
}
