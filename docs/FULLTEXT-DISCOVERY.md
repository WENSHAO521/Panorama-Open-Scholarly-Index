# POSI Full-text Discovery 1.0

The website discovers provider-reported open-access locations; it does not download, proxy, archive or redistribute full text. Discovery is separate from journal evaluation and citation ranking.

## Providers and request scope

- OpenAlex: best OA location and primary location on search results; all locations on individual work pages.
- Crossref, DataCite and Zenodo: existing registry fallback metadata; only explicitly reported OA links are shown. Zenodo's explicit open file status is preserved for PDF links.
- Unpaywall: DOI lookup, best and other OA locations. It shares upstream data with OpenAlex and is not independent corroboration.
- Europe PMC: exact DOI match, or exact PMID/PMCID when DOI is absent, and explicit open-access indication; only OA HTML/PDF links and matching PMC records. PubMed identifiers require MED source. See https://europepmc.org/RestfulWebService.
- HAL: exact DOI, openAccess_bool, deposited file and validated HAL identifier; link to the repository landing page. API documentation: https://api.hal.science/docs/search.
- OpenAIRE Graph v3: exact product DOI and instance-level COAR open access code (c_abf2). HTTPS instance links only. See https://graph.openaire.eu/docs/apis/graph-api/research-products/ and https://graph.openaire.eu/docs/data-model/entities/research-product/.

- DOAJ: exact article DOI and declared fulltext links from the article index. No licence inferred from journal membership. The observed legacy Europe PMC article path is resolved to the canonical HTTPS PMC article page only for the exact known host and identifier pattern; arbitrary HTTP links are still rejected. See https://doaj.org/api/v4/docs.

- arXiv: canonical record links from validated native arXiv DOIs, displayed separately unless also reported by an OA provider. This is identifier resolution, not live arXiv search or verified PDF availability. See https://info.arxiv.org/help/doi.html.

- PSG Journals (Crossref): scoped to the 10.63802 prefix, exact article DOI, official publisher article URL, and effective explicit Creative Commons licence for the version of record or unspecified content version (the latter is not labelled as VoR). Crossref TDM links are not exposed as download links. No permission or access inferred solely from the prefix. This is publisher-deposited metadata discovery, not a live OJS API connection.

The extra DOI lookups run in the visitor's browser on the work detail page, not for every search result. They omit credentials and referrers, send the article DOI (or only the biomedical identifier to Europe PMC when DOI is missing), time out after eight seconds (15 seconds for Europe PMC), coalesce concurrent requests and use a bounded in-memory cache. A provider-wide cooldown honours Retry-After on 429 and applicable 503 responses, including manual retries. Provider results are published progressively without waiting for the slowest provider. The UI displays destination hostnames and per-provider search status, differentiates missing identifiers from incomplete and completed searches, and distinguishes unreachable services from completed searches with no match and allows retrying only failed services without discarding previously discovered links. Duplicate URLs preserve distinct source names. Conflicting explicit licence or version reports suppress the disputed value and display a warning; recognised Creative Commons URLs, labels and manuscript version aliases are normalised; explicit version differences remain disputed. An unversioned CC family label does not override an explicit matching version. Unknown licence formats are still compared conservatively. Results are sorted by known published, accepted, submitted and unknown version, then explicit PDF and licence metadata. This is a display preference, not an assessment of article quality. Outgoing links require HTTPS, standard ports, and non-local hostnames; IP literals are rejected. This is syntactic filtering, not DNS or redirect validation. Successful HTTP responses with unexpected provider schemas and search-endpoint 404s are treated as unavailable, not as empty results. All outgoing links use HTTPS; neither access nor reuse rights are independently certified.

## Release gate

- `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`.
- Real browser checks for OA, closed, missing DOI with and without PMID/PMCID, withdrawn and registry-only records; provider CORS, timeouts and rate limits; keyboard, mobile and both UI languages.
- Confirm that no new requests are made on result lists and no citation or journal evaluation inputs change.

## Live diagnostics

Run `node scripts/check-fulltext-live.mjs` with Node 24, or inspect the separate Full-text live diagnostics GitHub Actions workflow. It queries fixed metadata providers for public DOI/PMID fixtures, records HTTP status, response time, CORS headers and parsed link counts. For Crossref and DOAJ the diagnostics additionally report selected publisher access evidence and result shape to help diagnose false negatives. It does not fetch returned full-text destinations or use credentials. Header inspection does not substitute for real browser CORS enforcement. `node scripts/check-fulltext-browser.mjs` runs the production discovery modules in installed Chrome from a temporary loopback origin, with normal CORS enforcement. It requires a positive PSG-specific result as well as the three discovery fixtures. It does not test the deployed origin, React UI, or PDF destinations. The workflow is separate from deterministic unit tests and must not be made a required check without addressing external service reliability.

## Deferred work

