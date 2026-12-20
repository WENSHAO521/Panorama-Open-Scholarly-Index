'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { MagnifyingGlass, List, X, CaretDown } from '@phosphor-icons/react/dist/ssr'
import { extractDoi } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'
import { primaryNav, utilityNav, type NavGroup } from '@/lib/site-nav'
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
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const { header } = useMessages()
  return (
    <span className="inline-flex items-center gap-2.5" style={{ color: inverted ? 'var(--band-ink)' : 'var(--ink)' }}>
      <svg width="22" height="22" viewBox="20 20 54 54" aria-hidden="true">
        <rect x="20" y="20" width="24" height="24" fill="currentColor" />
        <rect x="50" y="20" width="24" height="24" fill="var(--brand-red)" />
        <rect x="20" y="50" width="24" height="24" fill="currentColor" />
        <rect x="50" y="50" width="24" height="8" fill="currentColor" />
      </svg>
      <span className="leading-none whitespace-nowrap">
        <span className="text-[14px] sm:text-[16px] font-medium">{header.brand}</span>
        <span className="hidden xl:inline font-mono text-[12px] ml-2 pl-2" style={{ color: inverted ? 'var(--band-muted)' : 'var(--muted)', borderLeft: `1px solid ${inverted ? 'var(--band-line)' : 'var(--line)'}` }}>
          {header.brandShort}
        </span>
      </span>
    </span>
  )
}

function HeaderSearch({ onDone }: { onDone?: () => void }) {
  const router = useRouter()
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
    router.push(localizedHref(locale, doi ? `/work/?id=${encodeURIComponent(doi)}` : `/publications/?q=${encodeURIComponent(v)}`))
    onDone?.()
  }
  return (
    <form onSubmit={submit} role="search" className="relative w-full">
      <label htmlFor={inputId} className="sr-only">{header.searchLabel}</label>
      <MagnifyingGlass className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: 'var(--soft)' }} />
      <input
        id={inputId}
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder={header.searchPlaceholder}
        className="input pl-8 !min-h-8 h-8 text-[13px]"
      />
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
      className="relative"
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
        className="nav-item inline-flex h-9 items-center gap-1 px-3 rounded-[var(--radius)] text-[14px] font-medium transition-colors hover:bg-[var(--hover)] hover:text-[var(--ink)]"
        data-active={active || undefined}
        style={{ color: active || open ? 'var(--ink)' : 'var(--muted)' }}
      >
        {group.label}
        <CaretDown className="h-3 w-3 transition-transform" style={{ transform: open ? 'rotate(180deg)' : undefined }} />
      </button>
      {open && (
        <div id={id} className="absolute left-0 top-full z-50 pt-2">
          <ul className="w-[300px] p-2" style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--posi-shadow-pop)' }}>
            {group.links!.map(l => (
              <li key={l.href}>
                <LocalizedLink href={l.href} onClick={onClose} className="block px-3 py-2 rounded-[var(--radius)] transition-colors hover:bg-[var(--hover)]">
                  <span className="block text-[14px] font-medium" style={{ color: 'var(--ink)' }}>{l.label}</span>
                  {l.description && <span className="block text-[12px] mt-0.5 leading-snug" style={{ color: 'var(--muted)' }}>{l.description}</span>}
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
  const utility = utilityNav(nav)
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

  return (
    <>
    <header
      className="sticky top-0 z-40"
      style={{ background: 'var(--paper)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="wrap flex items-center gap-2 sm:gap-4 h-16">
        <LocalizedLink href="/" aria-label={header.homeLabel} className="shrink-0"><Logo /></LocalizedLink>
        <nav aria-label={header.navPrimary} className="hidden lg:flex shrink-0 items-center gap-0.5 ml-2">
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
            <LocalizedLink
              key={g.id}
              href={g.href!}
              aria-current={groupActive(g, pathname) ? 'page' : undefined}
              className="nav-item inline-flex h-9 items-center px-3 rounded-[var(--radius)] text-[14px] font-medium transition-colors hover:bg-[var(--hover)] hover:text-[var(--ink)]"
              data-active={groupActive(g, pathname) || undefined}
              style={{ color: groupActive(g, pathname) ? 'var(--ink)' : 'var(--muted)' }}
            >
              {g.label}
            </LocalizedLink>
          ))}
        </nav>
        <div className="hidden md:flex ml-auto min-w-0 items-center gap-3">
          {/* Between lg and xl the primary nav leaves no room for the box, so the search page stands in for it. */}
          {!onHome && <div className="w-[220px] xl:w-[280px] min-w-[150px] shrink lg:hidden xl:block"><HeaderSearch /></div>}
          {!onHome && (
            <LocalizedLink href="/publications/" aria-label={header.searchLabel} className="hidden lg:inline-flex xl:hidden h-9 w-9 items-center justify-center rounded-[var(--radius)] transition-colors hover:bg-[var(--hover)]" style={{ color: 'var(--ink-2)' }}>
              <MagnifyingGlass className="h-4 w-4" aria-hidden="true" />
            </LocalizedLink>
          )}
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
        <div className="md:hidden ml-auto"><LanguageSwitcher /></div>
        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden md:ml-0 btn btn-sm !px-2 shrink-0"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? header.menuClose : header.menuOpen}
          onClick={() => setMobileOpen(o => !o)}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <List className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden max-h-[calc(100dvh-64px)] overflow-y-auto" style={{ borderTop: '1px solid var(--line)', background: 'var(--surface)' }}>
          <div className="wrap py-3 space-y-3">
            <div className="md:hidden"><HeaderSearch onDone={() => setMobileOpen(false)} /></div>
            <div className="md:hidden flex items-center justify-between text-[13px]" style={{ color: 'var(--muted)' }}>{header.colourScheme} <ThemeToggle /></div>
            <nav aria-label={header.navUtility} className="flex flex-wrap gap-x-4 gap-y-1 text-[13px]">
              {utility.map(l => <LocalizedLink key={l.href} href={l.href} onClick={() => setMobileOpen(false)} className="link">{l.label}</LocalizedLink>)}
            </nav>
            <nav aria-label={header.navMobile}>
              <ul>
                {groups.map(g => (
                  <li key={g.id} style={{ borderBottom: '1px solid var(--line-soft)' }}>
                    {g.links ? (
                      <>
                        <button
                          type="button"
                          aria-expanded={expanded === g.id}
                          onClick={() => setExpanded(x => (x === g.id ? null : g.id))}
                          className="w-full flex items-center justify-between py-3 text-[15px]"
                          style={{ color: 'var(--ink)' }}
                        >
                          {g.label}
                          <CaretDown className="h-4 w-4" style={{ transform: expanded === g.id ? 'rotate(180deg)' : undefined }} />
                        </button>
                        {expanded === g.id && (
                          <ul className="pb-2">
                            {g.links.map(l => (
                              <li key={l.href}>
                                <LocalizedLink href={l.href} onClick={() => setMobileOpen(false)} className="block py-2 pl-3 text-[14px]" style={{ color: 'var(--ink-2)' }}>{l.label}</LocalizedLink>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <LocalizedLink href={g.href!} onClick={() => setMobileOpen(false)} className="block py-3 text-[15px]" style={{ color: 'var(--ink)' }}>{g.label}</LocalizedLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
    </>
  )
}
