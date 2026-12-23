'use client'

// Save one publication to the local Research Workspace (IndexedDB in
// this browser only). Shows whether the work is already saved.

import { useEffect, useState } from 'react'
import type { Work } from '@/lib/openalex'
import { isSaved, saveItem, workToItem } from '@/lib/workspace'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'
import { text as en } from '@/i18n/pages/en/SaveToWorkspaceButton'
import { text as zhHans } from '@/i18n/pages/zh-Hans/SaveToWorkspaceButton'
import { text as zhHant } from '@/i18n/pages/zh-Hant/SaveToWorkspaceButton'
import { text as ko } from '@/i18n/pages/ko/SaveToWorkspaceButton'
import { text as fr } from '@/i18n/pages/fr/SaveToWorkspaceButton'
import { text as es } from '@/i18n/pages/es/SaveToWorkspaceButton'
import { text as ja } from '@/i18n/pages/ja/SaveToWorkspaceButton'

const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': zhHans, 'zh-Hant': zhHant, ko, fr, es, ja }

type State = 'unknown' | 'unsaved' | 'saving' | 'saved' | 'failed'

export function SaveToWorkspaceButton({ work }: { work: Work }) {
  const t = WORDS[useLocale()]
  const [state, setState] = useState<State>('unknown')

  useEffect(() => {
    let live = true
    isSaved(workToItem(work))
      .then(saved => { if (live) setState(saved ? 'saved' : 'unsaved') })
      .catch(() => { if (live) setState('unsaved') })
    return () => { live = false }
    // The work identity is its id; a new result list re-checks.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [work.id])

  async function save() {
    setState('saving')
    try {
      await saveItem(workToItem(work))
      setState('saved')
    } catch {
      setState('failed')
    }
  }

  return (
    <button
      type="button"
      className="btn btn-sm"
      disabled={state === 'saved' || state === 'saving'}
      aria-pressed={state === 'saved'}
      title={state === 'failed' ? t.failed : undefined}
      onClick={save}
    >
      {state === 'saved' ? t.saved : state === 'saving' ? t.saving : state === 'failed' ? t.failed : t.save}
    </button>
  )
}
