'use client'

import { useEffect } from 'react'

/** Shows the page's scrollbar only while the page scrolls or the pointer is beside it (the rules are in globals.css). */
export function ScrollbarReveal() {
  useEffect(() => {
    const root = document.documentElement
    let timer: ReturnType<typeof setTimeout> | undefined
    let near = false
    const hideLater = () => { clearTimeout(timer); timer = setTimeout(() => { if (!near) root.removeAttribute('data-scrollbar') }, 900) }
    const show = () => { root.setAttribute('data-scrollbar', 'on'); hideLater() }
    const onMove = (e: PointerEvent) => {
      const now = e.clientX >= root.clientWidth - 24
      if (now === near) return
      near = now
      if (near) show()
      else hideLater()
    }
    root.setAttribute('data-scrollbar-ready', '')
    window.addEventListener('scroll', show, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      clearTimeout(timer)
      root.removeAttribute('data-scrollbar-ready')
      root.removeAttribute('data-scrollbar')
      window.removeEventListener('scroll', show)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])
  return null
}
