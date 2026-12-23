// One journal record, presented the way a catalog presents an entry:
// identifiers first, then every field with its provenance basis, then the
// computed indicators, each carrying its own version and sample size.
//
// Pure and hook-free so it renders both on statically generated pages and
// inside the client-side viewer for Discovered records. Heavy metric
// lookups are done by the caller and passed in.

import Link from 'next/link'
import { Certificate, DownloadSimple, Globe } from '@phosphor-icons/react/dist/ssr'
import type { Journal } from '@/lib/types'
import { LicenseValue } from '@/components/LicenseValue'
import type { PcsEntry } from '@/lib/pcs'
import type { PciEntry } from '@/lib/pci'
import type { CitationStatsEntry } from '@/lib/citation-stats'
import { COLLECTIONS, VERIFICATION, FRESHNESS, collectionOf, verificationOf, freshnessOf } from '@/lib/records'
import { BASIS, FIELD_BY_KEY } from '@/lib/schema'
import { buildJournalEvaluation, type JournalEvaluation } from '@/lib/evaluation/journal'
import { fmtScore } from '@/lib/evaluation/display'
import { EvaluationCards } from './Evaluation'
import { JournalHeader } from './JournalHeader'
import { RankingHistory, type RankingHistoryRow } from './RankingHistory'
import { PosiGrades } from './PosiGrades'
import { IndexChecks } from './IndexChecks'
import { alternateTitleLabel } from '@/lib/titles'
import { SectionTitle, Note, fmt } from './db'
import type { Locale } from '@/i18n/config'
import { localizedHref } from '@/i18n/alternates'
import { countryNameIn } from '@/i18n/places'
import { BASIS_ZH, COLLECTIONS_ZH, FIELD_LABEL_ZH, FRESHNESS_ZH, VERIFICATION_ZH, fieldSourceZh } from '@/i18n/records-zh-Hans'

export interface RecordMetrics {
  /** POSI-EVAL-1.0 evaluation; built from the record alone when absent */
  evaluation?: JournalEvaluation | null
  pcs?: PcsEntry | null
  pci?: PciEntry | null
  citationStats?: CitationStatsEntry | null
  pscName?: string | null
  /** the journal's Citation Ranking in every edition that ranked it */
  rankingHistory?: RankingHistoryRow[]
}

// The record's words. Field labels, states and bases come from lib/records and lib/schema in English and from
// i18n/records-zh-Hans in Chinese.
const en = {
  illustrative: 'Illustrative, n < 5', limited: 'Limited sample', adequate: 'Adequate sample',
  notRecorded: 'Not recorded: ', listSep: ', ', notComputed: 'Not computed', how: 'How it is calculated',
  journals: 'Journals', website: 'Journal website', publications: 'Publications', json: 'Record JSON',
  discoveredA: 'This journal is indexed but not certified. POSI built this record from open registries and has not reviewed it, so treat each field as ',
  needsCheck: 'needs check', discoveredB: '. The journal can ', apply: 'apply for certification', end: '.',
  evaluation: 'Evaluation status', figures: 'Citations and output',
  pci: 'Citation impact (PCI)', citable: (n: string) => `${n} citable items`, pcs: 'Citation score (PCS)', supplementary: 'Supplementary',
  items: (n: string) => `${n} items`, articles: 'Articles', subject: 'Subject', notClassified: 'Not yet classified', confidence: (c: string) => ` · confidence ${c}`,
  openalexStats: (citedness: React.ReactNode, h: React.ReactNode, date: string | undefined) => <>OpenAlex source statistics (registry values, not POSI indicators): 2-year mean citedness{' '}{citedness}, h-index{' '}{h}, fetched {date}.</>,
  more: 'More for this journal', certificate: 'Certificate of indexing', history: 'Ranking history', details: 'Record details',
  identity: 'Identity', declared: 'Declared by the publisher',
  declaredIntro: 'Stated by the journal about itself. POSI records these as declared and does not present them as measured.',
  noApc: 'No APC', apcStated: (link: React.ReactNode, date: string) => <>As stated on the {link}, checked {date}</>, apcLink: 'journal’s website',
  observed: 'Registry and computed values', unknown: 'Unknown', yes: 'Yes', no: 'No',
  pqf: 'PQF sub-factors', pqfFactors: ['Journal transparency', 'Metadata quality', 'Editorial governance', 'Technical discoverability', 'Citation visibility', 'Research integrity'],
  cite: 'Cite this record', verification: 'Verification: ', freshness: 'Freshness: ', updated: (d: string) => `Updated ${d}. `, unknownDate: 'unknown',
  howStates: 'How states are assigned',
}
const ZH: typeof en = {
  illustrative: '仅供示意，n < 5', limited: '样本有限', adequate: '样本充足',
  notRecorded: '未记录：', listSep: '、', notComputed: '未计算', how: '计算方法',
  journals: '期刊', website: '期刊网站', publications: '文献', json: '记录 JSON',
  discoveredA: '该期刊已被收录，但未经认证。此记录由 POSI 依据开放注册机构的数据建立，尚未经过审阅，请将各字段视为',
  needsCheck: '待核查', discoveredB: '。该期刊可', apply: '申请认证', end: '。',
  evaluation: '评价状态', figures: '引文与发文',
  pci: '引文影响力（PCI）', citable: n => `可引文献 ${n} 篇`, pcs: '引文得分（PCS）', supplementary: '补充指标',
  items: n => `${n} 篇`, articles: '文章数', subject: '学科', notClassified: '尚未分类', confidence: c => ` · 置信度：${({ high: '高', medium: '中', low: '低', verified: '已核实' } as Record<string, string>)[c] ?? c}`,
  openalexStats: (citedness, h, date) => <>OpenAlex 来源统计（注册机构数值，并非 POSI 指标）：两年平均被引率{' '}{citedness}，h 指数{' '}{h}，获取于 {date}。</>,
  more: '该期刊的更多服务', certificate: '收录证书', history: '排名历史', details: '记录详情',
  identity: '基本信息', declared: '出版方自述',
  declaredIntro: '由期刊自行陈述。POSI 将其记为自述信息，不作为测量结果呈现。',
  noApc: '不收取 APC', apcStated: (link, date) => <>依据{link}的说明，核查于 {date}</>, apcLink: '期刊网站',
  observed: '注册机构数值与计算值', unknown: '未知', yes: '是', no: '否',
  pqf: 'PQF 分项指标', pqfFactors: ['期刊透明度', '元数据质量', '编辑治理', '技术可发现性', '引文可见度', '科研诚信'],
  cite: '引用本记录', verification: '核验状态：', freshness: '时效：', updated: d => `更新于 ${d}。`, unknownDate: '未知',
  howStates: '状态的判定方法',
}
const WORDS: Record<Locale, typeof en> = { en, 'zh-Hans': ZH }

