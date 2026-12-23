// Titles and descriptions of the pages whose English metadata is in src/app/(en)/<page>/page.tsx.
import type { TranslatedLocale } from './routes'
import { viewers as zhHans } from './pages/zh-Hans/viewers'
import { viewers as zhHant } from './pages/zh-Hant/viewers'
import { viewers as ko } from './pages/ko/viewers'
import { viewers as fr } from './pages/fr/viewers'
import { viewers as es } from './pages/es/viewers'
import { viewers as ja } from './pages/ja/viewers'

export type ViewerMeta = Record<'compare' | 'institutions' | 'publisher' | 'status' | 'work' | 'workspace', { title: string; description: string }>

export const VIEWER_META: Record<TranslatedLocale, ViewerMeta> = { 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }
