import { useEffect, useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  Play,
  Pause,
  RotateCcw,
  Zap,
  SkipForward,
  Plus,
  Undo2,
  Redo2,
  Shuffle,
  ArrowLeftRight,
  Square,
  Trash2,
} from 'lucide-react';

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
/* 3. Enterprise Network Lab — 1 Router, 2 Switches, 1 WAP, 2 PCs, 1 Printer  */
/* -------------------------------------------------------------------------- */

type PingScenario = 'pc1-printer' | 'wap-pc2' | 'guest-corp';

const NET_NODES: Record<
  string,
  { x: number; y: number; label: string; sub: string; kind: 'router' | 'switch' | 'pc' | 'printer' | 'wap' }
> = {
  R1: { x: 190, y: 30, label: 'Router R1', sub: '10.0.0.1 · DHCP/DNS', kind: 'router' },
  SW1: { x: 96, y: 88, label: 'Switch 1', sub: 'VLAN 10 (Corp)', kind: 'switch' },
  SW2: { x: 284, y: 88, label: 'Switch 2', sub: 'VLAN 20 (Wi-Fi)', kind: 'switch' },
  PC1: { x: 42, y: 152, label: 'PC-1', sub: '10.0.10.12', kind: 'pc' },
  PRT: { x: 146, y: 152, label: 'Printer', sub: '10.0.10.50', kind: 'printer' },
  PC2: { x: 234, y: 152, label: 'PC-2', sub: '10.0.20.14', kind: 'pc' },
  WAP: { x: 338, y: 152, label: 'WAP', sub: 'Wireless AP', kind: 'wap' },
};

const NET_LINKS: [string, string][] = [
  ['R1', 'SW1'],
  ['R1', 'SW2'],
  ['SW1', 'PC1'],
  ['SW1', 'PRT'],
  ['SW2', 'PC2'],
  ['SW2', 'WAP'],
];

const PING_ROUTES: Record<
  PingScenario,
  { label: string; activeLinks: string[]; status: string; ok: boolean; detail: string }
> = {
  'pc1-printer': {
    label: 'PC-1 → Printer (DNS)',
    activeLinks: ['SW1-PC1', 'SW1-PRT'],
    status: '2ms · ALLOWED',
    ok: true,
    detail: 'DNS resolves printer.corp → 10.0.10.50; Switch 1 forwards L2 frames in 2 ms.',
  },
  'wap-pc2': {
    label: 'Wi-Fi → PC-1 (Routed)',
    activeLinks: ['SW2-WAP', 'R1-SW2', 'R1-SW1', 'SW1-PC1'],
    status: '6ms · INTER-VLAN OK',
    ok: true,
    detail: 'DHCP-leased wireless client routes via Router R1 between VLAN 20 and VLAN 10.',
  },
  'guest-corp': {
    label: 'Guest Wi-Fi → Printer',
    activeLinks: ['SW2-WAP', 'R1-SW2'],
    status: 'DROPPED · ACL DENY',
    ok: false,
    detail: 'Router R1 firewall ACL drops untrusted guest traffic before reaching VLAN 10.',
  },
};

function DeviceIcon({ kind, x, y }: { kind: string; x: number; y: number }) {
  if (kind === 'router') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle r="13" className="net-icon-bg is-router" />
        <path
          d="M-6 0h12M0 -6v12M-4 -4l-2 2 2 2M4 -4l2 2-2 2M-2 -4l2 -2 2 2M-2 4l2 2 2 -2"
          className="net-icon-stroke"
        />
      </g>
    );
  }
  if (kind === 'switch') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-15" y="-9" width="30" height="18" rx="3" className="net-icon-bg" />
        <path d="M-9 -3h18M5 -6l4 3-4 3M9 3H-9M-5 0l-4 3 4 3" className="net-icon-stroke" />
      </g>
    );
  }
  if (kind === 'printer') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-12" y="-5" width="24" height="11" rx="2" className="net-icon-bg" />
        <rect x="-7" y="-10" width="14" height="5" className="net-icon-stroke-rect" />
        <rect x="-7" y="4" width="14" height="6" className="net-icon-stroke-rect" />
      </g>
    );
  }
  if (kind === 'wap') {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-11" y="-4" width="22" height="10" rx="3" className="net-icon-bg" />
        <path d="M-6 -7a8 8 0 0 1 12 0M-3 -4.5a4 4 0 0 1 6 0" className="net-icon-stroke" />
      </g>
    );
  }
  // PC monitor + stand
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-12" y="-10" width="24" height="15" rx="2" className="net-icon-bg" />
      <path d="M-5 8h10M0 5v3" className="net-icon-stroke" />
    </g>
  );
}

