// The drawing at the right of a page's opening band, one per kind of page. Plain SVG in the page's own colours;
// decorative, so hidden from screen readers. Every drawing stands on the band's lower edge (y = 280).

export type ArtKind =
  | 'shelf' | 'spread' | 'tiles' | 'press' | 'results' | 'ranks' | 'slip' | 'certificate' | 'verify' | 'path'
  | 'marks' | 'files' | 'folders' | 'hall' | 'signal' | 'gap' | 'open' | 'pair'

const PAPER = '#f6f3ea', INK = '#26251e', RULE = '#cfcabb'
const CLOTH = ['var(--shelf-1)', 'var(--shelf-3)', 'var(--shelf-4)', 'var(--shelf-5)', 'var(--shelf-2)']

/** Lines of text as bars. */
function Lines({ x, y, w, n, gap = 14, h = 5, fill = RULE }: { x: number; y: number; w: number[]; n?: number; gap?: number; h?: number; fill?: string }) {
  return <>{Array.from({ length: n ?? w.length }, (_, i) => <rect key={i} x={x} y={y + i * gap} width={w[i % w.length]} height={h} rx={h / 2} fill={fill} />)}</>
}

function Volume({ x, w, h, c }: { x: number; w: number; h: number; c: string }) {
  return (
    <g transform={`translate(${x} ${280 - h})`}>
      <rect width={w} height={h} rx="2" fill={c} />
      <rect y="16" width={w} height="2" fill="var(--shelf-foil)" /><rect y="22" width={w} height="1" fill="var(--shelf-foil)" />
      <rect x={w * 0.3} y="40" width={w * 0.4} height={h * 0.34} rx="1" fill="var(--shelf-foil)" opacity=".6" />
      <rect x={w * 0.18} y={h - 88} width={w * 0.64} height="20" rx="1" fill="var(--shelf-label)" />
    </g>
  )
}

function volumes(seed: number, until: number, gapAt?: number) {
  const out: React.ReactNode[] = []
  let x = 0, i = 0
  while (x < until) {
    const w = 26 + ((seed * (i + 3)) % 5) * 5, h = 150 + ((seed * (i + 5)) % 7) * 14
    const c = CLOTH[(Math.floor(i / 3) + seed) % CLOTH.length]
    if (i === gapAt) x += 52
    out.push(<Volume key={i} x={x} w={w} h={h} c={c} />)
    x += w + 2; i++
  }
  return out
}

