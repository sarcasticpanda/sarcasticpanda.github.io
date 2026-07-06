import type { ReactNode } from 'react';

/**
 * Self-contained inline-SVG figures for the blog. No chart library — everything
 * is hand-drawn SVG so it survives `output: 'export'` and ships zero JS.
 * Palette tracks the site tokens (muted orange, lime, cool near-black inks).
 */

const C = {
  orange: '#F0642B',
  lime: '#BFF21F',
  amber: '#E9A23B',
  red: '#E5544B',
  green: '#5BB98B',
  bone: '#E9E6E1',
  mute: '#8A8A8D',
  muteDim: '#6A6B6E',
  grid: 'rgba(182,180,189,0.14)',
  hair: 'rgba(182,180,189,0.30)',
  panel: '#151719',
  ink: '#050607',
};
const FONT = 'Inter, system-ui, sans-serif';

function Figure({
  caption,
  label,
  children,
}: {
  caption: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-hairline bg-ink-900/60">
      <div className="overflow-x-auto px-4 pt-4" role="img" aria-label={label}>
        {children}
      </div>
      <figcaption className="border-t border-hairline px-5 py-3 text-xs leading-relaxed text-mute">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------ *
 * XGBoost vs LightGBM — level-wise vs leaf-wise tree growth
 * ------------------------------------------------------------------ */
export function TreeGrowthFigure() {
  const L = {
    nodes: [
      [170, 48], [110, 106], [230, 106],
      [80, 164], [140, 164], [200, 164], [260, 164],
    ],
    edges: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]],
    leaves: [3, 4, 5, 6],
  };
  const R = {
    nodes: [
      [470, 48], [415, 106], [525, 106],
      [488, 164], [578, 164], [538, 222], [618, 222],
    ],
    edges: [[0, 1], [0, 2], [2, 3], [2, 4], [4, 5], [4, 6]],
    leaves: [1, 3, 5, 6],
  };
  const tree = (t: typeof L, color: string) => (
    <>
      {t.edges.map(([a, b], i) => (
        <line key={i} x1={t.nodes[a][0]} y1={t.nodes[a][1]} x2={t.nodes[b][0]} y2={t.nodes[b][1]} stroke={C.hair} strokeWidth={1.5} />
      ))}
      {t.nodes.map(([x, y], i) => {
        const leaf = t.leaves.includes(i);
        return (
          <circle key={i} cx={x} cy={y} r={leaf ? 8 : 11}
            fill={leaf ? C.ink : color} stroke={color} strokeWidth={leaf ? 1.5 : 0} />
        );
      })}
    </>
  );
  return (
    <Figure
      label="Side-by-side diagram of level-wise balanced tree growth versus leaf-wise best-first growth"
      caption="The one idea that separates them: XGBoost expands a whole level at a time (balanced, tuned by max_depth); LightGBM keeps splitting the single most rewarding leaf (deep and lopsided, tuned by num_leaves)."
    >
      <svg viewBox="0 0 680 288" className="w-full min-w-[520px]" style={{ fontFamily: FONT }}>
        <line x1={340} y1={30} x2={340} y2={244} stroke={C.grid} strokeWidth={1} strokeDasharray="4 6" />
        {tree(L, C.orange)}
        {tree(R, C.lime)}
        <text x={170} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.bone}>XGBoost</text>
        <text x={170} y={284} textAnchor="middle" fontSize={11} fill={C.mute}>level-wise · balanced</text>
        <text x={515} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.bone}>LightGBM</text>
        <text x={515} y={284} textAnchor="middle" fontSize={11} fill={C.mute}>leaf-wise · best-first</text>
      </svg>
    </Figure>
  );
}

/* ------------------------------------------------------------------ *
 * Shared line-chart scaffolding
 * ------------------------------------------------------------------ */
const CW = 620, CH = 280;
const PAD = { l: 46, r: 18, t: 20, b: 40 };
const IW = CW - PAD.l - PAD.r;
const IH = CH - PAD.t - PAD.b;
const sx = (t: number, min: number, max: number) => PAD.l + ((t - min) / (max - min)) * IW;
const sy = (v: number, min: number, max: number) => PAD.t + (1 - (v - min) / (max - min)) * IH;

function ChartFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${CW} ${CH}`} className="w-full min-w-[520px]" style={{ fontFamily: FONT }}>
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ *
 * How XGBoost works — prediction stepping toward the target
 * ------------------------------------------------------------------ */
export function BoostingResidualFigure() {
  const data = [50, 57, 61, 63, 64, 64.5, 64.75, 64.88, 64.95];
  const target = 65, yMin = 46, yMax = 67, xMax = data.length - 1;
  const pts = data.map((v, i) => `${sx(i, 0, xMax)},${sy(v, yMin, yMax)}`).join(' ');
  return (
    <Figure
      label="Line chart of a prediction climbing toward its target as boosting rounds add shrinking corrections"
      caption="Boosting as residual-chasing: start at the mean (₹50L), then each tree adds a smaller correction toward the true value (₹65L, dashed). The steps shrink because the learning rate keeps every tree humble."
    >
      <ChartFrame>
        {[50, 55, 60, 65].map((v) => (
          <g key={v}>
            <line x1={PAD.l} y1={sy(v, yMin, yMax)} x2={CW - PAD.r} y2={sy(v, yMin, yMax)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.l - 8} y={sy(v, yMin, yMax) + 3} textAnchor="end" fontSize={10} fill={C.mute}>₹{v}L</text>
          </g>
        ))}
        <line x1={PAD.l} y1={sy(target, yMin, yMax)} x2={CW - PAD.r} y2={sy(target, yMin, yMax)} stroke={C.lime} strokeWidth={1.5} strokeDasharray="5 5" />
        <text x={CW - PAD.r} y={sy(target, yMin, yMax) - 6} textAnchor="end" fontSize={10} fill={C.lime}>actual sale price</text>
        <polyline points={pts} fill="none" stroke={C.orange} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
        {data.map((v, i) => (
          <circle key={i} cx={sx(i, 0, xMax)} cy={sy(v, yMin, yMax)} r={3.5} fill={C.orange} />
        ))}
        <text x={PAD.l + IW / 2} y={CH - 8} textAnchor="middle" fontSize={11} fill={C.mute}>boosting round →</text>
      </ChartFrame>
    </Figure>
  );
}

export function LossCurveFigure() {
  const rounds = Array.from({ length: 21 }, (_, r) => r);
  const train = rounds.map((r) => 0.12 + 0.88 * Math.exp(-r / 4));
  const val = rounds.map((r) => 0.3 + 0.7 * Math.exp(-r / 3.1) + Math.max(0, r - 12) * 0.007);
  const stop = val.indexOf(Math.min(...val));
  const yMin = 0, yMax = 1, xMax = 20;
  const line = (arr: number[]) => arr.map((v, i) => `${sx(i, 0, xMax)},${sy(v, yMin, yMax)}`).join(' ');
  return (
    <Figure
      label="Line chart of training and validation loss over boosting rounds, with an early-stopping marker at the validation minimum"
      caption="Why early stopping earns its keep: training loss keeps falling, but validation loss bottoms out (here around round 12) and then creeps up as the ensemble starts memorising noise. Early stopping picks that round for you."
    >
      <ChartFrame>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} y1={sy(v, yMin, yMax)} x2={CW - PAD.r} y2={sy(v, yMin, yMax)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.l - 8} y={sy(v, yMin, yMax) + 3} textAnchor="end" fontSize={10} fill={C.mute}>{v.toFixed(2)}</text>
          </g>
        ))}
        <line x1={sx(stop, 0, xMax)} y1={PAD.t} x2={sx(stop, 0, xMax)} y2={CH - PAD.b} stroke={C.bone} strokeWidth={1} strokeDasharray="4 4" opacity={0.5} />
        <text x={sx(stop, 0, xMax) + 6} y={PAD.t + 12} fontSize={10} fill={C.bone}>early stop</text>
        <polyline points={line(train)} fill="none" stroke={C.lime} strokeWidth={2.5} strokeLinejoin="round" />
        <polyline points={line(val)} fill="none" stroke={C.orange} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={sx(stop, 0, xMax)} cy={sy(val[stop], yMin, yMax)} r={4} fill={C.orange} stroke={C.ink} strokeWidth={1.5} />
        {/* legend */}
        <g>
          <line x1={CW - 168} y1={PAD.t + 6} x2={CW - 148} y2={PAD.t + 6} stroke={C.lime} strokeWidth={2.5} />
          <text x={CW - 143} y={PAD.t + 9} fontSize={10} fill={C.mute}>training loss</text>
          <line x1={CW - 168} y1={PAD.t + 22} x2={CW - 148} y2={PAD.t + 22} stroke={C.orange} strokeWidth={2.5} />
          <text x={CW - 143} y={PAD.t + 25} fontSize={10} fill={C.mute}>validation loss</text>
        </g>
        <text x={PAD.l + IW / 2} y={CH - 8} textAnchor="middle" fontSize={11} fill={C.mute}>boosting round →</text>
      </ChartFrame>
    </Figure>
  );
}

/* ------------------------------------------------------------------ *
 * Graph anomaly — network of series with one broken relationship
 * ------------------------------------------------------------------ */
export function GraphNetworkFigure() {
  const nodes: [number, number, string][] = [
    [150, 70, 'S1'], [300, 48, 'S2'], [470, 78, 'S3'],
    [110, 190, 'S4'], [270, 210, 'S5'], [430, 200, 'S6'], [560, 150, 'S7'],
  ];
  const edges = [[0, 1], [1, 2], [0, 3], [0, 4], [1, 4], [2, 5], [2, 6], [4, 5], [5, 6]];
  const broken = [1, 4]; // S2 <-> S5 relationship snapped
  const hot = new Set([1, 4]);
  const isBroken = (a: number, b: number) => (a === broken[0] && b === broken[1]) || (a === broken[1] && b === broken[0]);
  return (
    <Figure
      label="Node-and-edge diagram where each node is a time series and one correlation edge is broken"
      caption="Each node is a series; edges are relationships that historically held. A per-stream detector sees every node inside its own normal band — but the S2–S5 edge snapped (red). The broken relationship, not any single value, is the anomaly."
    >
      <svg viewBox="0 0 620 264" className="w-full min-w-[520px]" style={{ fontFamily: FONT }}>
        {edges.map(([a, b], i) => {
          const bad = isBroken(a, b);
          return (
            <line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]}
              stroke={bad ? C.red : C.hair} strokeWidth={bad ? 2.5 : 1.5} strokeDasharray={bad ? '6 5' : undefined} />
          );
        })}
        {(() => {
          const mx = (nodes[broken[0]][0] + nodes[broken[1]][0]) / 2;
          const my = (nodes[broken[0]][1] + nodes[broken[1]][1]) / 2;
          return (
            <g>
              <circle cx={mx} cy={my} r={9} fill={C.ink} stroke={C.red} strokeWidth={1.5} />
              <path d={`M${mx - 4},${my - 4} L${mx + 4},${my + 4} M${mx + 4},${my - 4} L${mx - 4},${my + 4}`} stroke={C.red} strokeWidth={2} />
            </g>
          );
        })()}
        {nodes.map(([x, y, name], i) => {
          const on = hot.has(i);
          return (
            <g key={i}>
              <circle cx={x} cy={y} r={17} fill={on ? C.orange : C.panel} stroke={on ? C.orange : C.hair} strokeWidth={1.5} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={on ? C.ink : C.bone}>{name}</text>
            </g>
          );
        })}
      </svg>
    </Figure>
  );
}

export function DeviationScoreFigure() {
  const T = 40;
  const dev = Array.from({ length: T }, (_, t) => {
    const base = 0.15 + 0.05 * Math.sin(t * 1.3) + 0.03 * Math.cos(t * 0.6);
    const spike = 0.72 * Math.exp(-((t - 28) ** 2) / 3.2);
    return Math.max(0.04, base + spike);
  });
  const thr = 0.5, yMin = 0, yMax = 1, xMax = T - 1;
  const pts = dev.map((v, i) => `${sx(i, 0, xMax)},${sy(v, yMin, yMax)}`).join(' ');
  return (
    <Figure
      label="Line chart of a per-node deviation score staying flat then spiking past an alert threshold"
      caption="Detection rhythm: the GNN predicts each node from its neighbours, and the gap becomes a deviation score. It hugs the floor while the node behaves as its community expects — then spikes past threshold (orange) when it breaks the pattern."
    >
      <ChartFrame>
        {[0, 0.25, 0.5, 0.75, 1].map((v) => (
          <g key={v}>
            <line x1={PAD.l} y1={sy(v, yMin, yMax)} x2={CW - PAD.r} y2={sy(v, yMin, yMax)} stroke={C.grid} strokeWidth={1} />
            <text x={PAD.l - 8} y={sy(v, yMin, yMax) + 3} textAnchor="end" fontSize={10} fill={C.mute}>{v.toFixed(2)}</text>
          </g>
        ))}
        <rect x={PAD.l} y={PAD.t} width={IW} height={sy(thr, yMin, yMax) - PAD.t} fill={C.red} opacity={0.06} />
        <line x1={PAD.l} y1={sy(thr, yMin, yMax)} x2={CW - PAD.r} y2={sy(thr, yMin, yMax)} stroke={C.red} strokeWidth={1.5} strokeDasharray="5 5" />
        <text x={CW - PAD.r} y={sy(thr, yMin, yMax) - 6} textAnchor="end" fontSize={10} fill={C.red}>alert threshold</text>
        <polyline points={pts} fill="none" stroke={C.bone} strokeWidth={2} strokeLinejoin="round" />
        {dev.map((v, i) => v > thr ? (
          <circle key={i} cx={sx(i, 0, xMax)} cy={sy(v, yMin, yMax)} r={3.5} fill={C.orange} />
        ) : null)}
        <text x={PAD.l + IW / 2} y={CH - 8} textAnchor="middle" fontSize={11} fill={C.mute}>timestep →</text>
      </ChartFrame>
    </Figure>
  );
}

/* ------------------------------------------------------------------ *
 * Rakshak — risk state over time with a 30-minute forecast
 * ------------------------------------------------------------------ */
export function RiskStateFigure() {
  const T = 30, now = 20;
  const risk = Array.from({ length: T }, (_, t) => {
    const rise = 0.16 + t * 0.021 + 0.05 * Math.sin(t * 0.7);
    return Math.min(0.95, Math.max(0.05, rise));
  });
  const yMin = 0, yMax = 1, xMax = T - 1;
  const seg = (a: number, b: number) =>
    risk.slice(a, b).map((v, i) => `${sx(a + i, 0, xMax)},${sy(v, yMin, yMax)}`).join(' ');
  const bands = [
    { lo: 0, hi: 0.4, col: C.green, name: 'NORMAL' },
    { lo: 0.4, hi: 0.7, col: C.amber, name: 'WARNING' },
    { lo: 0.7, hi: 1, col: C.red, name: 'CRITICAL' },
  ];
  return (
    <Figure
      label="Line chart of a crowd risk score rising through normal, warning and critical bands with a dashed forecast"
      caption="The risk engine fuses 7+ physical signals into one score, thresholded into NORMAL / WARNING / CRITICAL. A rolling z-score projects the trend ~30 minutes ahead (dashed) — enough runway to redirect flow before the crush."
    >
      <ChartFrame>
        {bands.map((b) => (
          <g key={b.name}>
            <rect x={PAD.l} y={sy(b.hi, yMin, yMax)} width={IW} height={sy(b.lo, yMin, yMax) - sy(b.hi, yMin, yMax)} fill={b.col} opacity={0.08} />
            <text x={CW - PAD.r - 4} y={(sy(b.hi, yMin, yMax) + sy(b.lo, yMin, yMax)) / 2 + 3} textAnchor="end" fontSize={10} fontWeight={600} fill={b.col} opacity={0.9}>{b.name}</text>
          </g>
        ))}
        <line x1={sx(now, 0, xMax)} y1={PAD.t} x2={sx(now, 0, xMax)} y2={CH - PAD.b} stroke={C.bone} strokeWidth={1} strokeDasharray="4 4" opacity={0.5} />
        <text x={sx(now, 0, xMax) + 6} y={PAD.t + 12} fontSize={10} fill={C.bone}>now</text>
        <text x={sx(now, 0, xMax) + 6} y={PAD.t + 26} fontSize={10} fill={C.orange}>forecast →</text>
        <polyline points={seg(0, now + 1)} fill="none" stroke={C.bone} strokeWidth={2.5} strokeLinejoin="round" />
        <polyline points={seg(now, T)} fill="none" stroke={C.orange} strokeWidth={2.5} strokeDasharray="6 5" strokeLinejoin="round" />
        <text x={PAD.l + IW / 2} y={CH - 8} textAnchor="middle" fontSize={11} fill={C.mute}>time →</text>
      </ChartFrame>
    </Figure>
  );
}

/* ------------------------------------------------------------------ *
 * Pipelines (Rakshak stages, RAG stages)
 * ------------------------------------------------------------------ */
type Step = { n: string; s: string[]; a: string };

function PipelineSvg({ steps, label, caption }: { steps: Step[]; label: string; caption: ReactNode }) {
  const BW = 128, BH = 72, GAP = 30, PADX = 8, PADY = 10;
  const totalW = PADX * 2 + steps.length * BW + (steps.length - 1) * GAP;
  const H = PADY * 2 + BH;
  const x = (i: number) => PADX + i * (BW + GAP);
  return (
    <Figure label={label} caption={caption}>
      <svg viewBox={`0 0 ${totalW} ${H}`} className="w-full" style={{ fontFamily: FONT, minWidth: totalW > 620 ? totalW : 520 }}>
        {steps.map((st, i) => (
          <g key={i}>
            <rect x={x(i)} y={PADY} width={BW} height={BH} rx={12} fill={C.panel} stroke={C.hair} strokeWidth={1} />
            <rect x={x(i)} y={PADY} width={3.5} height={BH} rx={2} fill={st.a} />
            <text x={x(i) + 16} y={PADY + 26} fontSize={14} fontWeight={700} fill={C.bone}>{st.n}</text>
            {st.s.map((line, j) => (
              <text key={j} x={x(i) + 16} y={PADY + 44 + j * 14} fontSize={10.5} fill={C.mute}>{line}</text>
            ))}
            {i < steps.length - 1 && (
              <path d={`M${x(i) + BW + 9},${PADY + BH / 2 - 5} l6,5 l-6,5`} fill="none" stroke={C.muteDim} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            )}
          </g>
        ))}
      </svg>
    </Figure>
  );
}

export function DetectionPipelineFigure() {
  return (
    <PipelineSvg
      label="Four-stage pipeline: detect, track, score, forecast"
      caption="Rakshak is four stages chained end to end — each one feeds the next, turning raw pixels into a NORMAL / WARNING / CRITICAL decision an operator will actually trust."
      steps={[
        { n: 'Detect', s: ['YOLOv8 +', 'CLAHE'], a: C.orange },
        { n: 'Track', s: ['ByteTrack /', 'BoT-SORT'], a: C.orange },
        { n: 'Score', s: ['7+ metrics', '→ risk state'], a: C.lime },
        { n: 'Forecast', s: ['z-score,', '+30 min'], a: C.lime },
      ]}
    />
  );
}

export function RagPipelineFigure() {
  return (
    <PipelineSvg
      label="Six-stage retrieval-augmented-generation pipeline"
      caption="The grounding pipeline: real listings are scraped, chunked with overlap, embedded, and indexed in FAISS. Only the top-k retrieved chunks reach the LLM — the model is a language layer over retrieved facts, never a source of facts."
      steps={[
        { n: 'Scrape', s: ['BeautifulSoup'], a: C.orange },
        { n: 'Chunk', s: ['overlap', 'splitter'], a: C.orange },
        { n: 'Embed', s: ['Sentence', 'Transformers'], a: C.lime },
        { n: 'FAISS', s: ['vector index'], a: C.lime },
        { n: 'Retrieve', s: ['top-k'], a: C.orange },
        { n: 'Generate', s: ['grounded', 'LLM'], a: C.orange },
      ]}
    />
  );
}

export function GroundingContract() {
  return (
    <figure className="overflow-hidden rounded-2xl border border-hairline bg-ink-900/60">
      <div className="grid gap-3 p-5">
        <div className="flex items-start gap-3">
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: C.green }} />
          <p className="text-sm text-mute-light">
            <strong className="text-bone">Context found</strong> → answer strictly from the retrieved listings.
          </p>
        </div>
        <div className="flex items-start gap-3">
          <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: C.red }} />
          <p className="text-sm text-mute-light">
            <strong className="text-bone">Context empty</strong> → &ldquo;I don&apos;t have a listing that matches that yet.&rdquo; — never invent one.
          </p>
        </div>
      </div>
      <figcaption className="border-t border-hairline px-5 py-3 text-xs leading-relaxed text-mute">
        The guardrail that makes it trustworthy: if retrieval returns nothing, the assistant refuses instead of hallucinating a flat that doesn&apos;t exist.
      </figcaption>
    </figure>
  );
}