export function NetworkTopologyDemo() {
  const [scenario, setScenario] = useState<PingScenario>('wap-pc2');
  const current = PING_ROUTES[scenario];

  const isLinkActive = (a: string, b: string) =>
    current.activeLinks.includes(`${a}-${b}`) || current.activeLinks.includes(`${b}-${a}`);

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>INTERACTIVE · DHCP / DNS / VLAN TOPOLOGY</span>
        <span className={`demo-badge ${current.ok ? 'badge-ok' : 'badge-warn'}`}>
          {current.status}
        </span>
      </div>

      <div className="demo-tabs">
        {(Object.keys(PING_ROUTES) as PingScenario[]).map((key) => (
          <button
            key={key}
            className={`demo-tab mono ${scenario === key ? 'is-active' : ''}`}
            onClick={() => setScenario(key)}
          >
            {PING_ROUTES[key].label}
          </button>
        ))}
      </div>

      <div className="graph-svg-wrap">
        <svg viewBox="0 0 380 194" className="graph-svg" role="img" aria-label="Enterprise network topology diagram">
          {NET_LINKS.map(([a, b]) => {
            const p1 = NET_NODES[a];
            const p2 = NET_NODES[b];
            const active = isLinkActive(a, b);
            return (
              <line
                key={`${a}-${b}`}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                className={`g-edge ${active ? (current.ok ? 'is-active' : 'is-blocked') : ''}`}
              />
            );
          })}

          {Object.entries(NET_NODES).map(([id, n]) => (
            <g key={id}>
              <DeviceIcon kind={n.kind} x={n.x} y={n.y} />
              <text x={n.x} y={n.y + 22} textAnchor="middle" className="net-title mono">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 31} textAnchor="middle" className="net-sub mono">
                {n.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <p className="demo-note">{current.detail}</p>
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

/* -------------------------------------------------------------------------- */
/* 6. Quackify — Interactive EndlessLinkedList + ArrayDeque Music Queue       */
/* -------------------------------------------------------------------------- */

const EXTRA_SONGS = ['Sofia', 'Bags', 'Amoeba', 'Alewife', 'Juna', 'Sinking'];

export function QuackifyDemo() {
  const [playlist, setPlaylist] = useState<string[]>(['The Cure', "Don't Believe It", 'Hot in NY', 'Sofia']);
  const [playing, setPlaying] = useState(false);
  const [currIdx, setCurrIdx] = useState(0);
  const [undoStack, setUndoStack] = useState<string[][]>([]);
  const [redoStack, setRedoStack] = useState<string[][]>([]);
  const [customSong, setCustomSong] = useState('');

  const isPalindrome =
    playlist.length > 0 &&
    playlist.every((s, i) => s === playlist[playlist.length - 1 - i]);

  const mutate = (next: string[]) => {
    setUndoStack((u) => [...u, playlist]);
    setRedoStack([]);
    setPlaylist(next);
    setCurrIdx(0);
  };

  const handleAdd = () => {
    const candidate =
      customSong.trim() ||
      EXTRA_SONGS.find((s) => !playlist.includes(s)) ||
      `Track #${playlist.length + 1}`;
    mutate([candidate, ...playlist]);
    setCustomSong('');
  };

  const handleUndo = () => {
    if (undoStack.length === 0 || playing) return;
    const prev = undoStack[undoStack.length - 1];
    setRedoStack((r) => [...r, playlist]);
    setUndoStack((u) => u.slice(0, -1));
    setPlaylist(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0 || playing) return;
    const next = redoStack[redoStack.length - 1];
    setUndoStack((u) => [...u, playlist]);
    setRedoStack((r) => r.slice(0, -1));
    setPlaylist(next);
  };

  return (
    <div className="demo-box">
      <div className="demo-header mono">
        <span>INTERACTIVE · ENDLESSLL + ARRAYDEQUE</span>
        <span className={`demo-badge ${playing ? 'badge-ok' : 'badge-warn'}`}>
          {playing ? `PLAYING: ${playlist[currIdx]}` : `STOPPED · ${playlist.length} SONGS`}
        </span>
      </div>

      {/* Playback controls */}
      <div className="demo-tabs">
        <button
          className={`demo-tab mono ${playing ? 'is-active' : ''}`}
          disabled={playlist.length === 0}
          onClick={() => {
            if (!playing) {
              setCurrIdx(0);
              setPlaying(true);
            } else {
              setPlaying(false);
            }
          }}
        >
          {playing ? <Square size={11} /> : <Play size={11} />}
          {playing ? 'Stop' : 'Play'}
        </button>

        <button
          className="demo-tab mono"
          disabled={!playing || playlist.length === 0}
          onClick={() => setCurrIdx((i) => (i + 1) % playlist.length)}
        >
          <SkipForward size={11} /> Next (Wraps)
        </button>

        <button
          className="demo-tab mono"
          disabled={!playing || playlist.length === 0}
          onClick={() => setCurrIdx(Math.floor(Math.random() * playlist.length))}
        >
          <Shuffle size={11} /> Random
        </button>

        <button
          className="demo-tab mono"
          disabled={playing || playlist.length === 0}
          onClick={() => mutate([...playlist].reverse())}
          title={playing ? 'Stop playback to edit playlist' : 'O(1)-space in-place reverse'}
        >
          <ArrowLeftRight size={11} /> Reverse
        </button>

        <button
          className="demo-tab mono"
          disabled={playing || undoStack.length === 0}
          onClick={handleUndo}
        >
          <Undo2 size={11} /> Undo ({undoStack.length})
        </button>

        <button
          className="demo-tab mono"
          disabled={playing || redoStack.length === 0}
          onClick={handleRedo}
        >
          <Redo2 size={11} /> Redo ({redoStack.length})
        </button>
      </div>

      {/* Add song bar (disabled while playing, matching StaticQuackify spec) */}
      <div className="quack-add-row">
        <input
          type="text"
          className="quack-input mono"
          placeholder={playing ? 'Stop playback to add/edit songs…' : 'Song title (adds to top)…'}
          value={customSong}
          disabled={playing}
          onChange={(e) => setCustomSong(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !playing && handleAdd()}
        />
        <button className="demo-tab mono is-active" disabled={playing} onClick={handleAdd}>
          <Plus size={12} /> addSong()
        </button>
      </div>

      {/* Playlist nodes showing endless wrap */}
      <div className="quack-list">
        {playlist.map((song, idx) => {
          const isCurr = playing && idx === currIdx;
          return (
            <div key={`${song}-${idx}`} className={`quack-node ${isCurr ? 'is-curr' : ''}`}>
              <span className="mono quack-idx">{idx === 0 ? 'HEAD' : `#${idx}`}</span>
              <span className="quack-song">{song}</span>
              {!playing && (
                <button
                  className="quack-del"
                  onClick={() => mutate(playlist.filter((_, i) => i !== idx))}
                  aria-label={`Remove ${song}`}
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <p className="demo-note">
        isPalindrome(): <strong>{isPalindrome ? 'true' : 'false'}</strong> · Edits lock during
        playback and record into the ArrayDeque undo/redo stack.
      </p>
    </div>
  );
}
