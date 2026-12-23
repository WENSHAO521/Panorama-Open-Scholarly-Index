# News items

One file per item: `<slug>.json`, published at `/announcements/<slug>/`. The file name is the address, so it does not
change once published.

```json
{
  "date": "2026-12-23",
  "order": 1,
  "en": { "title": "…", "summary": "…", "body": ["First paragraph.", "Second paragraph."] },
  "zh-Hans": { "title": "…", "summary": "…", "body": ["…"] }
}
```

- `en` is required. Any other language of `src/i18n/config.ts` is optional: with it the item gets a page in that
  language; without it, that language's News list shows the English text and links to the English page.
- `order` is needed only when several items share a date: the higher number is listed first.
- After adding an item or a translation, run `npm run news-index`. It checks every file and rewrites
  `src/i18n/news-languages.json`, the short list of translated items that the browser code uses. `npm test` fails if
  a file is malformed or the list is out of date.

A change to these files alone rebuilds the website but does not republish the site data.
