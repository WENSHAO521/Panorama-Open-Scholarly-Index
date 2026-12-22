// A journal drawn as a bound volume: its title on cloth in one of the five shelf colours of the home page's
// bookshelf, with a pattern of its own. The colour and the pattern follow from the ISSN or POSI ID, so a journal
// looks the same wherever it is listed. A drawing, not the journal's published cover: hidden from screen readers.

const CLOTHS = ['var(--shelf-1)', 'var(--shelf-3)', 'var(--shelf-4)', 'var(--shelf-2)', 'var(--shelf-5)']

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619) >>> 0
  return h
}

function Pattern({ n }: { n: number }) {
  const kind = n % 5, step = 12 + (n >> 4) % 10
  const line = { fill: 'none', stroke: 'var(--shelf-foil)', strokeWidth: 1.5 }
  const steps = Array.from({ length: 12 }, (_, i) => i)
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {steps.map(i => {
        if (kind === 0) return <circle key={i} cx="80" cy="96" r={10 + i * step} {...line} />
        if (kind === 1) return <path key={i} d={`M0 ${90 - i * step * 0.8}H160`} {...line} />
        if (kind === 2) return <path key={i} d={`M${i * step * 1.3} 90V${20 + ((n >> i) % 6) * 10}`} {...line} strokeWidth="5" />
        if (kind === 3) return <path key={i} d={`M${-90 + i * step * 1.6} 90l90-90`} {...line} />
        return <rect key={i} x={80 - i * step * 0.8} y={96 - i * step * 0.8} width={i * step * 1.6} height={i * step * 1.6} {...line} />
      })}
    </svg>
  )
}

export function Binding({ id, title, issn, size = 'lg' }: { id: string; title: string; issn?: string | null; size?: 'sm' | 'lg' }) {
  const n = hash(id)
  return (
    <span className={`binding binding--${size}`} style={{ ['--cloth' as string]: CLOTHS[n % CLOTHS.length] }} aria-hidden="true">
      <Pattern n={n >>> 3} />
      {size === 'lg' && <><b>{title}</b>{issn && <i>ISSN {issn}</i>}</>}
    </span>
  )
}
