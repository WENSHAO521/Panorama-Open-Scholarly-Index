'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { MagnifyingGlass, List, X, CaretDown } from '@phosphor-icons/react/dist/ssr'
import { extractDoi } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'
import { primaryNav, type NavGroup } from '@/lib/site-nav'
import { stripLocale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { useLocale, useMessages } from '@/i18n/LocaleProvider'
import { LocalizedLink } from './LocalizedLink'
import { LanguageSwitcher } from './LanguageSwitcher'

/** The official logo files, one for each colour scheme. Narrow headers show the mark with the short name instead. */
export function Logo({ full = false }: { full?: boolean }) {
  const { header } = useMessages()
  return (
    <>
      <span className={full ? 'brand__logo' : 'brand__logo brand__long'}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="on-light" src="/logos/posi-logo.svg" alt="" width={388} height={48} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="on-dark" src="/logos/posi-logo-white.svg" alt="" width={388} height={48} />
      </span>
      {!full && (
        <span className="brand__short">
          <svg viewBox="20 20 54 54" aria-hidden="true">
            <rect x="20" y="20" width="24" height="24" fill="currentColor" />
            <rect x="50" y="20" width="24" height="24" fill="var(--posi-brand-red)" />
            <rect x="20" y="50" width="24" height="24" fill="currentColor" />
            <rect x="50" y="50" width="24" height="8" fill="currentColor" />
          </svg>
          <span className="brand__name">{header.brandShort}</span>
        </span>
      )}
    </>
  )
}

function HeaderSearch({ onDone }: { onDone?: () => void }) {
  const router = useRouter()
  const onHome = stripLocale(usePathname() || '/') === '/'
  const locale = useLocale()
  const { header } = useMessages()
  const [q, setQ] = useState('')
  // Desktop and mobile copies render together; ids must not collide.
  const inputId = useId()
  function submit(e: FormEvent) {
    e.preventDefault()
    const v = q.trim()
    if (!v) return
    const doi = extractDoi(v)
    const to = localizedHref(locale, doi ? `/work/?id=${encodeURIComponent(doi)}` : `/publications/?q=${encodeURIComponent(v)}`)
    // Leaving the home page is a full load, like its links (see LocalizedLink).
    if (onHome) window.location.assign(to)
    else router.push(to)
    onDone?.()
  }
  return (
    <form onSubmit={submit} role="search" className="nav__search">
      <label htmlFor={inputId} className="sr-only">{header.searchLabel}</label>
      <MagnifyingGlass aria-hidden="true" />
      <input id={inputId} value={q} onChange={e => setQ(e.target.value)} placeholder={header.searchPlaceholder} />
    </form>
  )
}

function norm(p: string) { return p.split('?')[0].replace(/\/?$/, '/') }

/** The menu that holds the page: the one with the longest matching address. */
function activeGroup(groups: NavGroup[], pathname: string) {
  let best = { id: '', length: 1 }
  for (const g of groups) {
    for (const h of [...g.columns.flatMap(c => c.links.map(l => l.href)), ...g.match]) {
      const n = norm(h)
      if (pathname.startsWith(n) && n.length > best.length) best = { id: g.id, length: n.length }
    }
  }
  return best.id
}

/** A first-level menu and its second level, a panel across the page. Opens on click or hover; Escape, leaving it or following a link closes it. */
function Menu({ group, active, open, pathname, onOpen, onClose }: { group: NavGroup; active: boolean; open: boolean; pathname: string; onOpen: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  // Hover opens the menu before a click lands; the first click pins it open instead of dismissing it, the second click
  // closes it. The short wait lets the pointer cross a neighbour on its way into the panel.
  const hoverOpened = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const later = (run: () => void, ms: number) => { clearTimeout(timer.current); timer.current = setTimeout(run, ms) }
  const id = `menu-${group.id}`
  return (
    <div
      ref={ref}
      className="nav__item"
      onPointerEnter={e => { if (e.pointerType === 'mouse') later(() => { hoverOpened.current = true; onOpen() }, 90) }}
      onPointerLeave={e => { if (e.pointerType === 'mouse') later(() => { hoverOpened.current = false; onClose() }, 160) }}
      onBlur={e => { if (e.relatedTarget && !ref.current?.contains(e.relatedTarget as Node)) onClose() }}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={id}
        aria-current={active ? 'true' : undefined}
        onClick={() => {
          clearTimeout(timer.current)
          if (open && !hoverOpened.current) onClose()
          else onOpen()
          hoverOpened.current = false
        }}
        className="nav__link"
        data-active={active || undefined}
      >
        {group.label}
        <CaretDown aria-hidden="true" />
      </button>
      {open && (
        <div id={id} className="nav__panel">
          <div className="wrap nav__panel-in">
            <div className="nav__intro">
              <p className="nav__name">{group.label}</p>
              <p>{group.intro}</p>
            </div>
            {group.columns.map(c => (
              <div key={c.id}>
                <p className="nav__col" id={`${id}-${c.id}`}>{c.title}</p>
                <ul aria-labelledby={`${id}-${c.id}`}>
                  {c.links.map(l => (
                    <li key={l.href}>
                      <LocalizedLink href={l.href} onClick={onClose} aria-current={norm(l.href) === pathname ? 'page' : undefined}>
                        <b>{l.label}</b>
                        <span>{l.description}</span>
                      </LocalizedLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function SiteHeader() {
  const { common, header, nav } = useMessages()
  const groups = primaryNav(nav)
  const pathname = norm(stripLocale(usePathname() || '/'))
  const active = activeGroup(groups, pathname)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenMenu(null); setMobileOpen(o => { if (o) menuButtonRef.current?.focus(); return false }) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // A press outside the header closes an open menu: a touch screen has no pointer that leaves it.
  useEffect(() => {
    if (!openMenu) return
    const onDown = (e: PointerEvent) => { if (!(e.target as Element).closest('header.nav')) setOpenMenu(null) }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [openMenu])

  // The page behind the open sheet does not scroll.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])
  // The sheet and its button exist only under 1024px (chrome.css): a wider window closes it, or the page stays locked.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)')
    const onWide = () => { if (wide.matches) setMobileOpen(false) }
    wide.addEventListener('change', onWide)
    return () => wide.removeEventListener('change', onWide)
  }, [])
  const closeSheet = () => setMobileOpen(false)

  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a href="#main-content" className="skip-to">{common.skipToContent}</a>
        <LocalizedLink href="/" aria-label={header.homeLabel} className="brand"><Logo /></LocalizedLink>
        <nav aria-label={header.navPrimary} className="nav__links">
          {groups.map(g => (
            <Menu
              key={g.id}
              group={g}
              active={active === g.id}
              open={openMenu === g.id}
              pathname={pathname}
              onOpen={() => setOpenMenu(g.id)}
              onClose={() => setOpenMenu(m => (m === g.id ? null : m))}
            />
          ))}
        </nav>
        <div className="nav__tools">
          <div className="only-wide"><HeaderSearch /></div>
          <LocalizedLink href="/publications/" aria-label={header.searchLabel} title={header.searchLabel} className="chrome-btn not-wide">
            <MagnifyingGlass aria-hidden="true" />
          </LocalizedLink>
          <LanguageSwitcher />
          <span className="only-desk"><ThemeToggle /></span>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="chrome-btn nav__menu-btn"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? header.menuClose : header.menuOpen}
          onClick={() => setMobileOpen(o => !o)}
        >
          {mobileOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="sheet">
          <HeaderSearch onDone={closeSheet} />
          <ul aria-label={header.navMobile}>
            {groups.map(g => (
              <li key={g.id}>
                <button type="button" aria-expanded={expanded === g.id} onClick={() => setExpanded(x => (x === g.id ? null : g.id))} className="sheet__row">
                  {g.label}
                  <CaretDown aria-hidden="true" />
                </button>
                {expanded === g.id && (
                  <div className="sheet__group">
                    {g.columns.map(c => (
                      <div key={c.id}>
                        <p className="nav__col">{c.title}</p>
                        <ul>
                          {c.links.map(l => (
                            <li key={l.href}>
                              <LocalizedLink href={l.href} onClick={closeSheet} aria-current={norm(l.href) === pathname ? 'page' : undefined}>{l.label}</LocalizedLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="sheet__foot">{header.colourScheme} <ThemeToggle /></div>
        </div>
      )}
    </header>
  )
}