function Paper({ x, y, w, h, r = 0, children }: { x: number; y: number; w: number; h: number; r?: number; children?: React.ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})${r ? ` rotate(${r})` : ''}`}>
      <rect x="4" y="8" width={w} height={h} rx="6" fill="#000" opacity=".12" />
      <rect width={w} height={h} rx="6" fill={PAPER} />
      {children}
    </g>
  )
}

function Seal({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke="#1f4dc2">
      <circle r={r} strokeWidth="3" strokeDasharray="4 3" /><circle r={r * 0.82} strokeWidth="1.5" /><circle r={r * 0.52} strokeWidth="1.5" />
      <path d={`M${-r * 0.24} 0l${r * 0.17} ${r * 0.17}L${r * 0.26} ${-r * 0.19}`} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  )
}

const ART: Record<ArtKind, React.ReactNode> = {
  shelf: volumes(3, 440),
  gap: volumes(4, 430, 6),
  open: <>
    {volumes(5, 140)}
    <g transform="translate(180 96)">
      <path d="M140 24C110 0 60 -4 0 6v178c60-10 110-6 140 18z" fill={PAPER} /><path d="M140 24c30-24 80-28 140-18v178c-60-10-110-6-140 18z" fill="#ebe6d8" />
      <path d="M140 24v178" stroke={RULE} strokeWidth="2" />
      <Lines x={24} y={40} w={[92, 84, 92, 70, 88, 92, 60]} gap={18} /><Lines x={164} y={40} w={[92, 84, 92, 70, 88, 92, 60]} gap={18} />
    </g>
  </>,
  spread: [0, 1, 2].map(i => (
    <Paper key={i} x={210 - i * 90} y={36 + i * 34} w={250} h={280}>
      <rect x="20" y="22" width="44" height="58" rx="3" fill={CLOTH[i]} /><Lines x={78} y={28} w={[140, 104, 72]} />
      <text x="20" y="122" fontSize="34" fontFamily="var(--font-display)" fill={INK}>{[90, 82, 78][i]}</text>
      <Lines x={20} y={142} w={[210]} h={6} fill="#1f4dc2" /><Lines x={20} y={162} w={[170, 200, 150]} h={6} fill="#1f4dc2" gap={20} />
    </Paper>
  )),
  tiles: ([[0, 60, 170, 220, 1], [174, 60, 140, 126, 2], [174, 190, 140, 90, 3], [318, 60, 158, 74, 5], [318, 138, 76, 142, 4], [398, 138, 78, 142, 6]] as const).map(([x, y, w, h, c]) => (
    <g key={c}><rect x={x} y={y} width={w} height={h} fill={`color-mix(in srgb, var(--posi-cat-${c}) 30%, ${PAPER})`} /><rect x={x} y={y} width={w} height="6" fill={`var(--posi-cat-${c})`} /><Lines x={x + 12} y={y + 20} w={[Math.min(80, w - 28), 34]} fill={INK} /></g>
  )),
  press: ([[0, 92, 5], [97, 170, 9], [194, 220, 12], [291, 130, 7], [388, 60, 3]] as const).map(([x, , n], k) => (
    <g key={x}>{Array.from({ length: n }, (_, i) => <rect key={i} x={x + ((i * 7) % 3) * 2} y={264 - i * 18} width="88" height="16" rx="2" fill={CLOTH[(k + Math.floor(i / 4)) % 5]} />)}{Array.from({ length: n }, (_, i) => <rect key={i} x={x + 14 + ((i * 7) % 3) * 2} y={269 - i * 18} width="30" height="6" rx="1" fill="var(--shelf-label)" />)}</g>
  )),
  results: <>
    <Paper x={40} y={60} w={400} h={260}>
      <rect x="20" y="20" width="360" height="40" rx="20" fill="#fff" stroke={RULE} /><circle cx="42" cy="38" r="7" fill="none" stroke={INK} strokeWidth="2" /><path d="M47 43l6 6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <Lines x={64} y={37} w={[120]} fill={INK} />
      {[0, 1, 2].map(i => <g key={i} transform={`translate(20 ${84 + i * 58})`}><Lines x={0} y={0} w={[[250, 210, 270][i]]} h={8} fill="#1f4dc2" /><Lines x={0} y={18} w={[180, 120]} /><text x="360" y="22" textAnchor="end" fontSize="18" fontFamily="var(--font-display)" fill={INK}>{['1,316', '532', '243'][i]}</text></g>)}
    </Paper>
  </>,
  ranks: [220, 188, 160, 138, 118, 100, 84, 70].map((h, i) => (
    <g key={i}><rect x={i * 60} y={280 - h} width="52" height={h} fill={i < 2 ? CLOTH[0] : i < 4 ? CLOTH[2] : i < 6 ? CLOTH[1] : CLOTH[4]} /><text x={i * 60 + 26} y={280 - h + 26} textAnchor="middle" fontSize="17" fontFamily="var(--font-display)" fill={PAPER}>{i + 1}</text></g>
  )),
  slip: <>
    <Paper x={70} y={44} w={330} h={86} r={-3}><Lines x={20} y={22} w={[290, 260, 180]} gap={18} /></Paper>
    <Paper x={110} y={126} w={330} h={86} r={2}><Lines x={20} y={22} w={[270, 290, 120]} gap={18} fill="#9fb1e4" /></Paper>
    <g transform="translate(90 216)"><rect width="320" height="90" rx="6" fill="#1a1914" /><Lines x={20} y={20} w={[60, 150, 120]} gap={18} fill="#8d8a7e" /></g>
  </>,
  certificate: <Paper x={110} y={30} w={260} h={290}><rect x="12" y="12" width="236" height="300" fill="none" stroke={RULE} /><Lines x={65} y={44} w={[130]} h={8} fill={INK} /><Lines x={45} y={72} w={[170, 170]} /><Lines x={85} y={104} w={[90]} /><Seal x={130} y={178} r={46} /></Paper>,
  verify: <>
    <Paper x={40} y={50} w={220} h={280}><Lines x={30} y={34} w={[120]} h={8} fill={INK} /><Lines x={30} y={60} w={[160, 140, 160]} /><g transform="translate(30 124)">{Array.from({ length: 49 }, (_, i) => ((i * 37 + (i % 5) * 11) % 3 ? <rect key={i} x={(i % 7) * 12} y={Math.floor(i / 7) * 12} width="11" height="11" fill={INK} /> : null))}</g></Paper>
    <g transform="translate(330 168)"><circle r="76" fill={PAPER} /><circle r="76" fill="none" stroke={INK} strokeWidth="8" /><path d="M54 54l58 58" stroke={INK} strokeWidth="16" strokeLinecap="round" /><path d="M-32 2l22 22L34 -22" fill="none" stroke="#1f5a3c" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></g>
  </>,
  path: [0, 1, 2, 3].map(i => <g key={i}><rect x={i * 118} y={220 - i * 54} width="110" height={60 + i * 54} fill={i === 3 ? CLOTH[0] : PAPER} opacity={0.5 + i * 0.16} /><circle cx={i * 118 + 55} cy={194 - i * 54} r="15" fill={PAPER} /><path d={i < 3 ? '' : `M${i * 118 + 48} ${194 - i * 54}l5 5 9-10`} stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" /></g>),
  marks: <><Paper x={20} y={70} w={210} h={90}><rect x="20" y="24" width="18" height="18" fill={INK} /><rect x="41" y="24" width="18" height="18" fill="#c00" /><rect x="20" y="45" width="18" height="18" fill={INK} /><rect x="41" y="45" width="18" height="9" fill={INK} /><Lines x={74} y={32} w={[112, 80]} h={8} gap={20} fill={INK} /></Paper><Paper x={90} y={180} w={210} h={120}><Lines x={24} y={28} w={[120, 84]} h={8} gap={20} fill={INK} /></Paper><circle cx="370" cy="170" r="84" fill={PAPER} /><Seal x={370} y={170} r={66} /></>,
  files: [0, 1, 2].map(i => <Paper key={i} x={40 + i * 70} y={110 - i * 34} w={260} h={300}><rect width="260" height="34" rx="6" fill={CLOTH[i]} />{[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3].map(c => <rect key={`${r}${c}`} x={16 + c * 60} y={50 + r * 24} width={c ? 40 : 48} height="8" rx="4" fill={r ? RULE : INK} />))}</Paper>),
  folders: [0, 1, 2].map(i => <g key={i} transform={`translate(${30 + i * 40} ${60 + i * 56})`}><path d="M0 14a8 8 0 0 1 8-8h96l18 20h206a8 8 0 0 1 8 8v240H0z" fill={CLOTH[[3, 1, 0][i]]} /><rect x="24" y="44" width="120" height="22" rx="2" fill="var(--shelf-label)" /><Lines x={34} y={53} w={[84]} fill={INK} h={4} /></g>),
  hall: <><path d="M40 110L240 20l200 90z" fill={PAPER} /><rect x="52" y="116" width="376" height="16" fill={PAPER} />{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={72 + i * 62} y="138" width="26" height="112" fill={PAPER} opacity={0.92} />)}<rect x="40" y="254" width="400" height="12" fill={PAPER} /><rect x="24" y="268" width="432" height="12" fill={PAPER} /></>,
  signal: Array.from({ length: 30 }, (_, i) => <rect key={i} x={i * 16} y={280 - 60 - ((i * 53) % 7) * 18} width="10" height={60 + ((i * 53) % 7) * 18} rx="5" fill={i === 21 ? CLOTH[3] : PAPER} opacity={i === 21 ? 1 : 0.85} />),
  pair: [0, 1].map(i => <g key={i} transform={`translate(${40 + i * 216} 40)`}><rect width="180" height="240" rx="4" fill={CLOTH[i]} /><Lines x={22} y={34} w={[130, 96]} h={9} gap={20} fill="var(--shelf-label)" /><path d={i ? 'M0 240L180 90v150z' : 'M0 240V150L180 60v180z'} fill="var(--shelf-foil)" opacity=".45" /></g>),
}

// Where each drawing ends on the right: the view box stops there, so every drawing is flush with the page's column.
const RIGHT_EDGE: Record<ArtKind, number> = {
  shelf: 464, gap: 430, open: 460, spread: 460, tiles: 476, press: 480, results: 440, ranks: 472, slip: 440, certificate: 370,
  verify: 450, path: 464, marks: 454, files: 440, folders: 446, hall: 456, signal: 474, pair: 436,
}

export function PageArt({ kind }: { kind: ArtKind }) {
  return <svg className="band__art" viewBox={`${RIGHT_EDGE[kind] - 480} 0 480 280`} aria-hidden="true">{ART[kind]}</svg>
}
