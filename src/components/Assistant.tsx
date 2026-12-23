'use client'

// The button of the AI search assistant, on every page. The panel, its words and the AI client load when it is first opened.

import dynamic from 'next/dynamic'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ChatCircleDots } from '@phosphor-icons/react/dist/ssr'
import { onOpenAssistant, type ReviewRequest } from '@/lib/assistant/open'

const AssistantPanel = dynamic(() => import('./AssistantPanel').then(m => m.AssistantPanel), { ssr: false })

export function Assistant({ label }: { label: string }) {
  const [open, setOpen] = useState(false)
  // Once opened the panel stays mounted, so closing it or changing page does not lose the conversation.
  const [used, setUsed] = useState(false)
  const [review, setReview] = useState<ReviewRequest | null>(null)
  const button = useRef<HTMLButtonElement>(null)

  useEffect(() => onOpenAssistant(r => { setReview(r); setUsed(true); setOpen(true) }), [])
  const close = useCallback(() => { setOpen(false); requestAnimationFrame(() => button.current?.focus()) }, [])
  const taken = useCallback(() => setReview(null), [])

  return (
    <>
      <button ref={button} type="button" className="ai-open no-print" hidden={open} aria-label={label} title={label} aria-haspopup="dialog"
        onClick={() => { setUsed(true); setOpen(true) }}>
        <ChatCircleDots aria-hidden />
      </button>
      {used && <AssistantPanel open={open} onClose={close} review={review} onReviewTaken={taken} />}
    </>
  )
}
