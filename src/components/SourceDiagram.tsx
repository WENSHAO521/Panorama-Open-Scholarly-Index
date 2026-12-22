import type { ReactNode } from 'react'
import { Archive, BookOpen, Database, LinkSimple, ListChecks, Stack } from '@phosphor-icons/react/dist/ssr'
import type { Messages } from '@/i18n'

/** The lines between two columns of the drawing, each twice: at rest, and as the pulse that runs along it on hover. */
function Flow({ paths, className }: { paths: string[]; className: string }) {
  return (
    <svg className={`flow ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none">
      {paths.map(d => <g key={d}><path d={d} /><path className="flow__pulse" d={d} pathLength={100} /></g>)}
    </svg>
  )
}

const STOPS = [12.5, 37.5, 62.5, 87.5]

function Node({ icon, label, note }: { icon: ReactNode; label: string; note: string }) {
  return <span className="node"><i>{icon}</i><span><b>{label}</b><small>{note}</small></span></span>
}

/** The four registries flowing into one list: side by side on a wide screen, from top to bottom on a phone. */
export function SourceDiagram({ m }: { m: Messages['home']['publications'] }) {
  return (
    <div className="sources" role="img" aria-label={m.diagram}>
      <div className="sources__in" aria-hidden="true">
        <div className="sources__from">
          <Node icon={<BookOpen />} label="OpenAlex" note={m.sources.openalex} />
          <Node icon={<LinkSimple />} label="Crossref" note={m.sources.crossref} />
          <Node icon={<Database />} label="DataCite" note={m.sources.datacite} />
          <Node icon={<Archive />} label="Zenodo" note={m.sources.zenodo} />
        </div>
        <Flow className="flow--across" paths={STOPS.map(y => `M0 ${y}C55 ${y} 45 50 100 50`)} />
        <Flow className="flow--down" paths={['M25 0C25 60 50 40 50 100', 'M75 0C75 60 50 40 50 100']} />
        <span className="sources__hub"><Stack />{m.merge}</span>
        <Flow className="flow--across flow--out" paths={['M0 50H100']} />
        <Flow className="flow--down flow--out" paths={['M50 0V100']} />
        <Node icon={<ListChecks />} label={m.list} note={m.listMeta} />
      </div>
    </div>
  )
}
