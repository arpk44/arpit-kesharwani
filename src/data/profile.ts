export type TrackId = 'security' | 'systems' | 'ai';
export type ResumeLens = 'master' | 'compe' | 'cyber' | 'consulting';

export interface ExperienceItem {
  id: string;
  company: string;
  shortCode: string;
  role: string;
  location: string;
  dates: string;
  status?: 'incoming' | 'current';
  kind: 'work' | 'leadership';
  impact: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  refDes: string;
  title: string;
  subtitle: string;
  context: string;
  date: string;
  tracks: TrackId[];
  privateCoursework?: boolean;
  metrics: { label: string; value: string }[];
  stack: string[];
  overview: string;
  problem: string;
  architecture: string[];
  outcomes: string[];
  demoType?: 'fraud' | 'conveyor' | 'graph';
  diagramLabel: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface HobbyItem {
  id: string;
  title: string;
  tag: string;
  note: string;
}

export const PROFILE = {
  name: 'Arpit Kesharwani',
  shortName: 'Arpit',
  monogram: 'AK',
  location: 'Atlanta, GA',
  timezone: 'America/New_York',
  school: 'Georgia Institute of Technology',
  degree: 'B.S. in Computer Engineering',
  gpa: '3.8 / 4.0',
  gradDate: 'May 2028',
  concentrations: [
    'Cybersecurity',
    'Computer Hardware & Emerging Architecture (CHEA)',
  ],
  incomingBadge: 'Incoming @ IBM',
  headline: 'Building secure systems from silicon to strategy.',
  intro:
    "Georgia Tech Computer Engineering ('28) working across cybersecurity, low-level hardware/software systems, data analysis, and tech consulting. Off the clock: running, traveling, live music & raves, and Student Government.",
  focusAreas: [
    'Cybersecurity',
    'Computer Science',
    'Hardware / SW Systems (C · RISC-V · Embedded)',
    'Data Analysis',
    'Tech Consulting',
    'Student Gov',
  ],
  contact: {
    email: 'akesharwani3@gatech.edu',
    phone: '(410) 777-6246',
    phoneHref: 'tel:+14107776246',
    linkedin: 'https://www.linkedin.com/in/arpitkesharwani1',
    linkedinDisplay: 'linkedin.com/in/arpitkesharwani1',
    github: 'https://github.com/arpk44',
    githubDisplay: 'github.com/arpk44',
  },
  coursework: [
    'CS 1332 Data Structures & Algorithms',
    'ECE 2035 Programming Hardware/Software Systems (C, RISC-V assembly, memory, embedded real-time systems)',
    'Digital Design',
    'Circuit Analysis',
    'Linear Algebra',
    'Discrete Math',
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm',
    company: 'IBM',
    shortCode: 'IBM',
    role: 'Incoming — Details coming soon',
    location: 'United States',
    dates: 'Upcoming',
    status: 'incoming',
    kind: 'work',
    impact: 'Joining IBM next to work at the intersection of enterprise engineering and real-world client impact.',
    bullets: [
      'Accepted offer to join IBM (exact role title, team, and start term to be updated once finalized).',
    ],
    tags: ['Incoming', 'Enterprise Tech'],
  },
  {
    id: 'md-chamber',
    company: 'Maryland Chamber of Commerce',
    shortCode: 'MCC',
    role: 'Software Engineering & Consulting Intern',
    location: 'Annapolis, MD',
    dates: 'Jun – Aug 2026',
    kind: 'work',
    impact: 'Built a plain-English AI policy platform over 150+ economic metrics — cutting research time from hours to minutes.',
    bullets: [
      'Developed a full-stack natural language query tool (Python, Pandas, Streamlit, Gemini API) so legislators and Chamber staff can query economic and legislative data directly.',
      'Automated pipelines to clean and structure 150+ economic indicators across 9 competitiveness domains and ground Gemini responses in real data.',
      'Architected a normalized SQLite schema with URL canonicalization and a BeautifulSoup scraper to deduplicate and summarize 70+ web sources on ingest.',
      'Benchmarked peer states to deliver tax, workforce, and regulatory reform recommendations to Chamber leadership.',
    ],
    tags: ['Python', 'Pandas', 'Streamlit', 'Gemini API', 'SQLite'],
  },
  {
    id: 'secure-hw-lab',
    company: 'GT Secure Hardware Lab',
    shortCode: 'SHL',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Sep 2026 – Present',
    status: 'current',
    kind: 'work',
    impact: 'Designing synthesizable Verilog RTL for a security-oriented RISC-V arithmetic datapath targeting FPGA.',
    bullets: [
      'Developing Verilog RTL for a pseudorandom full adder (PRFA) with self-checking testbenches validating 32+ logic scenarios prior to integration.',
      'Integrating custom modules into a RISC-V microcontroller and validating system-level behavior via simulation and Intel Quartus synthesis, analyzing FPGA resource utilization tradeoffs.',
    ],
    tags: ['Verilog RTL', 'RISC-V', 'FPGA', 'Quartus'],
  },
  {
    id: 'sys-sec-lab',
    company: 'GT System Software & Security Lab',
    shortCode: 'SSSL',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Jan 2026 – Present',
    status: 'current',
    kind: 'work',
    impact: 'Authored 4 custom libFuzzer harnesses for libVLC and 15+ architecture diagrams for OSS-CRS.',
    bullets: [
      'Performed manual security review of 20+ libVLC source files and built 4 custom libFuzzer harnesses (URL parser, HTTP cookie parser, etc.) uncovering memory-safety and logic vulnerabilities.',
      'Engineered architecture documentation for OSS-CRS, an AI automated vulnerability-discovery framework, authoring 15+ UML diagrams across 8+ modules.',
    ],
    tags: ['libFuzzer', 'C / C++', 'OSS-CRS', 'UML'],
  },
  {
    id: 'sen-hester',
    company: "Senator Katie F. Hester's Office",
    shortCode: 'MGA',
    role: 'AI Research Intern & Consultant',
    location: 'Ellicott City, MD',
    dates: 'Jun – Aug 2024',
    kind: 'work',
    impact: 'Shaped AI cybersecurity and election-integrity recommendations supporting Maryland HB0184 & HB0145.',
    bullets: [
      'Evaluated emerging AI risks across cybersecurity, privacy, and deepfake threats, benchmarking multi-state regulation for Maryland AI governance bills.',
      'Translated complex technical risks into concise legislative briefs and strategic recommendations for policymakers.',
    ],
    tags: ['AI Policy', 'Risk', 'HB0184', 'HB0145'],
  },
  {
    id: 'first-gen-guide',
    company: '1st Generation Guide',
    shortCode: '1GG',
    role: 'Co-Founder',
    location: 'Remote',
    dates: 'Aug 2024 – Present',
    status: 'current',
    kind: 'leadership',
    impact: 'Mentored 15+ first-gen and low-income students into top public, private, and Ivy League universities.',
    bullets: [
      'Co-founded an equitable admissions initiative offering mentorship, essay editing, and application strategy at zero barrier to entry.',
    ],
    tags: ['Co-Founder', 'Mentorship', 'Impact'],
  },
  {
    id: 'gt-sga',
    company: 'Georgia Tech Student Government',
    shortCode: 'SGA',
    role: 'Member · SGA Accelerator',
    location: 'Atlanta, GA',
    dates: 'Sep 2025 – Present',
    status: 'current',
    kind: 'leadership',
    impact: 'Selected as 1 of 25 students; helped run fundraisers and flagship events serving 500+ students.',
    bullets: [
      'Supported 3+ fundraisers and coordinated programming, food, marketing, and logistics for Spring Final Stand (500+ Georgia Tech attendees).',
    ],
    tags: ['Student Gov', '500+ Students', 'Leadership'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'care-circle',
    refDes: '01',
    title: 'Care Circle',
    subtitle: '4-layer fraud-detection payments microservice for an older-adult voice assistant.',
    context: 'HackGT 13',
    date: 'Sep 2026',
    tracks: ['security', 'ai'],
    metrics: [
      { label: 'Scam Recall', value: '12 / 12' },
      { label: 'False Positives', value: '1 / 12' },
      { label: 'Eval Set', value: '24 scenarios' },
      { label: 'Layers', value: '4' },
    ],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Twilio'],
    diagramLabel: 'FRAUD ENGINE',
    overview:
      'Built at HackGT 13 as the payments and fraud-protection backend for a voice assistant protecting older adults from social-engineering scams.',
    problem:
      'Naive single-threshold blockers either miss nuanced scams or frustrate users by rejecting legitimate bills and groceries.',
    architecture: [
      'TypeScript + Fastify microservice backed by PostgreSQL for transactional state and relationship graphs.',
      'Layer 1 — Deterministic hard rules blocking known bad destinations and abnormal repeat velocity.',
      'Layer 2 — Scam-pattern classification catching urgency, coercion, and impersonation cues.',
      'Layer 3 — Personal spending baseline comparison flagging anomalous ticket sizes.',
      'Layer 4 — Family relationship signals verifying trusted recipients before auto-clearing.',
      'High-risk payments enter a held state and escalate to family review via Twilio.',
    ],
    outcomes: [
      'Caught 12/12 scam scenarios across a 24-scenario evaluation harness with just 1 false positive.',
    ],
    demoType: 'fraud',
  },
  {
    id: 'duckie-joes-factory',
    refDes: '02',
    title: "Duckie Joe's Factory",
    subtitle: 'Real-time C/FreeRTOS arcade game on ESP32 driving a 128×128 uLCD and speaker.',
    context: 'ECE 2035 · Coursework',
    date: 'Fall 2026',
    tracks: ['systems'],
    privateCoursework: true,
    metrics: [
      { label: 'Tick Rate', value: '40 ms / 25 FPS' },
      { label: 'Task Stack', value: '8 KB' },
      { label: 'Levels', value: '1 – 3' },
      { label: 'Target', value: 'ESP32 + uLCD' },
    ],
    stack: ['C', 'ESP32', 'FreeRTOS', 'uLCD-4DGL', 'gptimer'],
    diagramLabel: 'EMBEDDED / DLL',
    overview:
      'Built for ECE 2035 (Programming Hardware/Software Systems) — bridging C pointers, dynamic memory, peripheral I/O, and real-time FreeRTOS scheduling on an ESP32.',
    problem:
      'Serial-driven 128×128 uLCD screens flicker severely on naive full redraws, and embedded games must stay responsive without blocking hardware timers or leaking heap memory.',
    architecture: [
      'Dedicated FreeRTOS task (8192-byte stack) ticking every 40 ms with non-blocking gptimer speaker synthesis.',
      'Custom doubly linked list managing the wrapping conveyor belt loop with zero collisions and full round teardown cleanup.',
      'Dirty-tile partial LCD rendering that redraws only moved sprites and updated HUD text.',
      'Edge-detected nav switch and pushbutton controls, 3 speed levels, meltdown 2× speed events, order skips, and a 2× cash multiplier shop.',
    ],
    outcomes: [
      'Eliminated full-screen LCD flicker while integrating nav switch, 4 pushbuttons, LEDs, speaker, and display.',
    ],
    demoType: 'conveyor',
  },
  {
    id: 'waddleworks',
    refDes: '03',
    title: 'WaddleWorks Graph Engine',
    subtitle: 'Mutable graph library, 5 classic algorithms & multi-objective city router.',
    context: 'CS 1332 · Coursework',
    date: 'Fall 2026',
    tracks: ['systems'],
    privateCoursework: true,
    metrics: [
      { label: 'Algorithms', value: '5' },
      { label: 'Road/Wire Add', value: 'O(1)' },
      { label: 'Route Solver', value: 'O(|R| log |R|)' },
      { label: 'Grid Cost', value: 'MST Optimal' },
    ],
    stack: ['Java', 'Graphs', 'Union-Find', 'Priority Queue', 'JUnit'],
    diagramLabel: 'GRAPH / MST',
    overview:
      'Three-part data structures & algorithms project modeling a city’s road network and electrical grid with strict worst-case complexity bounds.',
    problem:
      'Real routing balances competing priorities — emergency hops, avoiding restricted intersections before travel time, and pruning redundant electrical wiring.',
    architecture: [
      'Mutable weighted undirected adjacency-list graph plus Union-Find (path compression + union by rank) with O(1) root-set tracking.',
      'Implemented BFS, recursive DFS, Dijkstra’s shortest path, Prim’s MST, and Kruskal’s MST.',
      'Multi-objective freight router (calculateRoute) minimizing avoided intersection types before breaking ties by duration in O(|R| log |R|).',
      'Optimal power-station selector (O(k |W| log |W|)) and Kruskal grid consolidation returning exact fraction of wire saved.',
    ],
    outcomes: [
      'Passed edge-case JUnit suites while meeting asymptotic runtime targets across every API method.',
    ],
    demoType: 'graph',
  },
  {
    id: 'eventide-ai',
    refDes: '04',
    title: 'Eventide AI',
    subtitle: 'Multimodal pipeline turning flyers, screenshots & videos into calendar invites.',
    context: 'Personal Project',
    date: 'Nov 2025',
    tracks: ['ai'],
    metrics: [
      { label: 'Input Types', value: '4+' },
      { label: 'APIs Chained', value: '4' },
      { label: 'Output', value: 'Calendar Event' },
      { label: 'Status', value: 'Shipped' },
    ],
    stack: ['TypeScript', 'Gemini Vision', 'Google Calendar API', 'Maps API'],
    diagramLabel: 'MULTIMODAL AI',
    overview:
      'Eliminates manual calendar entry by extracting structured event details from flyers, social media, short videos, webpages, and raw text.',
    problem:
      'Campus events bury dates, venues, and time zones inside noisy images and clips.',
    architecture: [
      'Gemini AI / Vision parses unstructured media into validated JSON event schemas.',
      'Google Maps and Time Zone APIs enrich venue coordinates and UTC offsets automatically.',
      'Google Calendar API writes clean, ready-to-share invites in one click.',
    ],
    outcomes: [
      'Automated end-to-end event creation across 4+ unstructured input formats.',
    ],
  },
  {
    id: 'discoberry',
    refDes: '05',
    title: 'The DiscoBerry',
    subtitle: 'Programmable Raspberry Pi GPIO LED controller with 5+ lighting modes.',
    context: 'Hardware Build',
    date: 'Nov 2025',
    tracks: ['systems'],
    metrics: [
      { label: 'Modes', value: '5+' },
      { label: 'Hardware', value: 'Raspberry Pi' },
      { label: 'Control', value: 'Python + GPIO' },
      { label: 'Build', value: 'Breadboard' },
    ],
    stack: ['Raspberry Pi', 'Python', 'GPIO', 'LEDs', 'Breadboard'],
    diagramLabel: 'GPIO BUILD',
    overview:
      'Hands-on hardware build pairing discrete breadboard LED circuits with a Python GPIO state machine.',
    problem:
      'Bridged pure software into physical electronics: safe resistor sizing, pin mapping, and real-time timing control.',
    architecture: [
      'Current-limited LED array wired across Raspberry Pi GPIO pins.',
      'Modular Python controller driving 5+ real-time lighting patterns and smooth transitions.',
    ],
    outcomes: [
      'Reliable multi-mode hardware lighting transitions and GPIO debugging experience.',
    ],
  },
  {
    id: 'enterprise-network',
    refDes: '06',
    title: 'Enterprise Network Architecture',
    subtitle: 'Segmented corporate topology with VLANs, static routing, ACLs & firewalls.',
    context: 'Security & Networking',
    date: 'Jan 2024',
    tracks: ['security'],
    metrics: [
      { label: 'Isolation', value: 'Multi-VLAN' },
      { label: 'Controls', value: 'Firewall + ACL' },
      { label: 'Routing', value: 'DHCP + Static' },
      { label: 'Inspection', value: 'Wireshark' },
    ],
    stack: ['Cisco Packet Tracer', 'Wireshark', 'VLANs', 'Linux VMs'],
    diagramLabel: 'NETWORK SEC',
    overview:
      'Simulated corporate IT environment modeling strict network segmentation across Linux/Windows VMs, routers, switches, WAPs, and servers.',
    problem:
      'Flat networks let a single compromised device move laterally across an entire org.',
    architecture: [
      'Multi-VLAN subnetting separating corporate, guest, and server traffic behind ACLs and firewall policies.',
      'Packet-level verification with Wireshark to validate least-privilege reachability.',
    ],
    outcomes: [
      'Enforced subnet isolation while maintaining authorized cross-segment services.',
    ],
  },
];

export const HOBBIES: HobbyItem[] = [
  {
    id: 'running',
    title: 'Running',
    tag: 'FITNESS',
    note: 'Morning miles and Midtown loops — my favorite reset between lab sessions and exams.',
  },
  {
    id: 'traveling',
    title: 'Traveling',
    tag: 'EXPLORING',
    note: 'Always down for a bridge hike, a new city, or a spontaneous weekend trip with friends.',
  },
  {
    id: 'music',
    title: 'Music, Concerts & Raves',
    tag: 'LIVE AUDIO',
    note: 'From stadium shows to late-night rave sets — big on playlists, bass, and live energy.',
  },
  {
    id: 'sga',
    title: 'Student Government',
    tag: 'CAMPUS',
    note: 'Active in GT SGA building fundraisers, policy initiatives, and 500+ student campus events.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'CCST Cybersecurity', issuer: 'Cisco' },
  { name: 'CCST Networking', issuer: 'Cisco' },
  { name: 'Cyber Security Consulting', issuer: 'PwC' },
  { name: 'Risk Analyst', issuer: 'Goldman Sachs' },
  { name: 'Prompt Engineering', issuer: 'Vista Equity Partners' },
];

export const SKILLS_GROUPS = [
  {
    label: 'Languages',
    items: ['C', 'Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Verilog', 'RISC-V Assembly', 'Bash'],
  },
  {
    label: 'Systems & Security',
    items: ['ESP32 / FreeRTOS', 'Quartus / FPGA', 'libFuzzer', 'Wireshark', 'Cisco Packet Tracer', 'Linux', 'VLANs'],
  },
  {
    label: 'Data, AI & Web',
    items: ['Fastify', 'PostgreSQL', 'SQLite', 'Pandas', 'Streamlit', 'BeautifulSoup', 'Gemini API', 'Twilio', 'Git'],
  },
];

export const RESUME_TRACKS: Record<
  ResumeLens,
  {
    label: string;
    subtitle: string;
    summary: string;
    experienceOrder: string[];
    projectOrder: string[];
  }
> = {
  master: {
    label: 'Master',
    subtitle: 'Balanced 1-page overview across engineering, security & leadership',
    summary:
      'Computer Engineering @ Georgia Tech (3.8 GPA, Incoming @ IBM) building across cybersecurity, embedded hardware/software systems, data analysis, and tech consulting.',
    experienceOrder: ['ibm', 'md-chamber', 'secure-hw-lab', 'sys-sec-lab', 'sen-hester'],
    projectOrder: ['care-circle', 'duckie-joes-factory', 'waddleworks'],
  },
  compe: {
    label: 'Hardware & SWE',
    subtitle: 'Tailored for Tesla, Google, embedded firmware & systems roles',
    summary:
      'Systems engineer focused on Verilog RTL, RISC-V security verification, C/FreeRTOS embedded firmware (ESP32), and graph algorithms.',
    experienceOrder: ['ibm', 'secure-hw-lab', 'sys-sec-lab', 'md-chamber'],
    projectOrder: ['duckie-joes-factory', 'waddleworks', 'discoberry'],
  },
  cyber: {
    label: 'Cybersecurity',
    subtitle: 'Tailored for Cisco, AppSec & vulnerability research roles',
    summary:
      'Security researcher experienced in libFuzzer harness authoring, hardware security datapaths, fraud engines, and segmented VLAN/firewall networks.',
    experienceOrder: ['ibm', 'sys-sec-lab', 'secure-hw-lab', 'sen-hester', 'md-chamber'],
    projectOrder: ['care-circle', 'enterprise-network', 'duckie-joes-factory'],
  },
  consulting: {
    label: 'Tech Consulting',
    subtitle: 'Tailored for McKinsey, tech strategy & data analytics roles',
    summary:
      'Technically fluent consultant blending full-stack delivery, 150+ metric economic benchmarking, AI governance policy (HB0184/HB0145), and SGA/1st Gen leadership.',
    experienceOrder: ['ibm', 'md-chamber', 'sen-hester', 'sys-sec-lab'],
    projectOrder: ['eventide-ai', 'care-circle', 'waddleworks'],
  },
};
