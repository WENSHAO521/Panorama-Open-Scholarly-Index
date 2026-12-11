# POSI Full-text Discovery 1.0

The website discovers provider-reported open-access locations; it does not download, proxy, archive or redistribute full text. Discovery is separate from journal evaluation and citation ranking.

## Providers and request scope

- OpenAlex: best OA location and primary location on search results; all locations on individual work pages.
- Crossref, DataCite and Zenodo: existing registry fallback metadata; only explicitly reported OA links are shown. Zenodo's explicit open file status is preserved for PDF links.
- Unpaywall: DOI lookup, best and other OA locations. It shares upstream data with OpenAlex and is not independent corroboration.
- Europe PMC: exact DOI match, or exact PMID/PMCID when DOI is absent, and explicit open-access indication; only OA HTML/PDF links and matching PMC records. PubMed identifiers require MED source. See https://europepmc.org/RestfulWebService.
- HAL: exact DOI, openAccess_bool, deposited file and validated HAL identifier; link to the repository landing page. API documentation: https://api.hal.science/docs/search.
- OpenAIRE Graph v3: exact product DOI and instance-level COAR open access code (c_abf2). HTTPS instance links only. See https://graph.openaire.eu/docs/apis/graph-api/research-products/ and https://graph.openaire.eu/docs/data-model/entities/research-product/.

- DOAJ: exact article DOI and declared fulltext links from the article index. No licence inferred from journal membership. See https://doaj.org/api/v4/docs.

- arXiv: canonical record links from validated native arXiv DOIs, displayed separately unless also reported by an OA provider. This is identifier resolution, not live arXiv search or verified PDF availability. See https://info.arxiv.org/help/doi.html.

- PSG Journals (Crossref): scoped to the 10.63802 prefix, exact article DOI, official publisher article URL, and effective explicit Creative Commons version-of-record licence. Crossref TDM links are not exposed as download links. No permission or access inferred solely from the prefix. This is publisher-deposited metadata discovery, not a live OJS API connection.

The extra DOI lookups run in the visitor's browser on the work detail page, not for every search result. They omit credentials and referrers, send the article DOI (or only the biomedical identifier to Europe PMC when DOI is missing), time out after eight seconds, coalesce concurrent requests and use a bounded in-memory cache. A provider-wide cooldown honours Retry-After on 429 and applicable 503 responses, including manual retries. The UI displays destination hostnames and per-provider search status, differentiates missing identifiers from incomplete and completed searches, and distinguishes unreachable services from completed searches with no match and allows retrying only failed services without discarding previously discovered links. Duplicate URLs preserve distinct source names. Conflicting explicit licence or version reports suppress the disputed value and display a warning; recognised Creative Commons URLs, labels and manuscript version aliases are normalised; explicit version differences remain disputed. An unversioned CC family label does not override an explicit matching version. Unknown licence formats are still compared conservatively. Results are sorted by known published, accepted, submitted and unknown version, then explicit PDF and licence metadata. This is a display preference, not an assessment of article quality. Outgoing links require HTTPS, standard ports, and non-local hostnames; IP literals are rejected. This is syntactic filtering, not DNS or redirect validation. Successful HTTP responses with unexpected provider schemas and search-endpoint 404s are treated as unavailable, not as empty results. All outgoing links use HTTPS; neither access nor reuse rights are independently certified.

## Release gate

- `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
- Real browser checks for OA, closed, missing DOI with and without PMID/PMCID, withdrawn and registry-only records; provider CORS, timeouts and rate limits; keyboard, mobile and both UI languages.
- Confirm that no new requests are made on result lists and no citation or journal evaluation inputs change.

## Live diagnostics

Run `node scripts/check-fulltext-live.mjs` with Node 24, or inspect the separate Full-text live diagnostics GitHub Actions workflow. It queries fixed metadata providers for public DOI/PMID fixtures, records HTTP status, response time, CORS headers and parsed link counts. It does not fetch returned full-text destinations or use credentials. Header inspection does not substitute for real browser CORS enforcement. The workflow is separate from deterministic unit tests and must not be made a required check without addressing external service reliability.

## Deferred work

Direct PSG Journals OJS integration, CORE and additional repository-specific providers require separate API, authorization, identity matching and availability review. CORE API credentials must not be shipped in the static site; confirm service terms and use a server-side integration if authorised. Direct link verification is not included in this version; a future server-side validator must avoid arbitrary URL fetching, private addresses and unsafe redirects. No unofficial or unauthorized full-text provider is enabled.
