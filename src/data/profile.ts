export type TrackId = 'security' | 'systems' | 'ai';

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  dates: string;
  kind: 'work' | 'leadership';
  impact: string;
  bullets: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  context: string;
  date: string;
  tracks: TrackId[];
  metrics: { label: string; value: string }[];
  stack: string[];
  overview: string;
  problem: string;
  architecture: string[];
  outcomes: string[];
  demoType?: 'fraud' | 'conveyor' | 'eventide' | 'discoberry' | 'network' | 'quackify';
  diagramLabel: string;
  devpostUrl?: string;
  youtubeId?: string;
  youtubeIsShort?: boolean;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export const PROFILE = {
  name: 'Arpit Kesharwani',
  monogram: 'AK',
  location: 'Atlanta, GA',
  timezone: 'America/New_York',
  school: 'Georgia Tech',
  gradDate: 'May 2028',
  italicTagline: 'security, hardware, and everything in between.',
  shortBio: "Computer Engineering @ Georgia Tech '28 · Incoming Spring 2026 Co-Op @ IBM",
  resumePdfPath: 'resume/Arpit_Kesharwani_Resume.pdf',
  contact: {
    email: 'akesharwani3@gatech.edu',
    phone: '(410) 777-6246',
    phoneHref: 'tel:+14107776246',
    linkedin: 'https://www.linkedin.com/in/arpitkesharwani1',
    linkedinDisplay: 'linkedin.com/in/arpitkesharwani1',
    github: 'https://github.com/arpk44',
    githubDisplay: 'github.com/arpk44',
  },
  favoriteArtists: [
    {
      name: 'Olivia Rodrigo',
      image:
        'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b9/92/51/b9925128-dac6-2cef-5674-d5ebbe1a4e83/26UMGIM75556.rgb.jpg/200x200bb.jpg',
    },
    {
      name: 'Malcolm Todd',
      image:
        'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e4/67/a8/e467a893-a409-5cdf-ab04-07ed36498c8f/196871385459.jpg/200x200bb.jpg',
    },
    {
      name: 'John Summit',
      image:
        'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/2a/b9/3e2ab937-0ea6-c02b-3c57-afe28f9aa2a2/198704984693_Cover.jpg/200x200bb.jpg',
    },
  ],
  topSongs2026: [
    {
      rank: '01',
      title: 'The Cure',
      artist: 'Olivia Rodrigo',
      cover:
        'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b9/92/51/b9925128-dac6-2cef-5674-d5ebbe1a4e83/26UMGIM75556.rgb.jpg/200x200bb.jpg',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/fe/10/4b/fe104b51-350e-0d09-1293-e8b1bb35c4a0/mzaf_12526264002329817464.plus.aac.p.m4a',
      spotifyUrl: 'https://open.spotify.com/search/The%20Cure%20Olivia%20Rodrigo',
    },
    {
      rank: '02',
      title: "Don't Believe It",
      artist: 'John Summit',
      cover:
        'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/3e/2a/b9/3e2ab937-0ea6-c02b-3c57-afe28f9aa2a2/198704984693_Cover.jpg/200x200bb.jpg',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/4b/a7/02/4ba702ac-51be-c305-7e53-9d77140a28c4/mzaf_6853509847168773396.plus.aac.p.m4a',
      spotifyUrl: 'https://open.spotify.com/search/Dont%20Believe%20It%20John%20Summit',
    },
    {
      rank: '03',
      title: 'Hot in NY',
      artist: 'Malcolm Todd',
      cover:
        'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/e4/67/a8/e467a893-a409-5cdf-ab04-07ed36498c8f/196871385459.jpg/200x200bb.jpg',
      previewUrl:
        'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/82/de/0d/82de0d33-922b-1323-4c68-60ec0d8440ab/mzaf_15235344845514241919.plus.aac.p.m4a',
      spotifyUrl: 'https://open.spotify.com/search/Hot%20in%20NY%20Malcolm%20Todd',
    },
  ],
  concertsSeen: [
    'Sombr',
    'Joshua Bassett',
    'Daniel Caesar',
    'Lil Mosey',
    'Bruno Mars',
    'Malcolm Todd',
    'John Summit',
  ],
  concertsNext: ['Zedd', 'Gracie Abrams'],
  travelSpots: [
    { city: 'Miami', tag: 'MIA · FL' },
    { city: 'Chicago', tag: 'ORD · IL' },
    { city: 'Agra', tag: 'AGR · IN' },
  ],
};

