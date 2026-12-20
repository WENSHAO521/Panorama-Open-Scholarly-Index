# PSG publisher manifest pilot

This dependent phase is based on PR #147. It deliberately avoids changing the first-phase branch while its exact-head preview acceptance runs.

A static JSON file at /fulltext/psg-publisher.json contains a **single manually curated pilot record**, from the public Health Nexus article page and PDF metadata (DOI 10.63802/hn.v2.2026.308). It is not a complete publisher export, not an authenticated OJS API, and not independent proof that every PDF can be downloaded. verifiedAt records the public metadata review date, not PDF file integrity.

The browser fetches the file from its own POSI origin only for PSG DOI prefix 10.63802. The parser requires one exact DOI, the PSG publisher domain, an explicit CC licence, valid review date and matching journal/article IDs for download links. An unlisted DOI returns no match; malformed manifest envelopes and request failures return unavailable. Published-version attribution applies only to the curated publisher record. No credential, PDF proxy, article body storage, or evaluation data change is introduced.

## Next integration gate

Replace the pilot with a publisher-controlled export of published OA records from OJS (explicit DOI, public article URL, actual galley URL, applicable licence, publication/review timestamps). Exclude unpublished, access-restricted or ambiguous records. Verify a documented OJS endpoint or an authorized export on the publisher side before automating. Do not infer galley IDs or ship OJS credentials to the browser. Maintain an auditable generation report and freshness/removal policy; validate the generated manifest before deployment. Expand the schema if publisher records have multiple formats, versions or languages. The initial record is not evidence of collection-wide coverage.

Public evidence:
- https://journals.panorama-sg.com/HealthNexus/article/view/308
- https://journals.panorama-sg.com/HealthNexus/article/download/308/196/1521

## Validated import

Use `node scripts/import-publisher-manifest.mjs export.json` to validate an authorized complete snapshot, or append `public/fulltext/psg-publisher.json` to replace the public manifest atomically after every record passes validation. CI checks the committed manifest. An empty export, duplicate DOI, invalid review date, ambiguous rights or invalid galley URL blocks import; no partial snapshot is published. The importer is not an OJS extractor. The pilot PDF uses the actual three-ID download route linked by the public galley viewer. The public OAI endpoint could not be confirmed in the current environment; no live OAI or REST connection is claimed.

## Snapshot lifecycle and review dates

Review dates are real UTC calendar dates (YYYY-MM-DD), not local dates or future timestamps. A replacement cannot overwrite an existing DOI with an earlier review date. The importer reports added, updated, unchanged and removed record counts. Omitted DOI records block replacement unless the operator explicitly passes --allow-removals after publisher review. An intentionally empty replacement requires that same flag and an existing nonempty manifest; validation-only mode accepts an empty valid manifest. This removes first-party links from the next published snapshot; it does not remove links reported independently by other metadata providers or mark an article retracted. A publisher-controlled withdrawal/retraction status feed and actual OJS extraction remain separate tasks.