Direct PSG Journals OJS integration, CORE and additional repository-specific providers require separate API, authorization, identity matching and availability review. CORE API credentials must not be shipped in the static site; confirm service terms and use a server-side integration if authorised. Direct link verification is not included in this version; a future server-side validator must avoid arbitrary URL fetching, private addresses and unsafe redirects. No unofficial or unauthorized full-text provider is enabled.

### Baseline live evidence (2026-12-11 UTC)

Run 48885370215: 11 of 12 HTTP requests returned 200 with allowed CORS headers. One Europe PMC DOI query timed out at 8 seconds; its PMID query returned three links. OpenAIRE and Unpaywall returned links for both DOI fixtures. DOAJ and the dedicated PSG Crossref parser returned no match; their positive-hit behavior is not established by this run. The next revision changes the DOAJ field to bibjson.identifier.id, increases Europe PMC's timeout, and exposes partial results immediately. See the latest run for regression evidence.

### Second live run (2026-12-11 UTC)

Run 48886266903: all 12 requests returned HTTP 200 and allowed CORS headers. Europe PMC returned three links for the PLOS DOI and three for PMID; DOAJ returned one PLOS record but no accepted link. The actual PSG Crossref deposit has an effective CC BY 4.0 licence with content-version `unspecified`, rather than `vor`. The parser now accepts this evidence for the official landing page without claiming a publication version. DOAJ identifier and link evidence is included in subsequent diagnostics. Positive-hit verification of these changes remains required.

### Third live run and browser baseline (2026-12-11 UTC)

Run 48886769986 passed both jobs. PSG-specific discovery returned one link in Node and Chrome, confirming the actual Crossref licence fix. All three fixtures returned links in Chrome under normal CORS enforcement. Two Europe PMC DOI queries timed out in Node and one in Chrome; the PMID fixture succeeded in both. DOAJ's exact PLOS record reported an HTTP Europe PMC link, which the HTTPS-only filter excluded. The next revision narrowly upgrades this legacy link form and requires a positive DOAJ hit in both diagnostics. This is a syntactic normalization, not a verified PDF download.

### Fourth live run and preview build (2026-12-11 UTC)

Commit f7967d5: Checks 48887151509 and both live jobs 48887151526 passed. DOAJ returned one link for PLOS in Node and Chrome; PSG-specific Crossref returned one link in both. All 12 Node metadata requests succeeded with allowed CORS headers; HAL did not return a matching article for the original fixtures and was unavailable in Chrome. Cloudflare preview deployment succeeded at https://735f1023.panorama-open-scholarly-index.pages.dev (commit f7967d5). This is build and preview deployment evidence, not complete UI acceptance.

### Additional advisory diagnostics

The next revision samples the public HAL deposited-file index for an explicit open-access record with a DOI, then searches that DOI and exercises the production HAL parser. This diagnostic does not download repository files. A separate fixed list of public publisher destinations is probed with HEAD for a landing page or a five-byte Range request for PDFs. Only the PDF signature is inspected, no document is saved, and redirects are not followed. These checks are advisory: a failure or redirect is not proof that a document is inaccessible, and a PDF signature is not proof of complete file integrity. No arbitrary provider-returned URL is requested by the diagnostics. The newly added checks still require a completed live run.

### Fifth live run (2026-12-11 UTC)

Commit 9329f67 passed Checks 48888761199 and both live jobs 48888761034. HAL returned one positive record for DOI 10.70675/4dec4749zd94bz4282z9200z992f4b6f5b1b in Node; Chrome HAL calls remained unavailable. The fixed PLOS PDF returned HTTP 200, application/pdf and %PDF- bytes. The legacy Europe PMC render destination returned 403 in the runner; the PSG article page returned 308 (not followed). These results do not establish access for every visitor. The next revision maps the exact legacy Europe PMC identifier to the canonical PMC landing page, records redirect origin/path without following, and adds the known HAL DOI to advisory browser diagnostics with fetch status/error reporting. Fresh CI and destination checks are required.

### Sixth live run and publisher canonicalization

Commit fb322f3 passed Checks 48889651258 and both live jobs 48889651422: 14/14 Node metadata requests and 17/17 Chrome metadata requests returned HTTP 200. The fixed HAL DOI returned one link in both environments. The canonical PMC landing page returned 200, and the PLOS PDF signature was confirmed. The PSG legacy article route returned a 308 to the same origin with /index.php removed. The subsequent revision normalizes that specific publisher article path and probes the canonical destination directly. Other publishers and query-bearing URLs are unchanged. The source panel discloses automatic external identifier lookup and distinguishes link accessible names by source and hostname.

### Deployed preview smoke check

Run `node scripts/check-fulltext-preview.mjs https://<deployment-hash>.panorama-open-scholarly-index.pages.dev` using Node 24 and installed Chrome. Supply the exact commit-specific successful preview URL from Cloudflare, not a mutable branch alias. It checks the actual Next.js work page in English desktop and Chinese mobile, loaded source links, accessible labels, safe link attributes, source-status disclosure and panel horizontal overflow. This is a DOM smoke check, not a visual design or complete accessibility audit. It has not yet been run against this revision.
