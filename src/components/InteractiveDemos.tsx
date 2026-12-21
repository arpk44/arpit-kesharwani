import { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, Play, Pause, RotateCcw, Zap } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. Care Circle — 4-Layer Fraud Engine Simulator                            */
/* -------------------------------------------------------------------------- */

const FRAUD_SCENARIOS = [
  {
    id: 'legit-groceries',
    label: 'Weekly Groceries ($84)',
    recipient: 'Corner Market (Trusted)',
    layers: [
      { name: 'Hard Rules', status: 'PASS', note: 'Known merchant, normal velocity' },
      { name: 'Scam Classifier', status: 'PASS', note: 'No urgency / coercion phrases' },
      { name: 'Spend Baseline', status: 'PASS', note: 'Within $60–$110 weekly norm' },
      { name: 'Family Graph', status: 'PASS', note: 'Approved vendor category' },
    ],
    decision: 'APPROVED',
    score: 8,
  },
  {
    id: 'urgent-giftcard',
    label: 'Urgent "IRS" Gift Cards ($900)',
    recipient: 'Unverified Prepaid Vendor',
    layers: [
      { name: 'Hard Rules', status: 'FLAG', note: 'First-time high-risk prepaid merchant' },
      { name: 'Scam Classifier', status: 'FAIL', note: 'Urgency + arrest threat pattern' },
      { name: 'Spend Baseline', status: 'FAIL', note: '9.4× typical single transaction' },
      { name: 'Family Graph', status: 'FLAG', note: 'Recipient absent from trusted circle' },
    ],
    decision: 'HELD FOR FAMILY REVIEW',
    score: 96,
  },
  {
    id: 'grandchild-wire',
    label: '"Grandson Emergency" Wire ($1,500)',
    recipient: 'Unknown Out-of-State Account',
    layers: [
      { name: 'Hard Rules', status: 'FLAG', note: 'Unverified wire destination' },
      { name: 'Scam Classifier', status: 'FAIL', note: 'Impersonation + secrecy cue' },
      { name: 'Spend Baseline', status: 'FAIL', note: 'Top 1% outlier vs 90-day baseline' },
      { name: 'Family Graph', status: 'FAIL', note: 'Mismatch vs verified family numbers' },
    ],
    decision: 'HELD FOR FAMILY REVIEW',
    score: 99,
  },
];

