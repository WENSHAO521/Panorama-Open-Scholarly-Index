# POSI Static Data API

POSI has no query server and no API keys. The developer interface is the
versioned static data layer at `https://data.posi.panorama-sg.com`,
described machine-readably by the OpenAPI 3.1 document served from the
website at `/openapi.json` (source: `public/openapi.json`).

## Contract

1. **Start at the pointer.** `GET /current.json` names the current dated
   snapshot (`manifest`) and the latest formal release
   (`latest_release_manifest`). A snapshot updated since a release is
   **not** itself a release: `is_official_release` says which you have.
2. **Read the manifest.** `/snapshots/<date>/manifest.json` (the identifier is a date, optionally with a revision suffix such as `2026-10-11-3`) (or
   `/releases/<POSI-R-YYYY.N>/manifest.json`) records provenance
   (`data_commit`, `engine_commit`, `data_cutoff`) and the exact
   methodology versions that produced the data (`ajr_e_version`,
   `pcs_version`, `pnci_version`, `zones_version`, …), plus coverage
   counts. Cite a formal release identifier for reproducible work.
3. **Verify before use.** `/snapshots/<date>/SHA256SUMS` lists the
   SHA-256 of every file in the snapshot; release manifests carry the
   same hashes under `files`.
4. **Download whole collections.** Files live under
   `/snapshots/<date>/collections/` (e.g. `core-collection.json`,
   `publisher-catalog.json`, `citation-rankings.json`, `pcs.json`,
   `pci.json`; large ones are `.json.gz`; most collections are top-level JSON arrays). There is **no server-side
   filtering, search or pagination** — filter client-side.
5. **Site data.** `/site/v1/…` is the sharded JSON the website itself
   loads. The format is versioned: an incompatible change ships as
   `v2` alongside `v1`. Prefer snapshot collections for research use.

   - `/site/v1/journal/<code>.json`: one journal with a record page. `metrics`
     lists each annual indicator with its value, metric year, item window,
     sample size, coverage, reliability, method version and data date
     (`MetricStatement` in the OpenAPI document).
   - `/site/v1/j/<shard>.json`: profiles of every indexed journal; the
     OpenAPI document states how to find the shard of an ISSN.
6. **Methods.** `collections/governance.json` of a snapshot, field
   `method_registry`, states every method in machine-readable form, with its
   status. Only a method `in_force` produces published values.
7. **Benchmark population (experimental).** `/benchmarks/index.json` lists
   the snapshots of the population a citation ranking would compare. While
   `current` is `null`, none is in force: these are trial totals, not used
   by any published rank, quartile or zone. No list of journals is published.

## Errors, caching, licence

- Unknown snapshot dates, releases or files return **404**. There are
  no other error shapes; there is no authentication and no rate-limit
  contract beyond ordinary static hosting.
- `current.json` is served with `Cache-Control: max-age=600` and
  `Access-Control-Allow-Origin: *`; dated snapshot and release files
  are immutable once published.
- POSI data is **CC BY 4.0** (cite: *Panorama Open Scholarly Index
  (POSI), Panorama Scholarly Group Ltd., accessed [date]*).
  Third-party metadata keeps its original licence (OpenAlex CC0,
  Crossref unrestricted).
- Missing values are absent or `null`, **never zero-filled**. Journal
  indexing, core indexing, evaluation rating, formal ranking and
  temporary ranking are distinct fields; do not merge them.

## Minimal Python client

```python
import hashlib, json, urllib.request

BASE = "https://data.posi.panorama-sg.com"

def get(path):
    with urllib.request.urlopen(BASE + path) as r:
        return r.read()

current = json.loads(get("/current.json"))
manifest = json.loads(get(current["manifest"]))
print(current["snapshot"], current["latest_release"],
      manifest["journal_count"], manifest["data_cutoff"])

# Download one collection and verify it against SHA256SUMS.
name = "collections/core-collection.json"
sums = dict(line.split()[::-1] for line in
            get(current["manifest"].replace("manifest.json", "SHA256SUMS"))
            .decode().splitlines())
blob = get(current["manifest"].replace("manifest.json", name))
assert hashlib.sha256(blob).hexdigest() == sums[name]
core = json.loads(blob)
```

The same flow works in R (`jsonlite::fromJSON`, `digest::sha256`) or
any HTTP client; no SDK is required, and none is promised beyond this
documented contract.
