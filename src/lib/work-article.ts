import type { Article } from './types'
import { doiOf, type Work } from './openalex'

/** The citation styles are written for the citation generator's Article; map a Work onto it. */
export function workToArticle(w: Work): Article {
  const doi = doiOf(w) ?? ''
  return {
    id: doi || w.id, doi, title: w.title ?? '', subtitle: null,
    journal_id: '', journal_title: w.primary_location?.source?.display_name ?? '',
    volume: w.biblio?.volume ?? null, issue: w.biblio?.issue ?? null,
    first_page: w.biblio?.first_page ?? null, last_page: w.biblio?.last_page ?? null,
    // 0 is not a plausible year, so the styles print "n.d."
    publication_year: w.publication_year ?? 0, publication_date: w.publication_date,
    article_type: w.type === 'dataset' ? 'Dataset' : w.type === 'software' ? 'Software' : (w.type ?? 'Article'),
    language: w.language ?? '', abstract: null, keywords: [], license: null, pdf_url: null, html_url: null,
    openalex_work_id: null, crossref_status: null, cited_by_count: w.cited_by_count, reference_count: 0,
    is_retracted: !!w.is_retracted, metadata_quality_score: 0, created_at: '', updated_at: '',
    authors: w.authorships.map((a, i) => ({
      id: a.author.id || String(i), display_name: a.author.display_name,
      given_name: a.author.given ?? null, family_name: a.author.family ?? null,
      orcid: a.author.orcid, openalex_author_id: null, country: null,
    })),
  }
}
