export type TrackId = 'hardware' | 'security' | 'ai' | 'algorithms';
export type ResumeLens = 'master' | 'compe' | 'cyber' | 'consulting';

export interface ExperienceItem {
  id: string;
  company: string;
  shortCode: string;
  role: string;
  location: string;
  dates: string;
  status?: 'incoming' | 'current';
  tracks: TrackId[];
  summary: string;
  bullets: string[];
  tags: string[];
  relatedProjectIds?: string[];
  links?: { label: string; href: string }[];
}

export interface ProjectItem {
  id: string;
  refDes: string; // Nod to Brandon Luo's schematic designators (e.g., U1..U6)
  title: string;
  subtitle: string;
  context: string;
  date: string;
  tracks: TrackId[];
  featured: boolean;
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

export interface LeadershipItem {
  id: string;
  org: string;
  role: string;
  dates: string;
  highlight: string;
  bullets: string[];
  tags: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  category: 'Security' | 'Networking' | 'Finance & Risk' | 'AI';
}

export interface InterestCard {
  id: string;
  label: string;
  index: string;
  description: string;
  detail: string;
}

export const PROFILE = {
  name: 'Arpit Kesharwani',
  firstName: 'Arpit',
  handle: '~/arpit_kesharwani_',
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
  tagline: 'Building across silicon, security, and policy.',
  intro:
    'Computer Engineering student at Georgia Tech working where low-level systems, hardware verification, and AI strategy meet real-world impact.',
  aboutParagraphs: [
    'I grew up fascinated by both how machines actually execute at the transistor and packet level and how policy decisions shape the technology people depend on. That split curiosity brought me to Georgia Tech for Computer Engineering — concentrating in Cybersecurity and Computer Hardware & Emerging Architecture.',
    'One afternoon I am writing synthesizable Verilog RTL for a security-oriented RISC-V datapath or fuzzing C parsers in libVLC; the next I am turning 150+ economic competitiveness metrics into an AI policy platform for legislators or mentoring first-generation students through college admissions.',
    'Outside the lab and IDE, you can find me running through Midtown, keeping up with government and politics, digging through music playlists, or planning the next trip.',
  ],
  contact: {
    email: 'akesharwani3@gatech.edu',
    phone: '(410) 777-6246',
    phoneHref: 'tel:+14107776246',
    linkedin: 'https://www.linkedin.com/in/arpitkesharwani1',
    linkedinDisplay: 'linkedin.com/in/arpitkesharwani1',
  },
  coursework: [
    'Data Structures & Algorithms (CS 1332)',
    'Programming Hardware/Software Systems (ECE 2035)',
    'Digital Design',
    'Circuit Analysis',
    'Object-Oriented Programming',
    'Discrete Mathematics',
    'Linear Algebra',
    'Differential Equations',
    'Physics I & II (E&M)',
  ],
  campusClubs: [
    'Undergraduate Consulting Club @ GT',
    'Georgia Tech Student Government Association',
    'Big Data Big Impact',
  ],
};

export const TOPOLOGY_LAYERS: {
  id: TrackId;
  code: string;
  label: string;
  sublabel: string;
  node: string;
  highlights: string[];
  targetSection: string;
}[] = [
  {
    id: 'hardware',
    code: 'L1',
    label: 'Silicon & Embedded',
    sublabel: 'Verilog RTL · RISC-V · FPGA · ESP32/C',
    node: 'U1',
    highlights: ['Secure HW Lab', "Duckie Joe's", 'DiscoBerry'],
    targetSection: 'projects',
  },
  {
    id: 'security',
    code: 'L2',
    label: 'Security & Verification',
    sublabel: 'libFuzzer · OSS-CRS · Fraud Engines · VLANs',
    node: 'U2',
    highlights: ['Sys Security Lab', 'Care Circle', 'Net Infra'],
    targetSection: 'experience',
  },
  {
    id: 'algorithms',
    code: 'L3',
    label: 'Systems & Algorithms',
    sublabel: 'Graphs · Union-Find · Dijkstra · MST',
    node: 'U3',
    highlights: ['WaddleWorks', 'SQLite Schema', 'FreeRTOS'],
    targetSection: 'projects',
  },
  {
    id: 'ai',
    code: 'L4',
    label: 'AI, Data & Policy',
    sublabel: 'Gemini API · RAG · Policy Research · Consulting',
    node: 'U4',
    highlights: ['MD Chamber', 'Sen. Hester', 'Eventide AI'],
    targetSection: 'experience',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm',
    company: 'IBM',
    shortCode: 'IBM',
    role: 'Incoming — Role details updating soon',
    location: 'United States',
    dates: 'Upcoming',
    status: 'incoming',
    tracks: ['hardware', 'security', 'ai', 'algorithms'],
    summary:
      'Joining IBM next — excited to build at the intersection of enterprise systems, engineering, and real-world client impact.',
    bullets: [
      'Accepted offer to join IBM (exact role title, team, and start term to be added once finalized).',
    ],
    tags: ['Incoming', 'Enterprise Tech'],
  },
  {
    id: 'md-chamber',
    company: 'Maryland Chamber of Commerce',
    shortCode: 'MCC',
    role: 'Software Engineering & Consulting Intern',
    location: 'Annapolis, MD',
    dates: 'Jun 2026 — Aug 2026',
    tracks: ['ai', 'algorithms'],
    summary:
      'Built an AI-powered legislative and economic intelligence platform so Chamber leadership and lawmakers could query statewide competitiveness data in plain English.',
    bullets: [
      'Developed a full-stack natural language query tool (Python, Pandas, Streamlit, Gemini API) enabling legislators and staff to query legislative and economic data in plain English, cutting research time from hours to minutes.',
      'Designed automated data pipelines to ingest, clean, and structure 150+ economic metrics across 9 competitiveness domains, engineering retrieval logic grounded directly in the underlying dataset.',
      'Architected a normalized SQLite schema with URL canonicalization and unique constraints to deduplicate scraped records, and built a BeautifulSoup scraper to auto-summarize and catalog 70+ web sources on ingest.',
      'Delivered strategic recommendations on tax policy, workforce development, and regulatory reform benchmarked against peer states.',
    ],
    tags: ['Python', 'Pandas', 'Streamlit', 'Gemini API', 'SQLite', 'BeautifulSoup'],
  },
  {
    id: 'secure-hw-lab',
    company: 'GT Secure Hardware Lab',
    shortCode: 'SHL',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Sep 2026 — Present',
    status: 'current',
    tracks: ['hardware', 'security'],
    summary:
      'Designing and verifying security-oriented arithmetic hardware in Verilog RTL for a RISC-V microcontroller targeting FPGA deployment.',
    bullets: [
      'Developing synthesizable Verilog RTL for a pseudorandom full adder (PRFA), a security-oriented arithmetic datapath for a RISC-V system, paired with self-checking testbenches verifying correctness across 32+ logic scenarios.',
      'Integrating custom RTL modules into a RISC-V microcontroller and validating system-level behavior via simulation and Intel Quartus synthesis, analyzing truth-table resource utilization and FPGA optimization tradeoffs.',
      'Collaborating across a cross-functional research team to apply hypothesis-driven verification methodologies and uncover edge-case failures prior to system integration.',
    ],
    tags: ['Verilog RTL', 'RISC-V', 'Quartus', 'FPGA', 'Hardware Verification'],
  },
  {
    id: 'sys-sec-lab',
    company: 'GT System Software & Security Lab',
    shortCode: 'SSSL',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Jan 2026 — Present',
    status: 'current',
    tracks: ['security', 'ai'],
    summary:
      'Contributing architecture documentation to OSS-CRS (an AI vulnerability-discovery framework) and building custom fuzzing harnesses to uncover memory-safety bugs in libVLC.',
    bullets: [
      'Engineered architecture documentation for OSS-CRS, an AI cybersecurity framework for automated vulnerability discovery, authoring 15+ UML diagrams across 8+ modules (Builder Sidecar, LiteLLM Proxy, etc.) to accelerate developer onboarding.',
      'Performed manual security review across 20+ libVLC source files and authored 4 custom libFuzzer harnesses (including URL parser and HTTP cookie parser targets) transforming raw byte mutations into structured parser inputs.',
      'Uncovered memory-safety and logic vulnerabilities through coverage-guided fuzzing and systematic input-boundary analysis.',
    ],
    tags: ['libFuzzer', 'C / C++', 'OSS-CRS', 'UML', 'Vulnerability Research'],
  },
  {
    id: 'sen-hester',
    company: "Senator Katie F. Hester's Office",
    shortCode: 'MGA',
    role: 'AI Research Intern & Consultant',
    location: 'Ellicott City, MD',
    dates: 'Jun 2024 — Aug 2024',
    tracks: ['ai', 'security'],
    summary:
      'Translated emerging AI cybersecurity, privacy, and election-integrity risks into legislative briefs supporting Maryland AI governance bills.',
    bullets: [
      'Evaluated emerging AI risks across cybersecurity, privacy, and election integrity, benchmarking multi-state policy approaches to inform AI governance frameworks supporting Maryland HB0184 and HB0145.',
      'Synthesized research on AI regulation, misinformation, and deepfake threats into concise policy briefs and actionable recommendations for lawmakers and public-sector stakeholders.',
    ],
    tags: ['AI Policy', 'Cybersecurity Risk', 'HB0184', 'HB0145', 'Stakeholder Briefs'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'care-circle',
    refDes: 'U1',
    title: 'Care Circle',
    subtitle: 'Fraud-resilient payments microservice for an older-adult voice assistant',
    context: 'HackGT 13',
    date: 'Sep 2026',
    tracks: ['security', 'ai', 'algorithms'],
    featured: true,
    metrics: [
      { label: 'Scam Recall', value: '12 / 12' },
      { label: 'False Positives', value: '1 / 12' },
      { label: 'Eval Scenarios', value: '24' },
      { label: 'Defense Layers', value: '4' },
    ],
    stack: ['TypeScript', 'Fastify', 'PostgreSQL', 'Twilio'],
    diagramLabel: '4-LAYER RISK PIPELINE',
    overview:
      'Built at HackGT 13 as the payments and fraud-protection backend for a voice assistant designed to help older adults safely manage everyday purchases and requests.',
    problem:
      'Older adults face disproportionate risk from social-engineering scams, urgent fake bills, and impersonated relatives. Naive single-threshold blockers either miss nuanced scams or annoy users by rejecting legitimate payments.',
    architecture: [
      'TypeScript + Fastify microservice backed by PostgreSQL for transactional state, spending history, and relationship graphs.',
      'Layer 1 — Deterministic hard rules catching known blocklisted destinations, impossible amounts, and unverified rapid repeats.',
      'Layer 2 — Scam-pattern classification flagging urgency language, gift-card/wire idioms, and social-engineering scripts.',
      'Layer 3 — Personal spending baseline comparison detecting anomalous ticket sizes relative to each user’s history.',
      'Layer 4 — Family relationship signals verifying whether the recipient is a trusted contact before auto-clearing.',
      'High-risk payments enter a held state for family review via Twilio escalation rather than executing blindly.',
    ],
    outcomes: [
      'Detected 12 of 12 simulated scam scenarios across a 24-scenario evaluation harness.',
      'Maintained just 1 false positive on legitimate transactions, preserving day-to-day usability.',
      'Cleanly separated scoring logic from payment execution so suspicious transfers fail closed.',
    ],
    demoType: 'fraud',
  },
  {
    id: 'duckie-joes-factory',
    refDes: 'U2',
    title: "Duckie Joe's Factory",
    subtitle: 'Real-time embedded arcade game on ESP32, FreeRTOS & 128×128 uLCD',
    context: 'ECE 2035 · Coursework',
    date: 'Fall 2026',
    tracks: ['hardware', 'algorithms'],
    featured: true,
    privateCoursework: true,
    metrics: [
      { label: 'Frame Tick', value: '40 ms (25 FPS)' },
      { label: 'Task Stack', value: '8 KB' },
      { label: 'Levels', value: '1 — 3' },
      { label: 'Hardware Bus', value: 'ESP32 + uLCD' },
    ],
    stack: ['C', 'ESP32', 'FreeRTOS', 'ESP-IDF', 'uLCD-4DGL', 'gptimer'],
    diagramLabel: 'EMBEDDED LOOP / DLL BELT',
    overview:
      'An embedded factory-sorting arcade game engineered in C for ESP32 under FreeRTOS. You pilot Duckie Joe around a moving conveyor belt, picking up Gears, Springs, and Bolts to fill shifting box orders before the belt jams.',
    problem:
      'Serial-driven 128×128 uLCD displays flicker badly if redrawn naively, while deterministic real-time gameplay needs debounced hardware inputs, safe dynamic memory cleanup, and responsive audio without blocking the frame loop.',
    architecture: [
      'Dedicated FreeRTOS game task (8192-byte stack) ticking every 40 ms with non-blocking gptimer-backed audio synthesis (sing / fixSound frame decay).',
      'Conveyor belt loop modeled as a custom doubly linked list holding wrapping part positions (0 to BELT_LEN - 1), guaranteeing collision-free advance and clean memory teardown between rounds.',
      'Dirty-tile partial LCD rendering that erases only moved sprites and updated HUD segments instead of clearing the whole display.',
      'Edge-detected button controls for pick/deliver/swap, drop or limited order-skip (3 per round), pause toggle, and an in-game store (2× cash multiplier boost and targeted part ordering).',
      'Escalating game feel: 3 speed levels, random "meltdown" events that temporarily halve step intervals, randomized box relocation on delivery, win screen (20 pts), and persistent session high score.',
    ],
    outcomes: [
      'Eliminated full-screen LCD flicker on slow serial redraws through targeted tile invalidation.',
      'Shipped full hardware-in-the-loop game loop integrating nav switch, 4 pushbuttons, RGB LED driver, speaker, and uLCD graphics.',
    ],
    demoType: 'conveyor',
  },
  {
    id: 'waddleworks',
    refDes: 'U3',
    title: 'WaddleWorks Graph Engine',
    subtitle: 'Mutable graph library, classic algorithms & city-planning optimizer',
    context: 'CS 1332 · Coursework',
    date: 'Fall 2026',
    tracks: ['algorithms'],
    featured: true,
    privateCoursework: true,
    metrics: [
      { label: 'Core Algorithms', value: '5' },
      { label: 'Road/Wire Add', value: 'O(1)' },
      { label: 'Route Solver', value: 'O(|R| log |R|)' },
      { label: 'Grid Savings', value: 'MST Optimal' },
    ],
    stack: ['Java', 'Graphs', 'Union-Find', 'Priority Queue', 'JUnit'],
    diagramLabel: 'GRAPH / MST TOPOLOGY',
    overview:
      'A three-part data structures and algorithms system modeling a city’s road network and electrical grid: mutable adjacency-list graphs, five classic graph algorithms, and constrained city-planning queries.',
    problem:
      'Real urban infrastructure queries rarely boil down to a single unweighted traversal — emergency responders need minimum hops, freight drivers want to minimize avoided intersection types before travel time, and utilities need minimum-cost spanning grids.',
    architecture: [
      'Part 1 — Mutable SWU (Simple, Weighted, Undirected) adjacency-list graph with strict edge-case validation and an enhanced Disjoint Set (path compression + union by rank) supporting O(1) root-set tracking.',
      'Part 2 — Implemented BFS, recursive DFS, Dijkstra’s shortest path, Prim’s MST, and Kruskal’s MST with deterministic tie-breaking and disconnected-graph handling.',
      'Part 3 — WaddleWorks application layer coupling Road and Grid graphs: O(1) neighborhood-count tracking, O(|R|+|I|) degree-range filtering, and minimum-hop EMT routing (getMinBetween).',
      'Multi-objective freight router (calculateRoute) prioritizing fewest avoided intersection types (e.g., tunnels/roundabouts) with travel duration as tiebreaker in O(|R| log |R|).',
      'Utility planners: most-central power-station candidate selector in O(k |W| log |W|) and Kruskal-backed wire consolidation (consolidateGrid) returning the exact fraction of excess wiring removed.',
    ],
    outcomes: [
      'Verified edge cases across mutable graph, disjoint set, algorithm, and WaddleWorks JUnit test suites.',
      'Strict adherence to worst-case asymptotic bounds across every public API method.',
    ],
    demoType: 'graph',
  },
  {
    id: 'eventide-ai',
    refDes: 'U4',
    title: 'Eventide AI',
    subtitle: 'Multimodal event-ingestion pipeline turning flyers & videos into calendar events',
    context: 'Personal Project',
    date: 'Nov 2025',
    tracks: ['ai'],
    featured: true,
    metrics: [
      { label: 'Input Modes', value: '4+' },
      { label: 'APIs Chained', value: '4' },
      { label: 'Schema', value: 'Structured JSON' },
      { label: 'Status', value: 'Shipped' },
    ],
    stack: ['TypeScript', 'JavaScript', 'Gemini Vision', 'Google Calendar API', 'Maps API'],
    diagramLabel: 'MULTIMODAL INGEST FLOW',
    overview:
      'A multimodal AI tool that eliminates manual calendar entry by extracting structured event metadata from flyers, social media screenshots, short videos, webpages, and free-form text.',
    problem:
      'Campus events, club flyers, and Instagram posts bury dates, locations, and time zones inside noisy images or video frames — turning a 2-second discovery into tedious copy-pasting.',
    architecture: [
      'Multimodal ingestion pipeline powered by Gemini AI and Gemini Vision to parse raw media into validated event payloads.',
      'Enrichment stage chaining Google Maps and Google Time Zone APIs to resolve venue coordinates, canonical addresses, and accurate UTC offsets.',
      'One-click scheduling directly into Google Calendar via OAuth-backed API integration with documented end-to-end architecture diagrams.',
    ],
    outcomes: [
      'Automated end-to-end extraction from unstructured flyers, videos, and links into ready-to-save calendar invites.',
      'Clean modular pipeline separating vision parsing, geo/timezone enrichment, and calendar sync.',
    ],
  },
  {
    id: 'discoberry',
    refDes: 'U5',
    title: 'The DiscoBerry',
    subtitle: 'Programmable Raspberry Pi GPIO LED lighting controller',
    context: 'Hardware Build',
    date: 'Nov 2025',
    tracks: ['hardware'],
    featured: false,
    metrics: [
      { label: 'Lighting Modes', value: '5+' },
      { label: 'Platform', value: 'Raspberry Pi' },
      { label: 'Interface', value: 'GPIO + Breadboard' },
      { label: 'Language', value: 'Python' },
    ],
    stack: ['Raspberry Pi', 'Python', 'GPIO', 'LEDs', 'Breadboard'],
    diagramLabel: 'GPIO SIGNAL SCHEMATIC',
    overview:
      'An interactive hardware lighting controller built on a Raspberry Pi breadboard rig using discrete LEDs, current-limiting resistors, and Python GPIO control software.',
    problem:
      'Built as a hands-on bridge from pure software into physical electronics — wiring safe circuits, debugging timing glitches, and creating responsive lighting states.',
    architecture: [
      'Breadboarded LED array with calculated resistor values mapped across dedicated Raspberry Pi GPIO pins.',
      'Python state machine orchestrating 5+ customizable real-time lighting modes and smooth transition timing.',
    ],
    outcomes: [
      'Reliable multi-mode hardware lighting transitions with clean physical wiring and GPIO debugging.',
    ],
  },
  {
    id: 'enterprise-network',
    refDes: 'U6',
    title: 'Enterprise Network Architecture',
    subtitle: 'Multi-segment corporate network with VLAN isolation & firewall policies',
    context: 'Security & Networking',
    date: 'Jan 2024',
    tracks: ['security'],
    featured: false,
    metrics: [
      { label: 'Segmentation', value: 'Multi-VLAN' },
      { label: 'Controls', value: 'Firewall + ACLs' },
      { label: 'Routing', value: 'DHCP + Static' },
      { label: 'Analysis', value: 'Wireshark' },
    ],
    stack: ['Cisco Packet Tracer', 'Wireshark', 'VLANs', 'Linux / Windows VMs', 'Firewalls'],
    diagramLabel: 'CORPORATE TOPOLOGY',
    overview:
      'A simulated enterprise IT security environment combining Linux/Windows virtual machines, routers, switches, wireless access points, and dedicated servers.',
    problem:
      'Flat networks turn a single compromised workstation into an organization-wide breach. This lab modeled strict segmentation and controlled inter-VLAN communication.',
    architecture: [
      'Segmented VLAN topology isolating corporate, guest, and server subnets behind configured router/switch ACLs.',
      'DHCP pools, static routing tables, and firewall policies enabling least-privilege end-to-end traffic.',
      'Packet-level inspection with Wireshark to verify isolation rules and troubleshoot routing paths.',
    ],
    outcomes: [
      'Verified strict subnet isolation while preserving authorized cross-segment services.',
    ],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'first-gen-guide',
    org: '1st Generation Guide',
    role: 'Co-Founder',
    dates: 'Aug 2024 — Present',
    highlight: '15+ students mentored',
    bullets: [
      'Recognized limited access to personalized college counseling for first-generation, international, and low-income students; launched an initiative providing equitable mentorship, essay feedback, and application strategy.',
      'Advised 15+ students end-to-end on admissions positioning, supporting acceptances to top-tier public, private, and Ivy League universities.',
    ],
    tags: ['Co-Founder', 'Mentorship', 'Social Impact'],
  },
  {
    id: 'gt-sga',
    org: 'Georgia Tech Student Government Association',
    role: 'Member · SGA Accelerator',
    dates: 'Sep 2025 — Present',
    highlight: '1 of 25 selected · 500+ attendees',
    bullets: [
      'Selected as 1 of 25 students to join an SGA accelerator, supporting 3+ fundraisers and campus-wide programming serving 500+ Georgia Tech students.',
      'Formulated logistics across food, marketing, games, and wellness activities for Spring Final Stand with 500+ student attendees.',
    ],
    tags: ['Campus Leadership', 'Event Strategy', 'Fundraising'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: 'CCST Cybersecurity',
    issuer: 'Cisco',
    category: 'Security',
  },
  {
    name: 'CCST Networking',
    issuer: 'Cisco',
    category: 'Networking',
  },
  {
    name: 'Cyber Security Consulting Certificate',
    issuer: 'PwC',
    category: 'Security',
  },
  {
    name: 'Risk Analyst Certificate',
    issuer: 'Goldman Sachs',
    category: 'Finance & Risk',
  },
  {
    name: 'Prompt Engineering Certificate',
    issuer: 'Vista Equity Partners',
    category: 'AI',
  },
];

export const SKILLS_GROUPS = [
  {
    label: 'Languages',
    items: [
      'C',
      'Python',
      'Java',
      'TypeScript',
      'JavaScript',
      'SQL',
      'Verilog',
      'RISC-V Assembly',
      'HTML/CSS',
      'Bash',
      'PowerShell',
    ],
  },
  {
    label: 'Hardware & Security',
    items: [
      'ESP32 / ESP-IDF',
      'FreeRTOS',
      'Quartus / FPGA',
      'Raspberry Pi GPIO',
      'libFuzzer',
      'Wireshark',
      'Cisco Packet Tracer',
      'Linux',
      'VLANs & ACLs',
    ],
  },
  {
    label: 'Software, Data & AI',
    items: [
      'Fastify',
      'PostgreSQL',
      'SQLite',
      'Pandas',
      'Streamlit',
      'BeautifulSoup',
      'Gemini API / Vision',
      'Twilio',
      'Google Cloud APIs',
      'UML & Git',
    ],
  },
  {
    label: 'Strategy & Policy',
    items: [
      'AI Governance',
      'Risk Assessment',
      'Economic Benchmarking',
      'Policy Briefs',
      'Executive Presentations',
    ],
  },
];

export const INTERESTS: InterestCard[] = [
  {
    id: 'running',
    label: 'Running',
    index: '01',
    description: 'Best way to reset between lab sessions — clearing my head on Midtown loops and chasing better splits.',
    detail: 'Morning miles · Atlanta',
  },
  {
    id: 'policy',
    label: 'Government & Politics',
    index: '02',
    description: 'Obsessed with how laws, incentives, and emerging tech collide — from Maryland state AI bills to campus governance.',
    detail: 'AI regulation · Civic tech',
  },
  {
    id: 'music',
    label: 'Music',
    index: '03',
    description: 'Always curating playlists for late-night debugging, long runs, and road trips.',
    detail: 'Playlists · Live shows',
  },
  {
    id: 'travel',
    label: 'Traveling',
    index: '04',
    description: 'Collecting cities, local coffee spots, and new perspectives whenever a break opens up.',
    detail: 'Exploring · Photography',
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
    includeLeadership: boolean;
    skillHighlight: string;
  }
> = {
  master: {
    label: 'Master (1-Page)',
    subtitle: 'Balanced across Hardware, Security, Software & Leadership',
    summary:
      'Computer Engineering @ Georgia Tech (3.8 GPA, Incoming @ IBM) building across RISC-V hardware security, fuzzing, full-stack AI systems, and tech policy.',
    experienceOrder: ['ibm', 'md-chamber', 'secure-hw-lab', 'sys-sec-lab', 'sen-hester'],
    projectOrder: ['care-circle', 'duckie-joes-factory', 'waddleworks'],
    includeLeadership: true,
    skillHighlight: 'All Core Stacks',
  },
  compe: {
    label: 'CompE & Hardware',
    subtitle: 'Tailored for RTL, FPGA, Firmware & Embedded SWE',
    summary:
      'Hardware/software engineer focused on Verilog RTL, RISC-V security verification, FreeRTOS/ESP32 embedded C, and algorithmic systems.',
    experienceOrder: ['ibm', 'secure-hw-lab', 'sys-sec-lab', 'md-chamber'],
    projectOrder: ['duckie-joes-factory', 'waddleworks', 'discoberry'],
    includeLeadership: true,
    skillHighlight: 'Verilog · C · FreeRTOS · Quartus',
  },
  cyber: {
    label: 'Cybersecurity',
    subtitle: 'Tailored for AppSec, Vulnerability Research & Security Eng',
    summary:
      'Cybersecurity-focused researcher experienced in libFuzzer harness authoring, hardware security datapaths, fraud detection engines, and VLAN/firewall isolation.',
    experienceOrder: ['ibm', 'sys-sec-lab', 'secure-hw-lab', 'sen-hester', 'md-chamber'],
    projectOrder: ['care-circle', 'enterprise-network', 'duckie-joes-factory'],
    includeLeadership: true,
    skillHighlight: 'libFuzzer · OSS-CRS · CCST · Wireshark',
  },
  consulting: {
    label: 'Tech Consulting',
    subtitle: 'Tailored for Tech Strategy, Data Analytics & AI Advisory',
    summary:
      'Technically fluent consultant blending software delivery, 150+ metric economic benchmarking, AI governance policy (HB0184/HB0145), and campus leadership.',
    experienceOrder: ['ibm', 'md-chamber', 'sen-hester', 'sys-sec-lab'],
    projectOrder: ['eventide-ai', 'care-circle', 'waddleworks'],
    includeLeadership: true,
    skillHighlight: 'AI Strategy · SQL/Pandas · Policy · Leadership',
  },
};
