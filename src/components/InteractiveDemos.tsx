import { useEffect, useState } from 'react';
import { ShieldAlert, ShieldCheck, Play, Pause, RotateCcw, Zap } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* Exact 11×11 pixel sprites recreated from Arpit's uLCD game design          */
/* -------------------------------------------------------------------------- */

function DuckieJoeSprite() {
  const Y = '#ffdd00';
  const S = '#e6a800';
  const O = '#ff8000';
  const rows: (string | null)[][] = [
    [null, null, null, null, null, null, null, null, null, null, null],
    [null, null, null, null, Y, Y, Y, null, null, null, null],
    [null, null, null, Y, Y, Y, Y, Y, null, null, null],
    [null, null, null, Y, Y, Y, null, Y, O, O, null],
    [null, null, null, Y, Y, Y, Y, Y, O, null, null],
    [null, Y, null, null, Y, Y, Y, null, null, null, null],
    [Y, Y, Y, Y, Y, Y, Y, Y, Y, null, null],
    [Y, Y, Y, S, S, S, Y, Y, Y, Y, null],
    [null, Y, Y, Y, S, Y, Y, Y, Y, Y, null],
    [null, null, Y, Y, Y, Y, Y, Y, Y, null, null],
    [null, null, null, null, null, null, null, null, null, null, null],
  ];
  return (
    <svg viewBox="0 0 11 11" className="pixel-sprite" aria-label="Duckie Joe">
      {rows.map((row, y) =>
        row.map((color, x) =>
          color ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null
        )
      )}
    </svg>
  );
}

function GearSprite() {
  return (
    <svg viewBox="0 0 11 11" className="pixel-sprite" aria-label="Gear">
      <circle cx="5.5" cy="5.5" r="4.1" fill="#e53935" />
      <rect x="5" y="0" width="1" height="1" fill="#e53935" />
      <rect x="5" y="10" width="1" height="1" fill="#e53935" />
      <rect x="0" y="5" width="1" height="1" fill="#e53935" />
      <rect x="10" y="5" width="1" height="1" fill="#e53935" />
      <circle cx="5.5" cy="5.5" r="1.4" fill="#141210" />
    </svg>
  );
}

function SpringDuckSprite() {
  return (
    <svg viewBox="0 0 11 11" className="pixel-sprite" aria-label="Spring duck">
      <circle cx="5.5" cy="2.5" r="2.1" fill="#43c463" />
      <rect x="6" y="1.2" width="1" height="1" fill="#141210" />
      <rect x="8" y="2" width="2" height="1.6" fill="#ff8000" />
      <polyline
        points="5,4.2 3,5.2 8,6.2 3,7.2 8,8.2 3,9.2"
        fill="none"
        stroke="#43c463"
        strokeWidth="1.05"
        strokeLinecap="square"
      />
      <line x1="2" y1="10.2" x2="8.5" y2="10.2" stroke="#43c463" strokeWidth="1.05" />
    </svg>
  );
}

function BoltDuckSprite() {
  return (
    <svg viewBox="0 0 11 11" className="pixel-sprite" aria-label="Bolt duck">
      <rect x="1" y="0.4" width="7.8" height="2.6" fill="#b8c0c8" />
      <rect x="1" y="0.4" width="1" height="1" fill="#141210" />
      <rect x="6" y="1.2" width="1" height="1" fill="#141210" />
      <rect x="8.8" y="1" width="2" height="1.6" fill="#ff8000" />
      <rect x="4" y="3" width="3" height="7.4" fill="#b8c0c8" />
      <line x1="4" y1="5.2" x2="7" y2="5.2" stroke="#141210" strokeWidth="0.9" />
      <line x1="4" y1="7.4" x2="7" y2="7.4" stroke="#141210" strokeWidth="0.9" />
      <rect x="4" y="9.8" width="0.9" height="1" fill="#141210" />
      <rect x="6.1" y="9.8" width="0.9" height="1" fill="#141210" />
    </svg>
  );
}

function PartSprite({ type }: { type: string }) {
  if (type === 'G') return <GearSprite />;
  if (type === 'S') return <SpringDuckSprite />;
  return <BoltDuckSprite />;
}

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
        <span>RECIPIENT: {scenario.recipient.toUpperCase()}</span>
        <strong>{scenario.decision}</strong>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Duckie Joe's Factory — Real Sprite Recreation                           */
