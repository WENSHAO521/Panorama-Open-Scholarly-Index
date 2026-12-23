# POSI Design System: stone and blueprint

A warm stone ground, near-black ink, one blueprint blue, and pictures drawn in HTML and SVG. December 2026
redesign, made with the taste-skill (`design-taste-frontend`). It replaces the November 2026 catalogue card on
every page; none of the earlier components or class names remain.

## Files
| File | Holds |
|---|---|
| `src/styles/posi-tokens.css` | every colour (`--posi-*`), light and dark; components never hold raw hex |
| `src/styles/fonts.css` | Gabarito (headings), Figtree (text), DM Mono (identifiers) |
| `src/app/globals.css` | base elements, buttons, inputs, print |
| `src/styles/chrome.css` | header, menus, footer, skip link |
| `src/styles/pages.css` | every inner page |
| `src/styles/home.css` | the home page |
| `src/styles/assistant.css` | the AI search assistant: its button and panel, on every page |

## Header, menus and footer
- One header and one footer for every page, the home page included, on one ground (`--posi-surface`), a step lighter
  than the page between them. No page adds, hides or restyles a part of them.
- Both use the official logo files (`public/logos/posi-logo.svg`, `posi-logo-white.svg` in the dark scheme). Below
  1440px the header shows the mark with "POSI".
- First level: five menus, all pills. Second level: one panel across the page, with the menu's name and a line about it,
  then two titled columns of links. Under 1024px the same groups open in a sheet.
- The footer lists the main destinations in four groups of five. The structure of all three is in `src/lib/site-nav.ts`.

## Page opening
`PageHeader` opens every inner page with a full-width band. `tone` picks its colour, `art` its drawing
(`PageArt.tsx`), and a search field may straddle its lower edge (`float`, `.float-search`). The drawing ends on the
content's right edge and stands on the band's foot, or on the search field; phones show it smaller.

| Tone | Pages |
|---|---|
| sand | journals, subjects, open access, comparison, datasets, publication page, 404 |
| blue | publications, Core Collection, journal records and profiles |
| olive | publishers, institutions |
| gold | rankings |
| green | certificates, citation generator, certification, logos, workspace |
| red | status, errors |
| none | documentation and news (`.opening`) |

## Patterns
- `entries`: ruled lists of journals, publishers and news. `ledger`: unframed tables, scrolling in `.ledger-scroll`
  on phones. A table of records takes `ledger--stack` as well: on a phone each row becomes an entry, its cells
  labelled by `data-l` (`data-full` for a full line; `ledger--three` or `ledger--rank` for three columns). From
  640px to 1279px it gives up its set width and wraps, so utilities that stop wrapping need an `xl:` prefix.
- `Binding`: a journal drawn as a bound volume; the colour follows its subject domain.
- `figures`: large numbers. `domains`: subject bars. `stages` / `steps`: a process. `verdict`: a verification result.
  `tiers`: grade scales. `citation`: a formatted reference. `docs-shell`: documentation with its sidebar.
- Home sections take the height of their content, 96px apart (80px below 1024px); pictures have set heights and are never
  stretched to the screen. The source diagram's lines move only while it is pointed at.
- One control, one focus ring: a field that sits in a bar (`.float-search`, `.hm-search`, `.toggles`) leaves the ring to
  the bar; a select inside it rings itself.
- The page's scrollbar shows only while scrolling or when the pointer is near it (`ScrollbarReveal`).
- Selects draw their own chevron (`--chevron`). Sidebar links are ruled rows, not a stack of pills.
- Buttons are pills: one filled action a screen, the rest tonal or outlined.
- On a phone the home page treemap shows the subject domains; a category's block would be too small to touch.

## Meaning
- A status always carries its word or an icon, never colour alone (`--posi-success*`, `--posi-warning*`,
  `--posi-caution*`, `--posi-danger*`, `--posi-info*`).
- PQF, AJR, PNCI, C-Q and POSI Zone appear with their full acronym. No placeholder figures on public pages.
- Charts: `--posi-cat-1…6` and `--posi-cat-neutral` for subject domains, with the name beside the colour; one hue
  (`--posi-brand` mixed into the surface) for maps and bars.
- The Panorama red (`#e30613`) belongs to the logo. Certificates and the seal are records: they keep their own
  layout and IBM Plex Sans and are not themed.
- The home page's publisher and partners section always carries the conflict-of-interest note and its link.

## Schemes
Light by default; dark when chosen with the header switch (`ThemeToggle`, `THEME_SCRIPT`). Print uses a light set.
Text and background pairs are at least 4.5:1 and control borders at least 3:1.