export function FraudEngineDemo() {
  const [selectedId, setSelectedId] = useState(FRAUD_SCENARIOS[1].id);
  const scenario = FRAUD_SCENARIOS.find((s) => s.id === selectedId)!;
  const isHeld = scenario.decision !== 'APPROVED';

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>INTERACTIVE · 4-LAYER FRAUD ENGINE</span>
        <span className={`demo-badge ${isHeld ? 'badge-warn' : 'badge-ok'}`}>
          {isHeld ? <ShieldAlert size={11} /> : <ShieldCheck size={11} />}
          RISK {scenario.score}/100
        </span>
      </div>

      <div className="demo-tabs">
        {FRAUD_SCENARIOS.map((s) => (
          <button
            key={s.id}
            onClick={() => setSelectedId(s.id)}
            className={`demo-tab mono ${s.id === selectedId ? 'is-active' : ''}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="fraud-layers">
        {scenario.layers.map((layer, idx) => (
          <div key={layer.name} className="fraud-row">
            <span className="fraud-idx mono">L{idx + 1}</span>
            <div className="fraud-meta">
              <strong>{layer.name}</strong>
              <span className="mono">{layer.note}</span>
            </div>
            <span
              className={`fraud-pill mono ${
                layer.status === 'PASS'
                  ? 'pill-pass'
                  : layer.status === 'FLAG'
                  ? 'pill-flag'
                  : 'pill-fail'
              }`}
            >
              {layer.status}
            </span>
          </div>
        ))}
      </div>

      <div className={`fraud-verdict mono ${isHeld ? 'is-held' : 'is-clear'}`}>
        <span>
          RECIPIENT: {scenario.recipient.toUpperCase()}
        </span>
        <strong>{scenario.decision}</strong>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Duckie Joe's Factory — Visual Conveyor Loop Simulation (No Course Code) */
/* -------------------------------------------------------------------------- */

const PARTS = ['G', 'S', 'B'] as const;
const PART_COLORS: Record<string, string> = {
  G: '#e06c65',
  S: '#61b88a',
  B: '#c5cdd8',
};
const PART_NAMES: Record<string, string> = {
  G: 'GEAR',
  S: 'SPRING',
  B: 'BOLT',
};

// 16-slot perimeter coordinates inside a 5x5 mini uLCD grid (visual concept sim)
const RING_COORDS = [
  [0, 0], [1, 0], [2, 0], [3, 0], [4, 0],
  [4, 1], [4, 2], [4, 3], [4, 4],
  [3, 4], [2, 4], [1, 4], [0, 4],
  [0, 3], [0, 2], [0, 1],
];

export function ConveyorFactoryDemo() {
  const [paused, setPaused] = useState(false);
  const [meltdown, setMeltdown] = useState(false);
  const [tick, setTick] = useState(0);
  const [belt, setBelt] = useState<(string | null)[]>(() => {
    const arr = Array(RING_COORDS.length).fill(null);
    arr[0] = 'G';
    arr[3] = 'S';
    arr[6] = 'B';
    arr[10] = 'G';
    arr[13] = 'S';
    return arr;
  });

  useEffect(() => {
    if (paused) return;
    const ms = meltdown ? 260 : 580;
    const timer = window.setInterval(() => {
      setTick((t) => t + 1);
      setBelt((prev) => {
        const next = [prev[prev.length - 1], ...prev.slice(0, -1)];
        if (Math.random() < 0.25 && next[0] === null) {
          next[0] = PARTS[Math.floor(Math.random() * PARTS.length)];
        }
        return next;
      });
    }, ms);
    return () => window.clearInterval(timer);
  }, [paused, meltdown]);

  const needed = PARTS[Math.floor(tick / 12) % PARTS.length];

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>VISUAL CONCEPT · uLCD-4DGL BELT LOOP (DLL)</span>
        <span className={`demo-badge ${meltdown ? 'badge-warn' : 'badge-ok'}`}>
          {meltdown ? 'MELTDOWN 2×' : paused ? 'PAUSED' : '25 FPS TICK'}
        </span>
      </div>

      <div className="ulcd-layout">
        <div className="ulcd-screen" aria-label="Miniature conveyor belt simulation">
          <div className="ulcd-hud mono">
            <span>{Math.min(20, 4 + Math.floor(tick / 8))}/20 $120</span>
            <span style={{ color: meltdown ? '#e06c65' : '#61b88a' }}>
              {meltdown ? '!!' : `LEV:${meltdown ? 3 : 2}`}
            </span>
          </div>
          <div className="ulcd-grid">
            {Array.from({ length: 25 }).map((_, idx) => {
              const x = idx % 5;
              const y = Math.floor(idx / 5);
              const ringIdx = RING_COORDS.findIndex(([rx, ry]) => rx === x && ry === y);
              const isDuck = x === 2 && y === 2;
              const isBox = x === 2 && y === 1;
              const part = ringIdx >= 0 ? belt[ringIdx] : null;
              return (
                <div
                  key={idx}
                  className={`ulcd-cell ${ringIdx >= 0 ? 'is-belt' : ''} ${
                    isDuck ? 'is-duck' : ''
                  } ${isBox ? 'is-box' : ''}`}
                >
                  {isDuck ? (
                    <span className="duck-glyph" title="Duckie Joe">D</span>
                  ) : isBox ? (
                    <span className="box-glyph" title={`Box needs ${PART_NAMES[needed]}`}>
                      {needed}
                    </span>
                  ) : part ? (
                    <span
                      className="part-dot"
                      style={{ backgroundColor: PART_COLORS[part] }}
                      title={PART_NAMES[part]}
                    >
                      {part}
                    </span>
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="ulcd-hud mono">
            <span>NEED:{PART_NAMES[needed]}</span>
            <span>DLL: {belt.filter(Boolean).length}/16</span>
          </div>
        </div>

        <div className="ulcd-controls">
          <p className="demo-note">
            Conceptual visual of the hardware loop: a custom doubly linked list advances
            parts around the perimeter while dirty-tile rendering minimizes slow serial
            uLCD redraws.
          </p>
          <div className="control-btn-row">
            <button
              className="demo-tab mono is-active"
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? <Play size={12} /> : <Pause size={12} />}
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              className={`demo-tab mono ${meltdown ? 'is-active' : ''}`}
              onClick={() => setMeltdown((m) => !m)}
            >
              <Zap size={12} />
              Meltdown
            </button>
            <button
              className="demo-tab mono"
              onClick={() => {
                setTick(0);
                setMeltdown(false);
                setPaused(false);
              }}
            >
              <RotateCcw size={12} />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. WaddleWorks — Graph Routing & MST Visualizer (Concept Only)             */
/* -------------------------------------------------------------------------- */

const GRAPH_NODES: Record<string, { x: number; y: number; tag?: string }> = {
  A: { x: 46, y: 68, tag: 'Start' },
  B: { x: 140, y: 30, tag: 'Tunnel' },
  C: { x: 245, y: 30, tag: 'Tunnel' },
  D: { x: 140, y: 112, tag: 'Roundabout' },
  E: { x: 245, y: 112, tag: 'Bridge' },
  F: { x: 334, y: 68, tag: 'Dest' },
};

const GRAPH_EDGES = [
  { u: 'A', v: 'B', w: 1 },
  { u: 'B', v: 'C', w: 1 },
  { u: 'C', v: 'F', w: 2 },
  { u: 'A', v: 'D', w: 10 },
  { u: 'D', v: 'E', w: 8 },
  { u: 'E', v: 'F', w: 9 },
  { u: 'B', v: 'D', w: 6 },
  { u: 'C', v: 'E', w: 5 },
];

type GraphMode = 'dijkstra' | 'avoid' | 'mst';

export function WaddleWorksDemo() {
  const [mode, setMode] = useState<GraphMode>('avoid');

  const activeEdges: Record<GraphMode, string[]> = {
    dijkstra: ['A-B', 'B-C', 'C-F'],
    avoid: ['A-D', 'D-E', 'E-F'],
    mst: ['A-B', 'B-C', 'C-F', 'C-E', 'B-D'],
  };

  const summaries: Record<GraphMode, { stat: string; detail: string }> = {
    dijkstra: {
      stat: 'COST 4 · 2 TUNNELS',
      detail: 'Fastest raw duration (A→B→C→F), but cuts through two restricted tunnels.',
    },
    avoid: {
      stat: 'COST 27 · 1 AVOIDED',
      detail: 'Multi-objective route (A→D→E→F) minimizes bad intersections before breaking ties by duration.',
    },
    mst: {
      stat: 'WEIGHT 15 / 42 (64% SAVED)',
      detail: 'Kruskal’s MST with Union-Find keeps every node connected using minimum total edge weight.',
    },
  };

  const isEdgeActive = (u: string, v: string) =>
    activeEdges[mode].includes(`${u}-${v}`) || activeEdges[mode].includes(`${v}-${u}`);

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>CONCEPT VISUAL · GRAPH OPTIMIZER</span>
        <span className="demo-badge badge-ok">{summaries[mode].stat}</span>
      </div>

      <div className="demo-tabs">
        <button
          className={`demo-tab mono ${mode === 'dijkstra' ? 'is-active' : ''}`}
          onClick={() => setMode('dijkstra')}
        >
          Dijkstra (Fastest)
        </button>
        <button
          className={`demo-tab mono ${mode === 'avoid' ? 'is-active' : ''}`}
          onClick={() => setMode('avoid')}
        >
          Avoid Tunnels
        </button>
        <button
          className={`demo-tab mono ${mode === 'mst' ? 'is-active' : ''}`}
          onClick={() => setMode('mst')}
        >
          Kruskal MST
        </button>
      </div>

      <div className="graph-svg-wrap">
        <svg viewBox="0 0 380 144" className="graph-svg" role="img" aria-label="Interactive graph path diagram">
          {GRAPH_EDGES.map((e) => {
            const p1 = GRAPH_NODES[e.u];
            const p2 = GRAPH_NODES[e.v];
            const active = isEdgeActive(e.u, e.v);
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2;
            return (
              <g key={`${e.u}-${e.v}`}>
                <line
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  className={`g-edge ${active ? 'is-active' : ''}`}
                />
                <circle cx={mx} cy={my} r={8.5} className="g-weight-bg" />
                <text x={mx} y={my + 3.5} textAnchor="middle" className="g-weight mono">
                  {e.w}
                </text>
              </g>
            );
          })}

          {Object.entries(GRAPH_NODES).map(([id, pos]) => {
            const isTunnel = pos.tag === 'Tunnel';
            const isEndpoint = id === 'A' || id === 'F';
            return (
              <g key={id}>
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={15}
                  className={`g-node ${isEndpoint ? 'is-end' : ''} ${
                    mode === 'avoid' && isTunnel ? 'is-warn' : ''
                  }`}
                />
                <text x={pos.x} y={pos.y + 4} textAnchor="middle" className="g-label mono">
                  {id}
                </text>
                {pos.tag && (
                  <text
                    x={pos.x}
                    y={pos.y < 60 ? pos.y - 20 : pos.y + 26}
                    textAnchor="middle"
                    className="g-sub mono"
                  >
                    {pos.tag.toUpperCase()}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <p className="demo-note">{summaries[mode].detail}</p>
    </div>
  );
}