/* -------------------------------------------------------------------------- */

const PARTS = ['G', 'S', 'B'] as const;
const PART_NAMES: Record<string, string> = {
  G: 'GEAR',
  S: 'SPRING',
  B: 'BOLT',
};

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
        <span>ACTUAL SPRITES · uLCD-4DGL BELT LOOP</span>
        <span className={`demo-badge ${meltdown ? 'badge-warn' : 'badge-ok'}`}>
          {meltdown ? 'MELTDOWN 2×' : paused ? 'PAUSED' : '25 FPS TICK'}
        </span>
      </div>

      <div className="ulcd-layout">
        <div className="ulcd-screen" aria-label="Duckie Joe's Factory sprite simulation">
          <div className="ulcd-hud mono">
            <span>{Math.min(20, 4 + Math.floor(tick / 8))}/20 $120</span>
            <span style={{ color: meltdown ? '#e53935' : '#43c463' }}>
              {meltdown ? '!!' : 'LEV:2'}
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
                    isDuck ? 'is-duck-cell' : ''
                  } ${isBox ? 'is-cardboard-box' : ''}`}
                >
                  {isDuck ? (
                    <DuckieJoeSprite />
                  ) : isBox ? (
                    <PartSprite type={needed} />
                  ) : part ? (
                    <PartSprite type={part} />
                  ) : null}
                </div>
              );
            })}
          </div>
          <div className="ulcd-hud mono">
            <span>NEED:{PART_NAMES[needed]}</span>
            <span>DLL:{belt.filter(Boolean).length}/16</span>
          </div>
        </div>

        <div className="ulcd-controls">
          <div className="sprite-legend">
            <div className="legend-chip"><span className="legend-px"><DuckieJoeSprite /></span><span>Duckie Joe</span></div>
            <div className="legend-chip"><span className="legend-px"><GearSprite /></span><span>Gear</span></div>
            <div className="legend-chip"><span className="legend-px"><SpringDuckSprite /></span><span>Spring Duck</span></div>
            <div className="legend-chip"><span className="legend-px"><BoltDuckSprite /></span><span>Bolt Duck</span></div>
          </div>
          <p className="demo-note">
            Pixel-matched to the ESP32 uLCD sprites — yes, the spring and bolt are also ducks.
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
/* 3. WaddleWorks — Graph Routing & MST Visualizer                            */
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
                <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} className={`g-edge ${active ? 'is-active' : ''}`} />
                <circle cx={mx} cy={my} r={8.5} className="g-weight-bg" />
                <text x={mx} y={my + 3.5} textAnchor="middle" className="g-weight mono">{e.w}</text>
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
                  className={`g-node ${isEndpoint ? 'is-end' : ''} ${mode === 'avoid' && isTunnel ? 'is-warn' : ''}`}
                />
                <text x={pos.x} y={pos.y + 4} textAnchor="middle" className="g-label mono">{id}</text>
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

/* -------------------------------------------------------------------------- */
/* 4. Eventide AI — Multimodal Flyer/Video -> Calendar Invite Preview         */
/* -------------------------------------------------------------------------- */

const EVENTIDE_INPUTS = [
  {
    id: 'flyer',
    label: 'Club Flyer',
    raw: '“GT AI Builders Demo Night · Thu Nov 13 · 6:30 PM · Klaus Atrium”',
    parsed: {
      title: 'GT AI Builders Demo Night',
      date: 'Thu, Nov 13 · 6:30 – 8:00 PM',
      venue: 'Klaus Advanced Computing Bldg, Atlanta, GA',
      tz: 'America/New_York (EST)',
    },
  },
  {
    id: 'video',
    label: 'Short Video',
    raw: 'Audio + frame OCR: “Sunset rooftop set this Saturday at 8pm in Midtown”',
    parsed: {
      title: 'Sunset Rooftop Set',
      date: 'Sat, Nov 15 · 8:00 – 11:00 PM',
      venue: 'Midtown Atlanta Rooftop, Atlanta, GA',
      tz: 'America/New_York (EST)',
    },
  },
  {
    id: 'text',
    label: 'Raw Text',
    raw: '“yo coffee chat w/ IBM recruiter next tues 2pm tech sq starbucks”',
    parsed: {
      title: 'Coffee Chat — IBM Recruiter',
      date: 'Tue, Nov 18 · 2:00 – 2:30 PM',
      venue: 'Starbucks · Tech Square, Atlanta, GA',
      tz: 'America/New_York (EST)',
    },
  },
];

export function EventideDemo() {
  const [selectedId, setSelectedId] = useState(EVENTIDE_INPUTS[0].id);
  const item = EVENTIDE_INPUTS.find((i) => i.id === selectedId)!;

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>INTERACTIVE · GEMINI VISION → CALENDAR</span>
        <span className="demo-badge badge-ok">SYNC READY</span>
      </div>

      <div className="demo-tabs">
        {EVENTIDE_INPUTS.map((inp) => (
          <button
            key={inp.id}
            onClick={() => setSelectedId(inp.id)}
            className={`demo-tab mono ${inp.id === selectedId ? 'is-active' : ''}`}
          >
            {inp.label}
          </button>
        ))}
      </div>

      <div className="eventide-flow">
        <div className="ev-raw">
          <span className="ev-step mono">INPUT</span>
          <p>{item.raw}</p>
        </div>

        <div className="ev-cal-card">
          <div className="ev-cal-bar" />
          <div className="ev-cal-body">
            <span className="ev-step mono">GOOGLE CALENDAR INVITE</span>
            <strong>{item.parsed.title}</strong>
            <span className="ev-detail mono">{item.parsed.date}</span>
            <span className="ev-detail">{item.parsed.venue}</span>
            <span className="ev-tz mono">{item.parsed.tz}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. The DiscoBerry — Interactive Raspberry Pi 4 LED Breadboard Preview      */
/* -------------------------------------------------------------------------- */

type LedMode = 'red' | 'yellow' | 'white' | 'blue' | 'disco' | 'ambient' | 'breath';

const LED_MODES: { id: LedMode; label: string }[] = [
  { id: 'red', label: 'Red' },
  { id: 'yellow', label: 'Yellow' },
  { id: 'white', label: 'White' },
  { id: 'blue', label: 'Blue' },
  { id: 'disco', label: 'Disco' },
  { id: 'ambient', label: 'Ambient' },
  { id: 'breath', label: 'Breath' },
];

const LED_BASE_COLORS = ['#ef4444', '#facc15', '#f8fafc', '#3b82f6'];

export function DiscoBerryDemo() {
  const [mode, setMode] = useState<LedMode>('disco');
  const [step, setStep] = useState(0);

  useEffect(() => {
    const ms = mode === 'disco' ? 180 : mode === 'ambient' ? 650 : 120;
    const id = window.setInterval(() => setStep((s) => s + 1), ms);
    return () => window.clearInterval(id);
  }, [mode]);

  const getLedState = (idx: number) => {
    if (mode === 'red') return idx === 0 ? 1 : 0.12;
    if (mode === 'yellow') return idx === 1 ? 1 : 0.12;
    if (mode === 'white') return idx === 2 ? 1 : 0.12;
    if (mode === 'blue') return idx === 3 ? 1 : 0.12;
    if (mode === 'disco') return (step + idx) % 2 === 0 ? 1 : 0.14;
    if (mode === 'ambient') return step % 4 === idx || (step + 1) % 4 === idx ? 0.85 : 0.2;
    // breath mode (smooth sine fade across all LEDs)
    return 0.18 + 0.82 * ((Math.sin(step * 0.22) + 1) / 2);
  };

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>INTERACTIVE · RASPBERRY PI 4 GPIO BOARD</span>
        <span className="demo-badge badge-ok">MODE: {mode.toUpperCase()}</span>
      </div>

      <div className="demo-tabs">
        {LED_MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`demo-tab mono ${m.id === mode ? 'is-active' : ''}`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="pi-breadboard" aria-label="Raspberry Pi 4 LED breadboard simulation">
        <div className="pi-rail mono">GPIO · 17 · 27 · 22 · 23</div>
        <div className="pi-leds">
          {LED_BASE_COLORS.map((color, idx) => {
            const opacity = getLedState(idx);
            return (
              <div key={color} className="pi-led-slot">
                <span
                  className="pi-led-bulb"
                  style={{
                    backgroundColor: color,
                    opacity,
                    boxShadow: opacity > 0.5 ? `0 0 ${Math.round(opacity * 22)}px ${color}` : 'none',
                  }}
                />
                <span className="pi-led-label mono">{LED_MODES[idx].label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