// scholarly-corpus-builder small-sample rule: n < 5 illustrative, 5-19 limited.
function sampleLabel(n: number | null | undefined, w: typeof en = en): { label: string; tone: string } | null {
  if (n === null || n === undefined || n === 0) return null
  if (n < 5) return { label: w.illustrative, tone: 'var(--posi-caution)' }
  if (n < 20) return { label: w.limited, tone: 'var(--posi-warning)' }
  return { label: w.adequate, tone: 'var(--posi-success)' }
}

type FieldSpec = { k: string; value: React.ReactNode; mono?: boolean; /** Takes the whole row: a value with a note. */ wide?: boolean }

const isEmpty = (v: React.ReactNode) => v === null || v === undefined || v === ''

/**
 * One group of record fields. Fields with a value are listed with their
 * source and basis; empty ones are named in a single "Not recorded" line so
 * a sparse record stays short but still says what is missing.
 */
function FieldGroup({ id, title, intro, fields, locale }: { id: string; title: string; intro?: string; fields: FieldSpec[]; locale: Locale }) {
  const zh = locale === 'zh-Hans'
  const w = WORDS[locale]
  const label = (k: string) => (zh ? FIELD_LABEL_ZH[k] : undefined) ?? FIELD_BY_KEY[k]?.label ?? k
  const have = fields.filter(f => !isEmpty(f.value))
  const missing = fields.filter(f => isEmpty(f.value)).map(f => label(f.k))
  return (
    <section aria-labelledby={id} className="record-group">
      <div>
        <h3 id={id} className="h3">{title}</h3>
        {intro && <p>{intro}</p>}
      </div>
      <div className="min-w-0">
      {have.length > 0 && (
        <dl className="facts">
          {have.map(({ k, value, mono, wide }) => {
            const f = FIELD_BY_KEY[k]
            return (
              <div key={k} className="min-w-0" data-wide={wide || undefined}>
                <dt>{label(k)}</dt>
                <dd className={mono ? 'font-mono' : undefined}>{value}</dd>
                {f && (zh
                  ? <dd className="source" title={BASIS_ZH[f.basis].description}>{fieldSourceZh(f.source)} · {BASIS_ZH[f.basis].label}</dd>
                  : <dd className="source" title={BASIS[f.basis].description}>{f.source} · {BASIS[f.basis].label.toLowerCase()}</dd>)}
              </div>
            )
          })}
        </dl>
      )}
      {missing.length > 0 && <p className="mt-6 text-[15px]" style={{ color: 'var(--muted)' }}>{w.notRecorded}{missing.join(w.listSep)}</p>}
      </div>
    </section>
  )
}