export const SKILLS_INDEX = [
  {
    label: 'Languages',
    items: 'C · Python · Java · TypeScript · JavaScript · SQL · Verilog · RISC-V Assembly · Bash',
  },
  {
    label: 'Systems & Security',
    items: 'ESP32 / FreeRTOS · Quartus / FPGA · libFuzzer · Wireshark · Cisco Packet Tracer · VLANs / DHCP / DNS · Linux',
  },
  {
    label: 'Data, AI & Web',
    items: 'Pandas · Streamlit · SQLite · PostgreSQL · Fastify · BeautifulSoup · Gemini API · Git',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ibm',
    company: 'IBM',
    role: 'Spring 2026 Co-Op · Incoming',
    location: 'United States',
    dates: 'Spring 2026',
    kind: 'work',
    impact: 'Accepted offer to join IBM in Spring 2026 Co-Op.',
    bullets: ['Accepted offer to join IBM in Spring 2026 Co-Op.'],
    tags: ['Co-Op', 'IBM'],
  },
  {
    id: 'md-chamber',
    company: 'Maryland Chamber of Commerce',
    role: 'Software Engineering & Consulting Intern',
    location: 'Annapolis, MD',
    dates: 'Jun – Aug 2026',
    kind: 'work',
    impact:
      'Built an AI policy query tool over 150+ economic metrics, cutting research time from hours to minutes.',
    bullets: [
      'Developed a full-stack natural language query tool (Python, Pandas, Streamlit, Gemini API) so legislators and Chamber staff can query economic and legislative data in plain English.',
      'Automated pipelines to ingest, clean, and structure 150+ economic indicators across 9 competitiveness domains.',
      'Architected a normalized SQLite schema with URL canonicalization and a BeautifulSoup scraper to deduplicate and summarize 70+ web sources.',
      'Benchmarked peer states on tax policy, workforce development, and regulatory reform for Chamber leadership.',
    ],
    tags: ['Python', 'Pandas', 'Streamlit', 'Gemini API', 'SQLite'],
  },
  {
    id: 'secure-hw-lab',
    company: 'GT Secure Hardware Lab',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Sep 2026 – Present',
    kind: 'work',
    impact:
      'Writing synthesizable Verilog RTL for a security-oriented RISC-V arithmetic datapath targeting FPGA.',
    bullets: [
      'Developing Verilog RTL for a pseudorandom full adder (PRFA) with self-checking testbenches validating 32+ logic scenarios prior to integration.',
      'Integrating custom modules into a RISC-V microcontroller and validating behavior via simulation and Intel Quartus synthesis.',
    ],
    tags: ['Verilog RTL', 'RISC-V', 'FPGA', 'Quartus'],
  },
  {
    id: 'sys-sec-lab',
    company: 'GT System Software & Security Lab',
    role: 'Undergraduate Researcher',
    location: 'Atlanta, GA',
    dates: 'Jan 2026 – Present',
    kind: 'work',
    impact:
      'Built 4 custom libFuzzer harnesses for libVLC and 15+ architecture diagrams for OSS-CRS.',
    bullets: [
      'Reviewed 20+ libVLC source files and authored 4 custom libFuzzer harnesses (URL parser, HTTP cookie parser) uncovering memory-safety and logic bugs.',
      'Engineered architecture documentation for OSS-CRS, creating 15+ UML diagrams across 8+ modules.',
    ],
    tags: ['libFuzzer', 'C / C++', 'OSS-CRS', 'UML'],
  },
  {
    id: 'sen-hester',
    company: "Senator Katie F. Hester's Office",
    role: 'AI Research Intern & Consultant',
    location: 'Ellicott City, MD',
    dates: 'Jun – Aug 2024',
    kind: 'work',
    impact:
      'Informed Maryland AI governance bills HB0184 & HB0145 on cybersecurity, privacy, and election integrity.',
    bullets: [
      'Evaluated emerging AI risks across cybersecurity, privacy, and deepfakes, benchmarking multi-state policy approaches.',
      'Translated complex technical risks into research briefs and strategic recommendations for legislators.',
    ],
    tags: ['AI Policy', 'HB0184', 'HB0145'],
  },
  {
    id: 'first-gen-guide',
    company: '1st Generation Guide',
    role: 'Co-Founder',
    location: 'Remote',
    dates: 'Aug 2024 – Present',
    kind: 'leadership',
    impact:
      'Mentored 15+ first-gen and low-income students into top public, private, and Ivy League schools.',
    bullets: [
      'Launched an equitable admissions mentorship initiative covering essay development, positioning, and application strategy.',
    ],
    tags: ['Co-Founder', 'Mentorship'],
  },
  {
    id: 'gt-sga',
    company: 'Georgia Tech SGA · FreshGA',
    role: 'FreshGA Member & SGA Accelerator',
    location: 'Atlanta, GA',
    dates: 'Sep 2025 – Present',
    kind: 'leadership',
    impact:
      '1 of 25 selected for SGA Accelerator & FreshGA — helped organize fundraisers and Spring Final Stand for 500+ students.',
    bullets: [
      'Active member of FreshGA and 1 of 25 students selected for the SGA Accelerator.',
      'Supported 3+ fundraisers and coordinated programming, food, marketing, and logistics for campus events serving 500+ Georgia Tech students.',
    ],
    tags: ['FreshGA', 'Student Gov', '500+ Students'],
  },
  {
    id: 'gt-ucc',
    company: 'Undergraduate Consulting Club @ GT',
    role: 'Member · UCC',
    location: 'Atlanta, GA',
    dates: 'Sep 2026 – Present',
    kind: 'leadership',
    impact:
      'Applying structured problem-solving, market sizing, and tech strategy frameworks across client-style case competitions.',
    bullets: [
      'Collaborating with Georgia Tech peers on structured case analysis, market benchmarking, and executive strategy presentations.',
    ],
    tags: ['Consulting', 'Strategy', 'Case Analysis'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'duckie-joes-factory',
    title: "Duckie Joe's Factory",
    subtitle: 'Real-time C / FreeRTOS arcade game on ESP32 driving a 128×128 uLCD and speaker.',
    context: 'Embedded Systems',
    date: 'Fall 2026',
    tracks: ['systems'],
    metrics: [
      { label: 'Tick Rate', value: '40 ms / 25 FPS' },
      { label: 'Task Stack', value: '8 KB' },
      { label: 'Levels', value: '1 – 3' },
      { label: 'Target', value: 'ESP32 + uLCD' },
    ],
    stack: ['C', 'ESP32', 'FreeRTOS', 'uLCD-4DGL'],
    diagramLabel: 'Embedded · C',
    overview:
      'A real-time arcade factory-sorting game written in C on an ESP32 under FreeRTOS — starring Duckie Joe, custom pixel sprites (yes, even the spring and bolt are ducks!), hardware sound effects, and escalating conveyor-belt mayhem.',
    problem:
      'Serial uLCD displays flicker badly on full redraws, and embedded games must keep audio, controls, and dynamic memory responsive in real time.',
    architecture: [
      'Dedicated FreeRTOS task (8192-byte stack) ticking every 40 ms with non-blocking gptimer speaker synthesis.',
      'Custom doubly linked list driving the wrapping conveyor belt loop with collision-free updates.',
      'Dirty-tile partial LCD rendering that updates only moved sprites and changed HUD digits.',
      'Edge-detected buttons, 3 speed levels, meltdown 2× events, order skips, and a 2× cash shop.',
    ],
    outcomes: [
      'Eliminated full-screen LCD flicker while integrating nav switch, 4 pushbuttons, LEDs, speaker, and display.',
    ],
    demoType: 'conveyor',
    youtubeId: 'vkwTZFtybHg',
    youtubeIsShort: true,
  },
  {
    id: 'quackify',
    title: 'Quackify',
    subtitle: 'Music player engine built on an EndlessLinkedList & circular ArrayDeque undo/redo.',
    context: 'Systems & Audio',
    date: 'Fall 2026',
    tracks: ['systems'],
    metrics: [
      { label: 'Playback Ops', value: 'O(1)' },
      { label: 'Reverse Space', value: 'O(1)' },
      { label: 'History', value: 'Undo / Redo' },
      { label: 'Structures', value: 'EndlessLL + Deque' },
    ],
    stack: ['Java', 'EndlessLinkedList', 'ArrayDeque', 'JUnit'],
    diagramLabel: 'Queue Engine',
    overview:
      'Built a deterministic music player backend powered by two custom linear data structures from scratch — an endlessly wrapping LinkedList for seamless playlist looping and a circular ArrayDeque for multi-step undo/redo history and palindrome detection.',
    problem:
      'Music queues need O(1) playback transitions, order-preserving undo/redo after adds or mid-list removals, and in-place playlist reversal without auxiliary arrays.',
    architecture: [
      'EndlessLinkedList with wrap-around iterator enabling O(1) play, stop, nextSong, and top-of-queue addSong.',
      'In-place O(n)-time, O(1)-space playlist reversal plus ArrayDeque-backed palindrome verification.',
      'Circular ArrayDeque tracking structural add, remove-at-index, and reverse operations for multi-step undo/redo.',
    ],
    outcomes: [
      'Delivered responsive queue mutations and reversible playback verified by comprehensive JUnit edge-case tests.',
    ],
    demoType: 'quackify',
  },
  {
    id: 'enterprise-network',
    title: 'Enterprise Network Lab',
    subtitle: '2 switches, 1 router, 1 WAP, 2 PCs & 1 printer wired with DHCP, DNS, VLANs & ACLs.',
    context: 'Security & Networking',
    date: 'Jan 2024',
    tracks: ['security'],
    metrics: [
      { label: 'Topology', value: '1 Router · 2 Switches' },
      { label: 'Endpoints', value: '2 PCs · Printer · WAP' },
      { label: 'Services', value: 'DHCP · DNS · VLANs' },
      { label: 'Analysis', value: 'Wireshark + ACLs' },
    ],
    stack: ['Cisco Packet Tracer', 'Wireshark', 'DHCP', 'DNS', 'VLANs'],
    diagramLabel: 'Network Sec',
    overview:
      'Designed and configured a multi-segment enterprise network connecting 2 switches, 1 router, 1 wireless access point (WAP), 2 workstations, and 1 shared printer — enabling reliable cross-device communication backed by DHCP, DNS, VLANs, and firewall ACLs.',
    problem:
      'Getting wired PCs, wireless clients, and shared printers to resolve names and communicate across separate network segments requires accurate trunking, DHCP pools, DNS resolution, and least-privilege routing.',
    architecture: [
      'Wired 2 managed switches and 1 WAP into a central router using router-on-a-stick subinterfaces and VLAN trunking.',
      'Configured DHCP address pools, local DNS hostname resolution, and static printer reservations so PCs and wireless devices communicate seamlessly.',
      'Enforced firewall ACLs to isolate untrusted cross-segment traffic, verified end-to-end with Wireshark captures.',
    ],
    outcomes: [
      'Achieved reliable multi-device communication across wired and wireless endpoints while enforcing strict subnet segmentation.',
    ],
    demoType: 'network',
  },
  {
    id: 'eventide-ai',
    title: 'Eventide AI',
    subtitle: 'Multimodal pipeline turning flyers, screenshots & videos into calendar invites.',
    context: 'Personal Project',
    date: 'Nov 2025',
    tracks: ['ai'],
    metrics: [
      { label: 'Input Types', value: '4+' },
      { label: 'APIs Chained', value: '4' },
      { label: 'Output', value: 'Calendar Invite' },
      { label: 'Status', value: 'Shipped' },
    ],
    stack: ['TypeScript', 'Gemini Vision', 'Calendar API', 'Maps API'],
    diagramLabel: 'Multimodal AI',
    overview:
      'Extracts structured event details from flyers, social posts, videos, and raw text so nothing gets stuck in a camera roll.',
    problem:
      'Events bury dates, locations, and time zones inside noisy images and clips.',
    architecture: [
      'Gemini AI / Vision parses unstructured media into validated JSON event payloads.',
      'Google Maps & Time Zone APIs enrich venue coordinates and UTC offsets automatically.',
      'Writes invites straight to Google Calendar in one click.',
    ],
    outcomes: [
      'Automated end-to-end event creation across 4+ unstructured input formats.',
    ],
    demoType: 'eventide',
    devpostUrl: 'https://devpost.com/software/eventide-ai',
    youtubeId: '3Ega8s71x74',
  },
  {
    id: 'discoberry',
    title: 'The DiscoBerry',
    subtitle: 'Raspberry Pi 4 GPIO lighting controller with single-color, disco, ambient & breath modes.',
    context: 'Hardware Build',
    date: 'Nov 2025',
    tracks: ['systems'],
    metrics: [
      { label: 'Modes', value: '7 (4 colors + 3 FX)' },
      { label: 'Board', value: 'Raspberry Pi 4' },
      { label: 'Control', value: 'Python + GPIO' },
      { label: 'Build', value: 'Breadboard + LEDs' },
    ],
    stack: ['Raspberry Pi 4', 'Python', 'GPIO', 'LEDs', 'Breadboard'],
    diagramLabel: 'Hardware',
    overview:
      'Built an interactive breadboard LED lighting system on a Raspberry Pi 4 controlled from a snappy Python menu — letting you switch between single colors (red, yellow, white, blue), disco, ambient, and a calming slow-fade breath mode.',
    problem:
      'Initially attempted a Streamlit web bridge to trigger hardware pins, then pivoted to a direct low-latency Python terminal controller for reliable real-time LED control and clean GPIO debugging.',
    architecture: [
      'Raspberry Pi 4 wired directly to a breadboard LED array with resistors and mapped GPIO control pins.',
      'Menu-driven Python script translating user input into real-time light sequences.',
      '7 lighting modes: Red, Yellow, White, Blue, Disco, Ambient, and Breath (smooth fade loop).',
    ],
    outcomes: [
      'Successfully wired and debugged physical Raspberry Pi GPIO hardware from scratch with reliable multi-mode lighting.',
    ],
    demoType: 'discoberry',
  },
  {
    id: 'care-circle',
    title: 'Care Circle',
    subtitle: 'Hackathon voice-assistant payments & fraud-check prototype for older adults.',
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
    diagramLabel: 'Hackathon Prototype',
    overview:
      'Rapid 36-hour HackGT 13 team prototype exploring a multi-layer payment risk check for an older-adult voice assistant.',
    problem:
      'Single-threshold blockers either miss subtle scams or wrongly freeze everyday purchases.',
    architecture: [
      'TypeScript + Fastify microservice backed by PostgreSQL.',
      'Layered hard rules, scam-pattern checks, spending baselines, and family escalation via Twilio.',
    ],
    outcomes: [
      'Caught 12/12 simulated scams on a 24-scenario evaluation set with 1 false positive.',
    ],
    demoType: 'fraud',
    devpostUrl: 'https://devpost.com/software/care-circle-tfi25z',
    youtubeId: 'jsvcUZCWnrY',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { name: 'CCST Cybersecurity', issuer: 'Cisco' },
  { name: 'CCST Networking', issuer: 'Cisco' },
  { name: 'Cyber Security Consulting', issuer: 'PwC' },
  { name: 'Risk Analyst', issuer: 'Goldman Sachs' },
  { name: 'Prompt Engineering', issuer: 'Vista Equity Partners' },
];
