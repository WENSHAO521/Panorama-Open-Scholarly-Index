'use client'

import { useEffect } from 'react'

const FOCUSABLE = 'a[href], button, input, select, textarea, summary, [tabindex]'

/**
 * Makes a table that scrolls sideways reachable by keyboard: while a `.ledger-scroll` is wider than its place and
 * holds nothing that takes focus, it takes focus itself, so the arrow keys scroll it (WCAG 2.1.1). Not every browser
 * does this on its own.
 */
export function ScrollFocus() {
  useEffect(() => {
    const update = (el: Element) => {
      const needed = el.scrollWidth > el.clientWidth + 1 && !el.querySelector(FOCUSABLE)
      if (needed === el.hasAttribute('data-scroll-focus')) return
      if (!needed) {
        for (const a of ['data-scroll-focus', 'tabindex', 'role', 'aria-labelledby']) el.removeAttribute(a)
        return
      }
      el.setAttribute('data-scroll-focus', '')
      el.setAttribute('tabindex', '0')
      // Named after the section it is in, when that section has a name.
      const name = el.closest('section[aria-labelledby]')?.getAttribute('aria-labelledby')
      if (name) { el.setAttribute('role', 'group'); el.setAttribute('aria-labelledby', name) }
    }
    const sizes = new ResizeObserver(entries => { for (const e of entries) update(e.target) })
    const seen = new WeakSet<Element>()
    const scan = () => {
      for (const el of document.querySelectorAll('.ledger-scroll')) {
        if (seen.has(el)) update(el)
        else { seen.add(el); sizes.observe(el) }
      }
    }
    // Pages change and tables fill in after loading; one scan per frame at most.
    let frame = 0
    const later = () => { frame ||= requestAnimationFrame(() => { frame = 0; scan() }) }
    const changes = new MutationObserver(later)
    changes.observe(document.body, { childList: true, subtree: true })
    scan()
    return () => { cancelAnimationFrame(frame); changes.disconnect(); sizes.disconnect() }
  }, [])
  return null
}
