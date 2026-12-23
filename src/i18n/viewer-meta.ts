// Titles and descriptions of the pages whose English metadata is in src/app/(en)/<page>/page.tsx.
import type { TranslatedLocale } from './routes'
import { viewers as zhHans } from './pages/zh-Hans/viewers'

export type ViewerMeta = Record<'institutions' | 'publisher' | 'status' | 'work' | 'workspace', { title: string; description: string }>

export const VIEWER_META: Record<TranslatedLocale, ViewerMeta> = { 'zh-Hans': zhHans }
