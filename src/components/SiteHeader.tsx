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

/**
 * The Panorama block mark, same geometry as public/posi-logo.svg (three
 * ink blocks, one brand-red block, one bar). Ink blocks use currentColor so
 * the mark follows the colour scheme; the red block stays the brand red.
 */
export function Logo({ full = false }: { full?: boolean }) {
  const { header } = useMessages()
  return (
    <>
      <svg viewBox="20 20 54 54" aria-hidden="true">
        <rect x="20" y="20" width="24" height="24" fill="currentColor" />
        <rect x="50" y="20" width="24" height="24" fill="var(--posi-brand-red)" />
        <rect x="20" y="50" width="24" height="24" fill="currentColor" />
        <rect x="50" y="50" width="24" height="8" fill="currentColor" />
      </svg>
      {full
        ? <span className="brand__name">{header.brand}</span>
        : <><span className="brand__name brand__short">{header.brandShort}</span><span className="brand__name brand__long">{header.brand}</span></>}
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

function groupActive(g: NavGroup, pathname: string) {
  const hrefs = [...(g.href ? [g.href] : (g.links ?? []).map(l => l.href)), ...(g.match ?? [])]
  return hrefs.some(h => { const n = norm(h); return n !== '/' && pathname.startsWith(n) })
}

/** Desktop dropdown: opens on click or hover, closes on Escape, outside focus or navigation. */
function Dropdown({ group, active, open, onOpen, onClose }: { group: NavGroup; active: boolean; open: boolean; onOpen: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  // Hover opens the menu before a click lands; the first click pins it
  // open instead of dismissing it, the second click closes it.
  const hoverOpened = useRef(false)
  const id = `menu-${group.id}`
  return (
    <div
      ref={ref}
      className="nav__item"
      onMouseEnter={() => { hoverOpened.current = true; onOpen() }}
      onMouseLeave={() => { hoverOpened.current = false; onClose() }}
      onBlur={e => { if (!ref.current?.contains(e.relatedTarget as Node)) onClose() }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={id}
        aria-current={active ? 'true' : undefined}
        onClick={() => { if (open && hoverOpened.current) { hoverOpened.current = false } else if (open) { onClose() } else { onOpen() } }}
        className="nav__link"
        data-active={active || undefined}
      >
        {group.label}
        <CaretDown aria-hidden="true" />
      </button>
      {open && (
        <div id={id} className="nav__drop">
          <ul>
            {group.links!.map(l => (
              <li key={l.href}>
                <LocalizedLink href={l.href} onClick={onClose}>
                  <b>{l.label}</b>
                  {l.description && <span>{l.description}</span>}
                </LocalizedLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export function SiteHeader() {
  const { header, nav } = useMessages()
  const groups = primaryNav(nav)
  const pathname = norm(stripLocale(usePathname() || '/'))
  const onHome = pathname === '/'
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<string | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpenMenu(null); setMobileOpen(o => { if (o) menuButtonRef.current?.focus(); return false }) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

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
        <LocalizedLink href="/" aria-label={header.homeLabel} className="brand"><Logo /></LocalizedLink>
        <nav aria-label={header.navPrimary} className="nav__links">
          {groups.map(g => g.links ? (
            <Dropdown
              key={g.id}
              group={g}
              active={groupActive(g, pathname)}
              open={openMenu === g.id}
              onOpen={() => setOpenMenu(g.id)}
              onClose={() => setOpenMenu(m => (m === g.id ? null : m))}
            />
          ) : (
            <div key={g.id} className="nav__item">
              <LocalizedLink
                href={g.href!}
                aria-current={groupActive(g, pathname) ? 'page' : undefined}
                className="nav__link"
                data-active={groupActive(g, pathname) || undefined}
              >
                {g.label}
              </LocalizedLink>
            </div>
          ))}
        </nav>
        <div className="nav__tools">
          {/* The home page has its own search field, so its header carries the journal directory instead. */}
          {onHome
            ? <LocalizedLink href="/journals/" className="chrome-btn chrome-btn--main from-tablet">{header.searchJournals}</LocalizedLink>
            : (
              <>
                <div className="only-wide"><HeaderSearch /></div>
                <LocalizedLink href="/publications/" aria-label={header.searchLabel} title={header.searchLabel} className="chrome-btn not-wide">
                  <MagnifyingGlass aria-hidden="true" />
                </LocalizedLink>
              </>
            )}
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
                {g.links ? (
                  <>
                    <button type="button" aria-expanded={expanded === g.id} onClick={() => setExpanded(x => (x === g.id ? null : g.id))} className="sheet__row">
                      {g.label}
                      <CaretDown aria-hidden="true" />
                    </button>
                    {expanded === g.id && (
                      <ul>
                        {g.links.map(l => <li key={l.href}><LocalizedLink href={l.href} onClick={closeSheet}>{l.label}</LocalizedLink></li>)}
                      </ul>
                    )}
                  </>
                ) : (
                  <LocalizedLink href={g.href!} onClick={closeSheet} className="sheet__row">{g.label}</LocalizedLink>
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
