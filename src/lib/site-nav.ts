// Primary, utility and footer navigation. The structure (which links exist, and where they go) is here; the
// words are in src/i18n/messages, looked up by id, so the same structure serves every language.
import type { Messages } from '../i18n/index.ts'

export interface NavLink { label: string; href: string; description?: string }
/** One first-level menu: its second level is two titled columns. `match` lists extra path prefixes that belong to the
    menu without being in it, so the header marks it on those pages. */
export interface NavGroup { id: string; label: string; intro: string; columns: { id: string; title: string; links: NavLink[] }[]; match: string[] }

interface LinkDef { id: string; href: string }
interface GroupDef { id: string; match: string[]; columns: { id: string; links: LinkDef[] }[] }

export const PRIMARY_STRUCTURE: GroupDef[] = [
  { id: 'journals', match: ['/journal/', '/record/', '/publisher/'], columns: [
      { id: 'browse', links: [
          { id: 'browseJournals', href: '/journals/' },
          { id: 'subjectCategories', href: '/subjects/' },
          { id: 'coreCollection', href: '/core-collection/' },
          { id: 'openAccessDirectory', href: '/journals/open-access/' },
        ]
      },
      { id: 'organizations', links: [
          { id: 'publishers', href: '/publishers/' },
          { id: 'institutions', href: '/institutions/' },
        ]
      },
    ]
  },
  { id: 'publications', match: ['/work/'], columns: [
      { id: 'search', links: [
          { id: 'searchPublications', href: '/publications/' },
          { id: 'researchWorkspace', href: '/workspace/' },
        ]
      },
      { id: 'citations', links: [
          { id: 'citationGenerator', href: '/cite/' },
          { id: 'pSGCitationFormat', href: '/psg-format/' },
        ]
      },
    ]
  },
  { id: 'rankings', match: ['/pqf/', '/pci/', '/ratings/'], columns: [
      { id: 'results', links: [
          { id: 'citationRankings', href: '/rankings/' },
          { id: 'allCategories', href: '/rankings/all/' },
        ]
      },
      { id: 'method', links: [
          { id: 'methodology', href: '/methodology/' },
          { id: 'grades', href: '/grades/' },
        ]
      },
    ]
  },
  { id: 'certification', match: [], columns: [
      { id: 'authors', links: [
          { id: 'certificateOfIndexing', href: '/certificate/' },
          { id: 'verifyACertificate', href: '/certificate/verify/' },
        ]
      },
      { id: 'journals', links: [
          { id: 'journalCertification', href: '/certification/' },
          { id: 'zoneCertificate', href: '/certificate/zone/' },
          { id: 'logosAndJournalMarks', href: '/logos/' },
        ]
      },
    ]
  },
  { id: 'about', match: ['/coi/', '/privacy/', '/terms/', '/responsible-use/'], columns: [
      { id: 'posi', links: [
          { id: 'aboutPOSI', href: '/about/' },
          { id: 'news', href: '/announcements/' },
          { id: 'contact', href: '/contact/' },
        ]
      },
      { id: 'resources', links: [
          { id: 'documentation', href: '/docs/' },
          { id: 'dataDownloads', href: '/datasets/' },
          { id: 'dataTransparency', href: '/transparency/' },
          { id: 'editorialPolicy', href: '/editorial-policy/' },
          { id: 'status', href: '/status/' },
        ]
      },
    ]
  },
]

/** Utility strip above the main header. */
export const UTILITY_STRUCTURE: LinkDef[] = [
  { id: 'editorialPolicy', href: '/editorial-policy/' },
  { id: 'methodology', href: '/methodology/' },
  { id: 'documentation', href: '/docs/' },
  { id: 'contact', href: '/contact/' },
]

// The footer lists the main destinations only; every other page is in the header's menus.
export const FOOTER_STRUCTURE: { id: string; links: LinkDef[] }[] = [
  {
    id: 'search',
    links: [
      { id: 'publications', href: '/publications/' },
      { id: 'journals', href: '/journals/' },
      { id: 'publishers', href: '/publishers/' },
      { id: 'subjectCategories', href: '/subjects/' },
      { id: 'citationRankings', href: '/rankings/' },
    ],
  },
  {
    id: 'services',
    links: [
      { id: 'certificateOfIndexing', href: '/certificate/' },
      { id: 'verifyACertificate', href: '/certificate/verify/' },
      { id: 'journalCertification', href: '/certification/' },
      { id: 'citationGenerator', href: '/cite/' },
      { id: 'dataDownloads', href: '/datasets/' },
    ],
  },
  {
    id: 'about',
    links: [
      { id: 'aboutPOSI', href: '/about/' },
      { id: 'methodology', href: '/methodology/' },
      { id: 'news', href: '/announcements/' },
      { id: 'status', href: '/status/' },
      { id: 'contact', href: '/contact/' },
    ],
  },
  {
    id: 'policies',
    links: [
      { id: 'editorialPolicy', href: '/editorial-policy/' },
      { id: 'responsibleUse', href: '/responsible-use/' },
      { id: 'conflictOfInterest', href: '/coi/' },
      { id: 'termsOfUse', href: '/terms/' },
      { id: 'privacyPolicy', href: '/privacy/' },
    ],
  },
]

type PrimaryText = Record<string, { label: string; intro: string; columns: Record<string, { title: string; links: Record<string, { label: string; description: string }> }> }>

export function primaryNav(nav: Messages['nav']): NavGroup[] {
  const text: PrimaryText = nav.primary
  return PRIMARY_STRUCTURE.map(g => ({
    id: g.id,
    label: text[g.id].label,
    intro: text[g.id].intro,
    match: g.match,
    columns: g.columns.map(c => {
      const words = text[g.id].columns[c.id]
      return { id: c.id, title: words.title, links: c.links.map(l => ({ href: l.href, ...words.links[l.id] })) }
    }),
  }))
}

export function utilityNav(nav: Messages['nav']): NavLink[] {
  const text: Record<string, string> = nav.utility
  return UTILITY_STRUCTURE.map(l => ({ href: l.href, label: text[l.id] }))
}

export function footerNav(nav: Messages['nav']): { title: string; links: NavLink[] }[] {
  const text: Record<string, { title: string; links: Record<string, string> }> = nav.footer
  return FOOTER_STRUCTURE.map(c => ({ title: text[c.id].title, links: c.links.map(l => ({ href: l.href, label: text[c.id].links[l.id] })) }))
}
