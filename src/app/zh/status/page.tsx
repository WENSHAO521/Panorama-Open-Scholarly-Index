import { StatusView } from '@/components/views/StatusView'
import { pageAlternates } from '@/i18n/alternates'

export const metadata = {
  title: '服务状态 · POSI',
  description: '实时检查 POSI 数据层与本站从浏览器调用的学术服务，并列出本构建的数据快照与评级发布。',
  alternates: pageAlternates('/status/', 'zh-Hans'),
}

export default function Page() {
  return (
    <div className="wrap">
      <StatusView />
    </div>
  )
}
