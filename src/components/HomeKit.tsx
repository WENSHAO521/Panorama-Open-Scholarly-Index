'use client'

import { useEffect } from 'react'

// The design kit's scripts (public/assets), for the home page only: the hero's entrance and the hover layer, the
// looping search window, the source diagram and the statement that lights up on scroll. They are started after React
// has taken over the page, because they rewrite parts of it; without them the page is complete and still.
const MODULES = ['/assets/motion/motion.js', '/assets/layout/layout.js', '/assets/diagrams/mount.js', '/assets/moments/moments.js']

export function HomeKit() {
  useEffect(() => {
    let left = MODULES.length
    const done = () => { if (--left === 0) document.documentElement.dataset.ready = '1' }
    for (const src of MODULES) {
      if (document.querySelector(`script[src="${src}"]`)) { done(); continue }
      const s = document.createElement('script')
      s.type = 'module'
      s.src = src
      s.onload = s.onerror = done
      document.body.append(s)
    }
  }, [])
  return null
}
