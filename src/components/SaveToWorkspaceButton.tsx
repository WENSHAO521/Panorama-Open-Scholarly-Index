'use client'

// Save one publication to the local Research Workspace (IndexedDB in
// this browser only). Shows whether the work is already saved.

import { useEffect, useState } from 'react'
import type { Work } from '@/lib/openalex'
import { isSaved, saveItem, workToItem } from '@/lib/workspace'
import type { Locale } from '@/i18n/config'
import { useLocale } from '@/i18n/LocaleProvider'

const en = { save: 'Save to workspace', saved: 'Saved in workspace', saving: 'Saving…', failed: 'Could not save (browser storage unavailable)' }
const WORDS: Record<Locale, typeof en> = {
  en,
  'zh-Hans': { save: '保存到工作区', saved: '已保存到工作区', saving: '正在保存…', failed: '无法保存（浏览器存储不可用）' },
}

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
