// The model's text, checked before it is shown. The records themselves are drawn by the site from the search results; the
// text may only point at them. A sentence that points at a record, a DOI or an address the searches did not return is left out.

export type Piece = { text: string } | { ref: string }
export interface Paragraph { heading: boolean; item?: boolean; pieces: Piece[] }
export interface Answer { paragraphs: Paragraph[]; refs: string[]; dropped: number }

/** A DOI may itself hold brackets, commas and semicolons, so what follows one in a sentence is told apart in `known`. */
const DOI = /\b10\.\d{4,9}\/[^\s"'“”，。；：、（）【】]+/gi

/** DOIs in a text, lower case, as far as they can be told from the punctuation around them. */
export function doisIn(text: string): string[] {
  return [...text.matchAll(DOI)].map(([d]) => d.toLowerCase().replace(/[.,:;?!\]>}]+$/, ''))
}

/** Whether a DOI as written is one of `dois`, apart from closing punctuation. */
function known(d: string, dois: ReadonlySet<string>): boolean {
  for (let s = d.toLowerCase(); ; s = s.slice(0, -1)) {
    if (dois.has(s)) return true
    if (!/[^\p{L}\p{N}]$/u.test(s)) return false
  }
}
const REF = /\[(R\d+)\]/g

function allowed(sentence: string, refs: ReadonlySet<string>, dois: ReadonlySet<string>): boolean {
  for (const [, r] of sentence.matchAll(REF)) if (!refs.has(r)) return false
  for (const [d] of sentence.matchAll(DOI)) if (!known(d, dois)) return false
  return !/https?:\/\/|\bwww\./i.test(sentence.replace(/https?:\/\/(dx\.)?doi\.org\/(?=10\.)/gi, ''))
}

/** `refs`: the references given out so far ("R1"); `dois`: the DOIs of those records and those the
 *  visitor asked about, lower case. */
export function checkAnswer(reply: string, refs: ReadonlySet<string>, dois: ReadonlySet<string>): Answer {
  const text = reply
    // [R2-R4] stands for each record in between. One that makes no sense becomes R0, which no record has.
    .replace(/R(\d+)\s*[-–—~]\s*R(\d+)(?=[^[\]［］【】]*[\]］】])/g, (_, a: string, b: string) =>
      (+b > +a && +b - +a < 50 ? Array.from({ length: +b - +a + 1 }, (_, i) => `R${+a + i}`).join(', ') : 'R0'))
    .replace(/[[［【]\s*(R\d+(?:\s*[,，、;]\s*R\d+)*)\s*[\]］】]/g, (_, list: string) => list.split(/\s*[,，、;]\s*/).map(r => `[${r}]`).join(''))
    .replace(/\*\*|__|`/g, '')
    .replace(/(?<![\w*])\*(?=\S)([^*\n]+?)(?<=\S)\*(?![\w*])/g, '$1')
    .replace(/^\s*[*•]\s+/gm, '- ')
  const seen: string[] = []
  let dropped = 0
  const paragraphs: Paragraph[] = []
  for (const raw of text.split(/\n+/)) {
    const heading = /^\s*#{1,6}\s/.test(raw)
    const item = /^\s*-\s/.test(raw)
    const line = raw.replace(/^\s*(#{1,6}|-)\s+/, '')
    // A reference written after the full stop belongs to the sentence before it.
    const sentences = line.trim().replace(/([.!?。！？])((?:\s*\[R\d+\])+)/g, '$2$1').split(/(?<=[。！？])|(?<=[.!?])(?=\s)/)
    const kept = sentences.filter(s => allowed(s, refs, dois) || (dropped++, false)).join('').trim()
    if (!kept) continue
    const pieces: Piece[] = []
    let at = 0
    for (const m of kept.matchAll(REF)) {
      if (m.index > at) pieces.push({ text: kept.slice(at, m.index) })
      pieces.push({ ref: m[1] })
      if (!seen.includes(m[1])) seen.push(m[1])
      at = m.index + m[0].length
    }
    if (at < kept.length) pieces.push({ text: kept.slice(at) })
    paragraphs.push({ heading, item, pieces })
  }
  // A heading whose whole section was left out goes too.
  return { paragraphs: paragraphs.filter((p, i) => !p.heading || (paragraphs[i + 1] && !paragraphs[i + 1].heading)), refs: seen, dropped }
}

/** The answer as text, its references numbered in order of appearance as on the page. */
export function answerText(a: Answer): string {
  return a.paragraphs.map(p => (p.heading ? '## ' : p.item ? '- ' : '') + p.pieces.map(x => ('ref' in x ? `[${a.refs.indexOf(x.ref) + 1}]` : x.text)).join('')).join('\n\n')
}