function Figure({ label, value, note, sample, href, w }: {
  w: typeof en
  label: string
  value: React.ReactNode | null
  note?: React.ReactNode
  sample?: { label: string; tone: string } | null
  href?: string
}) {
  return (
    <div>
      <dt>{label}</dt>
      {value === null
        ? <dd data-none>{w.notComputed}</dd>
        : <dd>{value}</dd>}
      {note && <dd className="note">{note}</dd>}
      {sample && <dd className="note" style={{ color: sample.tone }}>{sample.label}</dd>}
      {href && <dd className="note"><Link href={href} className="tlink">{w.how}</Link></dd>}
    </div>
  )
}

export function RecordView({ journal: j, metrics = {}, jsonHref, links, locale = 'en' }: {
  /** The page's language. */
  locale?: Locale
  journal: Journal
  metrics?: RecordMetrics
  jsonHref?: string
  /** Extra per-journal links for the sidebar (profile, certificates). */
  links?: React.ReactNode
}) {
  const w = WORDS[locale]
  const zh = locale === 'zh-Hans'
  const href = (p: string) => localizedHref(locale, p)
  const country = (raw: string | null | undefined) => countryNameIn(locale, raw)
  const k = collectionOf(j)
  const v = verificationOf(j)
  const f = freshnessOf(j)
  const pqf = j.pqf ?? j.ojqf ?? null
  const autoPqf = !pqf ? j.auto_pqf ?? null : null
  const { pcs, citationStats, pscName } = metrics
  // PCI is a Core Collection indicator: no other journal reports one.
  const pci = k === 'core' ? metrics.pci : null
  const evaluation = metrics.evaluation ?? buildJournalEvaluation({ journal: j, pci: pci?.pci ?? null, pcs: pcs?.pcs ?? null })
  const oa = citationStats?.stats
  const issn = j.issn_online ?? j.issn_print

  return (
    <article>
      <JournalHeader
        locale={locale} title={j.title} id={j.issn_online ?? j.issn_print ?? j.journal_code} issn={issn}
        publisher={[j.publisher, country(j.registration_country || j.country)].filter(Boolean).join(' · ')}
        ids={[j.posi_id, j.issn_online && `eISSN ${j.issn_online}`, j.issn_print && j.issn_print !== j.issn_online && `pISSN ${j.issn_print}`].filter((x): x is string => !!x)}
        crumbs={[{ label: 'POSI', href: href('/') }, { label: w.journals, href: href('/journals/') }, { label: (zh ? COLLECTIONS_ZH : COLLECTIONS)[k].label, href: href(k === 'core' ? '/core-collection/' : `/journals/?collection=${k}`) }]}
        grades={
          <PosiGrades size="md" showEmpty tier={k === 'core' ? 'core' : 'indexed'} locale={locale}
            ajr={evaluation.ajr.rating} quartile={evaluation.ranking.quartile} quartileProvisional={evaluation.ranking.status === 'provisional'}
            zone={evaluation.ranking.zone} zoneStatus={evaluation.ranking.zoneStatus} />
        }
        actions={<>
          {j.website_url && <a href={j.website_url} target="_blank" rel="noopener noreferrer" className="btn btn-primary"><Globe className="h-4 w-4" /> {w.website}</a>}
          {issn && <Link href={href(`/publications/?issn=${issn}&sort=newest`)} className="btn">{w.publications}</Link>}
          {jsonHref && <a href={jsonHref} className="btn" download><DownloadSimple className="h-4 w-4" /> {w.json}</a>}
        </>}
      />

      {k === 'discovered' && (
        <div className="mb-12">
          <Note tone="warn">
            {w.discoveredA}<strong>{w.needsCheck}</strong>{w.discoveredB}{zh ? '' : ' '}
            <Link href={href('/certification/')} className="tlink">{w.apply}</Link>{w.end}
          </Note>
        </div>
      )}

      <div className="split">
        <div className="min-w-0 space-y-16">
          <section aria-labelledby="indicators">
            <SectionTitle id="indicators" aside={<span className="font-mono text-[13px]">{evaluation.evaluationVersion}</span>}>{w.evaluation}</SectionTitle>
            <EvaluationCards ev={evaluation} core={k === 'core' ? 'core' : 'indexed'} autoPqf={autoPqf} locale={locale} />
          </section>

          <section aria-labelledby="figures">
            <SectionTitle id="figures">{w.figures}</SectionTitle>
            <dl className="figures">
              {/* PCI is a Core Collection indicator: other journals do not show it at all. */}
              {k === 'core' && (
                <Figure w={w}
                  label={w.pci}
                  value={pci?.pci != null ? fmtScore(pci.pci) : null}
                  note={pci?.pci == null ? undefined : <>{pci.pci_window_start_year}–{pci.pci_window_end_year} · {w.citable(fmt(pci.pci_citable_items))}{pci.pci_methodology_version && <> · <span className="font-mono whitespace-nowrap">{pci.pci_methodology_version}</span></>}</>}
                  sample={pci ? sampleLabel(pci.pci_citable_items, w) : null}
                  href={href('/methodology/#pci')}
                />
              )}
              <Figure w={w}
                label={w.pcs}
                value={pcs?.pcs != null ? fmtScore(pcs.pcs) : null}
                note={pcs ? <>{w.supplementary} · {pcs.pcs_window_start_year}–{pcs.pcs_window_end_year} · {w.items(fmt(pcs.pcs_eligible_items))}{pcs.pcs_methodology_version && <> · <span className="font-mono whitespace-nowrap">{pcs.pcs_methodology_version}</span></>}</> : undefined}
                sample={pcs ? sampleLabel(pcs.pcs_eligible_items, w) : null}
                href={href('/methodology/#pcs')}
              />
              <Figure w={w}
                label={w.articles}
                value={j.article_count != null ? fmt(j.article_count) : null}
                note={FIELD_BY_KEY.article_count?.source && (zh ? fieldSourceZh(FIELD_BY_KEY.article_count.source) : FIELD_BY_KEY.article_count.source)}
              />
              <div>
                <dt>{w.subject}</dt>
                {j.psc_category
                  ? <dd data-text>{pscName ?? j.psc_category}</dd>
                  : <dd data-none>{w.notClassified}</dd>}
                {j.psc_category && <dd className="note"><span className="font-mono">{j.psc_category}</span>{j.psc_confidence && w.confidence(j.psc_confidence)}</dd>}
              </div>
            </dl>
            {oa && (
              <p className="mt-6 text-[15px]" style={{ color: 'var(--muted)' }}>
                {w.openalexStats(<span className="tnum">{fmtScore(oa.two_yr_mean_citedness, 'n/a')}</span>, <span className="tnum">{fmt(oa.h_index)}</span>, citationStats?.fetched_at?.slice(0, 10))}
              </p>
            )}
          </section>
        </div>

        <aside className="side lg:row-span-2 lg:col-start-2 lg:row-start-1">
          <div className="side__links">
            <h2>{w.more}</h2>
            {links}
            <Link href={href('/certificate/')} className="btn"><Certificate className="h-4 w-4" /> {w.certificate}</Link>
            {issn && <IndexChecks issns={[j.issn_online, j.issn_print].filter((x): x is string => !!x)} />}
          </div>
          <div className="hidden lg:block">
            <StatusNotes j={j} k={k} v={v} f={f} locale={locale} />
          </div>
        </aside>

        <div className="min-w-0 space-y-16 lg:col-start-1">
          {!!metrics.rankingHistory?.length && (
            <section aria-labelledby="ranking-history">
              <SectionTitle id="ranking-history">{w.history}</SectionTitle>
              <div className="max-w-[640px]"><RankingHistory rows={metrics.rankingHistory} locale={locale} /></div>
            </section>
          )}

          <section aria-labelledby="details">
            <SectionTitle id="details">{w.details}</SectionTitle>
            <div>
              <FieldGroup id="identity" title={w.identity} locale={locale} fields={[
                { k: 'posi_id', value: j.posi_id, mono: true },
                { k: 'issn_online', value: j.issn_online, mono: true },
                { k: 'issn_print', value: j.issn_print, mono: true },
                { k: 'openalex_source_id', value: j.openalex_source_id && (
                  <a href={`https://openalex.org/${j.openalex_source_id}`} target="_blank" rel="noopener noreferrer" className="tlink inline-flex items-center gap-1">
                    {j.openalex_source_id}
                  </a>
                ), mono: true },
                { k: 'title', value: j.title },
                ...(j.alternate_titles?.length ? [{ k: 'alternate_titles', value: j.alternate_titles.map(alternateTitleLabel).join('; ') }] : []),
                { k: 'publisher', value: j.publisher },
                { k: 'registration_country', value: country(j.registration_country) },
              ]} />
              <FieldGroup id="declared" title={w.declared} locale={locale}
                intro={w.declaredIntro}
                fields={[
                  { k: 'country', value: country(j.country) },
                  { k: 'language', value: j.language },
                  { k: 'website_url', value: j.website_url && <a href={j.website_url} className="tlink break-all" target="_blank" rel="noopener noreferrer">{j.website_url.replace(/^https?:\/\//, '')}</a> },
                  { k: 'frequency', value: j.frequency },
                  { k: 'license', value: j.license && <LicenseValue value={j.license} locale={locale} /> },
                  { k: 'peer_review_type', value: j.peer_review_type },
                  { k: 'apc', wide: true, value: j.apc && (
                    <span className="block">
                      <span className="font-medium">{j.apc.amount === 0 ? w.noApc : `${j.apc.currency} ${j.apc.amount.toLocaleString('en-US')}`}</span>
                      {j.apc.note && <span className="block text-[14px] mt-0.5" style={{ color: 'var(--ink-2)' }}>{j.apc.note}</span>}
                      <span className="block text-[13px] mt-0.5" style={{ color: 'var(--muted)' }}>
                        {w.apcStated(<a href={j.apc.source_url} className="tlink" target="_blank" rel="noopener noreferrer">{w.apcLink}</a>, j.apc.checked_at)}
                      </span>
                    </span>
                  ) },
                ]} />
              <FieldGroup id="observed" title={w.observed} locale={locale} fields={[
                { k: 'open_access', value: j.open_access == null ? w.unknown : j.open_access ? w.yes : w.no },
                { k: 'doaj_status', value: j.doaj_status ? j.doaj_status.charAt(0).toUpperCase() + j.doaj_status.slice(1).replace(/_/g, ' ') : null },
              ]} />
            </div>
          </section>

          {pqf && (
            <section aria-labelledby="pqf">
              <SectionTitle id="pqf" aside={pqf.version}>{w.pqf}</SectionTitle>
              <ul className="scores">
                    {([
                      [w.pqfFactors[0], pqf.subfactors.jtf, 25],
                      [w.pqfFactors[1], pqf.subfactors.mqf, 25],
                      [w.pqfFactors[2], pqf.subfactors.egf, 20],
                      [w.pqfFactors[3], pqf.subfactors.tdf, 15],
                      [w.pqfFactors[4], pqf.subfactors.cvf, 10],
                      [w.pqfFactors[5], pqf.subfactors.rif, 5],
                    ] as const).map(([label, val, max]) => (
                      <li key={label}>
                        <b>{val}<small>/{max}</small></b>
                        <span>{label}</span>
                        <i aria-hidden style={{ ['--v' as string]: `${Math.min(100, (val / max) * 100)}%` }} />
                      </li>
                    ))}
              </ul>
            </section>
          )}

          <div className="side lg:hidden">
            <StatusNotes j={j} k={k} v={v} f={f} locale={locale} />
          </div>
          <div>
            <h2 className="h3">{w.cite}</h2>
            <p className="mt-3 max-w-[72ch] text-[17px] leading-relaxed break-words" style={{ color: 'var(--ink-2)' }}>
              Panorama Open Scholarly Index. ({new Date().getFullYear()}). {j.title} [journal record{j.posi_id ? `, ${j.posi_id}` : ''}]. https://posi.panorama-sg.com/journal/{j.journal_code}/
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

/** Verification, freshness and collection, each with the rule behind it. */
function StatusNotes({ j, k, v, f, locale }: { j: Journal; k: ReturnType<typeof collectionOf>; v: ReturnType<typeof verificationOf>; f: ReturnType<typeof freshnessOf>; locale: Locale }) {
  const zh = locale === 'zh-Hans'
  const w = WORDS[locale]
  const ver = (zh ? VERIFICATION_ZH : VERIFICATION)[v]
  const fr = (zh ? FRESHNESS_ZH : FRESHNESS)[f]
  const col = (zh ? COLLECTIONS_ZH : COLLECTIONS)[k]
  return (
    <div className="space-y-6">
      {([
        [`${w.verification}${ver.label}`, ver.rule, VERIFICATION[v].color],
        [`${w.freshness}${fr.label}`, `${w.updated(j.updated_at?.slice(0, 10) || w.unknownDate)}${fr.rule}`, FRESHNESS[f].color],
        [col.label, col.description, 'var(--posi-brand)'],
      ] as const).map(([title, rule, color]) => (
        <div key={title}>
          <h2 className="flex items-center gap-3"><span aria-hidden className="tag-dot" style={{ background: color }} />{title}</h2>
          <p className="mt-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{rule}</p>
        </div>
      ))}
      <Link href={localizedHref(locale, '/docs/provenance/')} className="tlink">{w.howStates}</Link>
    </div>
  )
}
