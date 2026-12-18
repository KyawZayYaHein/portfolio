export interface OrderStateNode {
  id: 'PLACED' | 'ACCEPTED' | 'SHIPPED' | 'COMPLETED';
  label: string;
  actor: string;
  rule: string;
  auditEvent: string;
  detail: string;
}

export interface BaganNode {
  id: string;
  name: string;
  shortName: string;
  x: number;
  y: number;
  built: string;
  type: 'Temple' | 'Pagoda';
}

export interface BaganEdge {
  from: string;
  to: string;
  distance: number;
}

export interface FlagshipProject {
  id: string;
  index: string;
  name: string;
  eyebrow: string;
  role: string;
  year: string;
  verificationBadge: string;
  headlineMetric: string;
  headlineMetricLabel: string;
  summary: string;
  stack: string[];
  architectureSpecs: { label: string; value: string }[];
  engineeringProof: string[];
  linkLabel: string;
  linkUrl: string;
  mediaType: 'image' | 'bagan-lab' | 'mobile-strip' | 'figma-strip';
  images: { src: string; alt: string }[];
  secondaryTabLabel: string;
  secondaryInsights: { code: string; title: string; detail: string }[];
}

export interface AdditionalSystem {
  id: string;
  code: string;
  name: string;
  category: string;
  stack: string[];
  summary: string;
  url: string;
}

export interface CredentialItem {
  id: string;
  date: string;
  category: 'Honor' | 'Certification' | 'Language' | 'Leadership' | 'Hackathon';
  title: string;
  issuer: string;
  detail: string;
  highlight?: string;
}

export const PROFILE = {
  name: 'Kyaw Zay Ya Hein',
  monogram: 'KZYH',
  motto: 'Build Better. Dream Bigger.',
  tagline: 'DEVELOPER · BUILDER · DREAMER',
  coordinates: '21.95°N · MANDALAY · MM',
  email: 'kyawzayyahein.mdy@gmail.com',
  github: 'https://github.com/KyawZayYaHein',
  linkedin: 'https://www.linkedin.com/in/kyaw-zay-ya-hein-00aba927b',
  resumePdf: './assets/documents/Kyaw_Zay_Ya_Hein_CV_Resume.pdf',
  portrait: './assets/profile/kyawzayyahein_portrait.jpg',
  captionPlate: "KYAW ZAY YA HEIN · MIIT CSE '27 · JLPT N3",
  educationShort: 'Final-Year B.E. (Hons) CSE, MIIT · Expected 2027 · GPA 3.28',
  availability: 'Open to remote & in-person engineering roles',
} as const;

export const MATCHGUARD_STATES: OrderStateNode[] = [
  {
    id: 'PLACED',
    label: 'PLACED',
    actor: 'Buyer (JWT)',
    rule: 'SEC-04 · Non-Custodial Intent Lock',
    auditEvent: 'OrderPlacedEvent -> immutable_audit_log',
    detail:
      'Buyer initiates order without platform escrow custody; seller subscription quota and inventory invariants are validated server-side.',
  },
  {
    id: 'ACCEPTED',
    label: 'ACCEPTED',
    actor: 'Verified Seller',
    rule: 'SEC-07 · Seller Ownership & NRC Guard',
    auditEvent: 'OrderAcceptedEvent -> quota_decremented',
    detail:
      'Only the owning NRC-verified seller may transition Placed → Accepted; invalid role transitions return RFC 7807 ProblemDetails.',
  },
  {
    id: 'SHIPPED',
    label: 'SHIPPED',
    actor: 'Verified Seller',
    rule: 'SEC-09 · Private Evidence Attachment',
    auditEvent: 'ShipmentDispatchedEvent -> evidence_blob_ref',
    detail:
      'Dispatch evidence is stored privately behind authorization checks with rotating refresh-token cookie enforcement.',
  },
  {
    id: 'COMPLETED',
    label: 'COMPLETED',
    actor: 'Buyer / Admin',
    rule: 'SEC-12 · Transaction-Linked Review Gate',
    auditEvent: 'OrderCompletedEvent -> review_token_minted',
    detail:
      'Completion unlocks exactly one verified review tied to the settled transaction, blocking unverified or duplicate ratings.',
  },
];

export const BAGAN_MAP_DATA: { nodes: Record<string, BaganNode>; edges: BaganEdge[] } = {
  nodes: {
    gawdawpalin: {
      id: 'gawdawpalin',
      name: 'Gawdawpalin',
      shortName: 'Gawdawpalin',
      x: 34,
      y: 78,
      built: '1227 AD',
      type: 'Temple',
    },
    thatbyinnyu: {
      id: 'thatbyinnyu',
      name: 'Thatbyinnyu',
      shortName: 'Thatbyinnyu',
      x: 84,
      y: 128,
      built: '1144 AD',
      type: 'Temple',
    },
    ananda: {
      id: 'ananda',
      name: 'Ananda Temple',
      shortName: 'Ananda',
      x: 158,
      y: 66,
      built: '1105 AD',
      type: 'Temple',
    },
    shwesandaw: {
      id: 'shwesandaw',
      name: 'Shwesandaw',
      shortName: 'Shwesandaw',
      x: 114,
      y: 204,
      built: '1057 AD',
      type: 'Pagoda',
    },
    dhammayangyi: {
      id: 'dhammayangyi',
      name: 'Dhammayangyi',
      shortName: 'Dhammayangyi',
      x: 234,
      y: 168,
      built: '1170 AD',
      type: 'Temple',
    },
    sulamani: {
      id: 'sulamani',
      name: 'Sulamani Temple',
      shortName: 'Sulamani',
      x: 280,
      y: 96,
      built: '1183 AD',
      type: 'Temple',
    },
  },
  edges: [
    { from: 'gawdawpalin', to: 'thatbyinnyu', distance: 0.9 },
    { from: 'thatbyinnyu', to: 'ananda', distance: 0.8 },
    { from: 'ananda', to: 'sulamani', distance: 1.7 },
    { from: 'thatbyinnyu', to: 'shwesandaw', distance: 1.1 },
    { from: 'ananda', to: 'dhammayangyi', distance: 1.5 },
    { from: 'shwesandaw', to: 'dhammayangyi', distance: 1.4 },
    { from: 'dhammayangyi', to: 'sulamani', distance: 1.2 },
  ],
};

export function runBaganAStar(startId: string, goalId: string) {
  const { nodes, edges } = BAGAN_MAP_DATA;
  if (!nodes[startId] || !nodes[goalId]) return null;

  const heuristic = (aId: string, bId: string) => {
    const a = nodes[aId];
    const b = nodes[bId];
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    // Calibrated admissible heuristic (0.008 km/px <= min road ratio)
    return Math.sqrt(dx * dx + dy * dy) * 0.008;
  };

  if (startId === goalId) {
    return {
      path: [startId],
      totalDistance: 0,
      visitedCount: 1,
      visitedOrder: [startId],
    };
  }

  const adj: Record<string, { to: string; dist: number }[]> = {};
  Object.keys(nodes).forEach((id) => {
    adj[id] = [];
  });
  edges.forEach((e) => {
    adj[e.from].push({ to: e.to, dist: e.distance });
    adj[e.to].push({ to: e.from, dist: e.distance });
  });

  const openSet = [startId];
  const cameFrom: Record<string, string> = {};
  const gScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};

  Object.keys(nodes).forEach((id) => {
    gScore[id] = Infinity;
    fScore[id] = Infinity;
  });
  gScore[startId] = 0;
  fScore[startId] = heuristic(startId, goalId);

  const visitedOrder: string[] = [];

  while (openSet.length > 0) {
    openSet.sort((a, b) => fScore[a] - fScore[b]);
    const current = openSet.shift()!;
    visitedOrder.push(current);

    if (current === goalId) {
      const path = [current];
      let cursor = current;
      while (cameFrom[cursor]) {
        cursor = cameFrom[cursor];
        path.unshift(cursor);
      }
      return {
        path,
        totalDistance: gScore[goalId],
        visitedCount: visitedOrder.length,
        visitedOrder,
      };
    }

    for (const neighbor of adj[current]) {
      const tentativeG = gScore[current] + neighbor.dist;
      if (tentativeG < gScore[neighbor.to]) {
        cameFrom[neighbor.to] = current;
        gScore[neighbor.to] = tentativeG;
        fScore[neighbor.to] = tentativeG + heuristic(neighbor.to, goalId);
        if (!openSet.includes(neighbor.to)) {
          openSet.push(neighbor.to);
        }
      }
    }
  }

  return null;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'matchguard',
    index: '01',
    name: 'MatchGuard',
    eyebrow: 'NON-CUSTODIAL VERIFIED MARKETPLACE',
    role: 'C# 13 · .NET 10 Modular Monolith · PostgreSQL · Next.js 15',
    year: '2026',
    verificationBadge: '152 / 152 AUTOMATED TESTS PASSING · SEC-01..SEC-13',
    headlineMetric: '152',
    headlineMetricLabel: 'Unit & Integration Tests (100% Pass)',
    summary:
      'A non-custodial trust marketplace backend engineered for social commerce. Coordinates verified sellers, private NRC evidence storage, seller subscription quotas, a server-enforced order state machine, transaction-linked reviews, dispute resolution, and immutable admin audit trails without holding customer funds.',
    stack: ['C# 13', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'JWT Rotation', 'xUnit', 'Next.js 15'],
    architectureSpecs: [
      { label: 'Architecture', value: 'Clean Modular Monolith · Strict Domain Boundaries' },
      { label: 'Security Suite', value: 'ASP.NET Core Identity · Rotating Refresh Cookies' },
      { label: 'Verification', value: '84 Unit + 68 Integration Tests (SEC-01..13)' },
    ],
    engineeringProof: [
      'Server-enforced order state machine (Placed → Accepted → Shipped → Completed) with RFC 7807 ProblemDetails error contracts.',
      'Private NRC verification evidence storage with strict role-scoped access and immutable administrative audit trails.',
    ],
    linkLabel: 'INSPECT REPOSITORY',
    linkUrl: 'https://github.com/KyawZayYaHein/TrustedMarketplace',
    mediaType: 'image',
    images: [
      {
        src: './assets/matchguard/matchguard_catalog_hd.png',
        alt: 'MatchGuard non-custodial verified-seller marketplace interface',
      },
    ],
    secondaryTabLabel: 'Security & Domain Matrix',
    secondaryInsights: [
      {
        code: 'SEC-01..05',
        title: 'Identity & Token Rotation',
        detail: 'ASP.NET Core Identity with short-lived JWT access tokens and HttpOnly rotating refresh token cookies.',
      },
      {
        code: 'SEC-06..09',
        title: 'State Machine & Private Evidence',
        detail: 'Deterministic transition guards prevent order tampering while isolating seller NRC documents from public paths.',
      },
      {
        code: 'SEC-10..13',
        title: 'Verified Reviews & Audit Trails',
        detail: 'Reviews require a completed transaction foreign key; every admin dispute action appends an immutable audit record.',
      },
    ],
  },
  {
    id: 'dayofglow',
    index: '02',
    name: 'DayofGlow',
    eyebrow: 'CELEBRATION MARKETPLACE & AI COPILOT',
    role: 'C# / .NET 10 Web API · React 19 · TanStack Start · Gemini 2.5 Flash',
    year: '2026',
    verificationBadge: '33 AUTOMATED TESTS · GITHUB ACTIONS CI · DOCKER',
    headlineMetric: '6 × 16',
    headlineMetricLabel: 'Event Types × Service Categories',
    summary:
      'A Mandalay Region celebration marketplace and Hybrid Planning (Hire vs. DIY) quotation engine spanning 6 event types and 16 service categories. Unifies a .NET 10 Web API, Supabase PostgreSQL with in-memory fallback seeding, a creator lead dashboard, and a Gemini 2.5 Flash AI copilot with deterministic offline fallbacks.',
    stack: ['C# / .NET 10', 'EF Core', 'Supabase PostgreSQL', 'React 19', 'TypeScript', 'TanStack Start', 'Gemini 2.5', 'Docker'],
    architectureSpecs: [
      { label: 'AI Integration', value: 'Gemini 2.5 Flash · Structured JSON + Offline Fallback' },
      { label: 'Frontend', value: 'React 19 · TanStack Start & Query · Tailwind v4' },
      { label: 'Quality & CI', value: '10 Backend xUnit + 23 Frontend Vitest in CI' },
    ],
    engineeringProof: [
      'Hybrid Hire-vs-DIY quotation engine lets hosts mix professional Mandalay vendors with self-managed checklists in one live budget.',
      'Multi-stage Docker build and GitHub Actions CI pipeline verifying both .NET 10 backend and React 19 frontend suites.',
    ],
    linkLabel: 'INSPECT REPOSITORY',
    linkUrl: 'https://github.com/KyawZayYaHein/dayofglow-app',
    mediaType: 'image',
    images: [
      {
        src: './assets/dayofglow/dayofglow_home.jpg',
        alt: 'DayofGlow Mandalay celebration marketplace and AI planning studio',
      },
    ],
    secondaryTabLabel: 'AI & Full-Stack Topology',
    secondaryInsights: [
      {
        code: 'API / .NET 10',
        title: 'Supabase PostgreSQL + Resilient Seeding',
        detail: 'EF Core persistence backed by Supabase PostgreSQL with automatic in-memory seeded fallback for zero-friction local runs.',
      },
      {
        code: 'AI / GEMINI 2.5',
        title: 'Deterministic Event Copilot',
        detail: 'Generates structured JSON itineraries and concept briefs with graceful deterministic fallbacks when API keys are absent.',
      },
      {
        code: 'CI / DOCKER',
        title: '33 Automated Checks Across Stack',
        detail: '10 xUnit API tests + 23 Vitest UI/flow tests continuously validated on GitHub Actions alongside multi-stage containers.',
      },
    ],
  },
  {
    id: 'baganetic',
    index: '03',
    name: 'Baganetic',
    eyebrow: 'FULL-STACK TRAVEL PLATFORM & A* ENGINE',
    role: 'Node.js · Express 5 · Python/Flask · MongoDB · Leaflet · A* Routing',
    year: '2026',
    verificationBadge: 'GRADE A — HIGHEST COHORT AWARD (SPECIAL PROJECT)',
    headlineMetric: 'Grade A',
    headlineMetricLabel: 'Highest Cohort Award · MIIT',
    summary:
      'An end-to-end travel platform for Bagan’s ancient temples combining an interactive Leaflet map, custom A* shortest-path routing over real road data, JWT authentication, an AI travel assistant grounded in pagoda history, and a browser-based admin dashboard with full CRUD, validation, rate limiting, and audit logs.',
    stack: ['Node.js', 'Express 5', 'Python / Flask', 'MongoDB', 'Leaflet', 'A* Pathfinding', 'JWT', 'EJS'],
    architectureSpecs: [
      { label: 'Routing Core', value: 'Admissible Euclidean A* over Bagan Road Graph' },
      { label: 'Backend Services', value: 'Express 5 REST API + Python/Flask AI Assistant' },
      { label: 'Security & Ops', value: 'JWT Auth · Rate Limiting · Admin Audit Logs' },
    ],
    engineeringProof: [
      'Interactive A* route engine evaluates real pagoda road intersections with calibrated admissible heuristics.',
      'Awarded Grade A — the highest cohort mark for the MIIT Web Special Project.',
    ],
    linkLabel: 'INSPECT REPOSITORY',
    linkUrl: 'https://github.com/KyawZayYaHein/Baganetic',
    mediaType: 'bagan-lab',
    images: [
      {
        src: './assets/baganetic/web_home.png',
        alt: 'Baganetic full-stack travel web platform over misty Bagan temple horizon',
      },
    ],
    secondaryTabLabel: 'Live A* Engine',
    secondaryInsights: [],
  },
  {
    id: 'baganetic-mobile',
    index: '04',
    name: 'Baganetic Mobile',
    eyebrow: 'OFFLINE-FIRST FLUTTER TRAVEL COMPANION',
    role: 'Flutter / Dart · Firebase Auth & Firestore · SQLite · Provider',
    year: '2026',
    verificationBadge: 'TEAM SPECIAL AWARD — MIIT PROJECT SHOW 2026',
    headlineMetric: 'Offline',
    headlineMetricLabel: 'SQLite + Cached Tiles + On-Device A*',
    summary:
      'Engineered specifically for intermittent connectivity around Bagan’s archaeological zone. Pairs Firebase Authentication and Cloud Firestore community features with SQLite local storage, cached OpenStreetMap tiles, on-device A* routing, trip planning, road-safety reports, and full English/Myanmar localization.',
    stack: ['Flutter', 'Dart', 'Firebase Auth', 'Cloud Firestore', 'SQLite / Sqflite', 'Provider', 'Offline A*', 'EN / MM'],
    architectureSpecs: [
      { label: 'Sync Strategy', value: 'Cloud Firestore + SQLite Offline Cache Layer' },
      { label: 'Navigation', value: 'Cached Map Tiles + On-Device A* Pathfinder' },
      { label: 'Recognition', value: 'Team Special Award — MIIT Project Show 2026' },
    ],
    engineeringProof: [
      'Awarded Team Special Award at MIIT Project Show 2026 (issued Aug 2026 by Rector Dr. Win Aye) alongside Mg Kyaw Zay Ya Hein & Ma Phyu Hnin Aung.',
      'Full guest/email auth, bilingual EN/MM localization, trip builder, and community road-safety reports in one cohesive mobile architecture.',
    ],
    linkLabel: 'INSPECT REPOSITORY',
    linkUrl: 'https://github.com/KyawZayYaHein/BaganeticMobileApp',
    mediaType: 'mobile-strip',
    images: [
      { src: './assets/mobile/baganetic_mobile_home.png', alt: 'Baganetic Mobile home screen with featured pagodas' },
      { src: './assets/mobile/baganetic_mobile_map.png', alt: 'Baganetic Mobile offline A* shortest-path map' },
      { src: './assets/mobile/baganetic_mobile_community.png', alt: 'Baganetic Mobile temple details and saved-place controls' },
    ],
    secondaryTabLabel: 'Offline-First Architecture',
    secondaryInsights: [
      {
        code: 'LAYER 01',
        title: 'Local SQLite & Tile Cache',
        detail: 'Pagoda catalogs, coordinates, and OpenStreetMap tiles persist locally via Sqflite so routing works with zero signal.',
      },
      {
        code: 'LAYER 02',
        title: 'Firebase Cloud Sync',
        detail: 'Guest and email auth via Firebase Auth; community road-safety alerts and saved itineraries synchronize via Firestore.',
      },
      {
        code: 'LAYER 03',
        title: 'Bilingual EN / MM UX',
        detail: 'Provider state management coordinates live English/Myanmar localization across maps, cards, and assistant views.',
      },
    ],
  },
  {
    id: 'memoora',
    index: '05',
    name: 'Memoora',
    eyebrow: 'PRODUCT DESIGN SYSTEM & PROTOTYPE',
    role: 'Figma Design System · 50+ Mobile Screens · Team of 4',
    year: '2026',
    verificationBadge: 'JOINT 2ND PLACE — 1-MONTH PRODUCT HACKATHON',
    headlineMetric: '50+',
    headlineMetricLabel: 'Componentized Figma Screens',
    summary:
      'An AI dream-journaling product capturing entries by text or voice and surfacing weekly emotional patterns and symbolic insights. Co-designed in a 4-person hackathon team with a complete token-driven Figma design system—type scales, color tokens, reusable components, icon kits, and structured developer handoff.',
    stack: ['Figma', 'Design Tokens', 'Component Library', 'Interactive Prototyping', 'Mobile UX', 'AI Product'],
    architectureSpecs: [
      { label: 'Scope', value: '50+ Screens · Complete Token & Component Library' },
      { label: 'Collaboration', value: '4-Person Team · Flows to Developer Handoff' },
      { label: 'Outcome', value: 'Joint 2nd Place in 1-Month Product Hackathon' },
    ],
    engineeringProof: [
      'Authored reusable Figma component variants, state matrices, voice-recording UX, and weekly pattern visualizations.',
      'Delivered structured specs ready for engineering implementation, securing Joint 2nd Place.',
    ],
    linkLabel: 'OPEN IN FIGMA',
    linkUrl: 'https://www.figma.com/design/nVQEGdm4VUMBKmwo45Vdj2/Dream-Chasers',
    mediaType: 'figma-strip',
    images: [
      { src: './assets/memoora/memoora_details.png', alt: 'Memoora dream analysis screen with AI-generated symbols' },
      { src: './assets/memoora/memoora_record_voice.png', alt: 'Memoora voice recording interface' },
      { src: './assets/memoora/memoora_insight.png', alt: 'Memoora weekly dream pattern insights' },
    ],
    secondaryTabLabel: 'Design System Specs',
    secondaryInsights: [
      {
        code: 'TOKENS',
        title: 'Semantic Color & Type Architecture',
        detail: 'Calibrated dreamscape palette, elevation layers, and strict spacing rhythm applied consistently across 50+ views.',
      },
      {
        code: 'FLOWS',
        title: 'Low-Friction Voice Capture',
        detail: 'One-tap wake-up voice recording flows directly into structured AI symbol extraction and weekly emotional analytics.',
      },
      {
        code: 'HANDOFF',
        title: 'Developer-Ready Components',
        detail: 'Auto-layout components with explicit interactive states built to translate cleanly to Flutter or React Native.',
      },
    ],
  },
];

export const ADDITIONAL_SYSTEMS: AdditionalSystem[] = [
  {
    id: 'real-estate-mini',
    code: 'SYS-06',
    name: 'Real Estate Intelligence Map',
    category: 'Geospatial Web App',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'Supabase', 'Leaflet'],
    summary:
      'Location-first property discovery platform featuring Leaflet marker clustering, neighborhood facility layers, price-per-sq-ft analytics, a comparison matrix, area market stats, and an admin geo-tagging portal.',
    url: 'https://github.com/KyawZayYaHein/real-estate-mini',
  },
  {
    id: 'geoalert-ai',
    code: 'SYS-07',
    name: 'GeoAlert AI',
    category: 'Geospatial Risk Analytics',
    stack: ['Python', 'Streamlit', 'Pandas', 'PyDeck', 'GeoAI Explorer'],
    summary:
      'Geospatial hazard analytics application grounded in ASEAN GeoAI Fusion 2026 (certified by Universiti Malaya-Wales). Processes disaster datasets via Pandas into interactive 3D PyDeck risk maps and vulnerability charts.',
    url: 'https://github.com/KyawZayYaHein/GeoAlert-AI-HACK-MM-041',
  },
  {
    id: 'retail-pos',
    code: 'SYS-08',
    name: 'Retail POS',
    category: 'Transactional Web System',
    stack: ['Django', 'SQLite', 'Server-Rendered', 'Automated Tests'],
    summary:
      'Role-based point-of-sale system with product and stock management, cashier checkout, printable receipts, protected sales reporting, and automated tests guarding transactional integrity.',
    url: 'https://github.com/KyawZayYaHein/django-retail-pos',
  },
];

export const CREDENTIALS_LEDGER: CredentialItem[] = [
  {
    id: 'miit-special-award',
    date: 'AUG 2026',
    category: 'Honor',
    title: 'MIIT Project Show 2026 — Team Special Award',
    issuer: 'Myanmar Institute of Information Technology (Rector Dr. Win Aye)',
    detail:
      'Recognized for "Smart Route & Info Guide for Bagan Pagodas (Mobile Tour Guide Assistant)" featuring offline A* routing and local SQLite caching.',
    highlight: 'TEAM SPECIAL AWARD',
  },
  {
    id: 'jlpt-n3',
    date: 'DEC 2023',
    category: 'Language',
    title: 'Japanese-Language Proficiency Test (JLPT) N3',
    issuer: 'Japan Foundation & JEES · Cert N3A434890A',
    detail:
      'Total score 157/180 (97.0th percentile rank) with a perfect 60/60 in Listening, 49/60 Language Knowledge, and 48/60 Reading. Conversational speaking ability.',
    highlight: '157/180 · TOP 3%',
  },
  {
    id: 'geoai-explorer',
    date: 'SEP 2026',
    category: 'Certification',
    title: 'Certificate of GeoAI Explorer (ASEAN GeoAI Fusion)',
    issuer: 'Universiti Malaya-Wales (UMW) & MCMC Malaysia',
    detail:
      'Formally assessed in artificial intelligence and geospatial hazard modeling following Bootcamps 1 (Foundation) & 2 (Advance). Cert E-C-MM-078-110.',
    highlight: 'UMW CERTIFIED',
  },
  {
    id: 'venture-pitch',
    date: 'NOV 2026',
    category: 'Hackathon',
    title: 'EE Venture Pitch Challenge 2026',
    issuer: 'American Center Yangon & Strategy First International College',
    detail:
      'Developed and pitched a venture concept with Team Future, certified jointly by American Center Yangon and Strategy First.',
  },
  {
    id: 'cursor-hackathon',
    date: 'AUG 2026',
    category: 'Hackathon',
    title: 'Cursor AI Hackathon Myanmar',
    issuer: 'SpaceX Ambassador / Myanmar Community',
    detail:
      'Participated with Team Future building rapid AI-assisted product prototypes and agentic workflows.',
  },
  {
    id: 'kbzpay-ambassador',
    date: 'JUN 2026',
    category: 'Leadership',
    title: 'KBZPay Student Ambassador (Batch 17)',
    issuer: 'KBZPay Campus Programme',
    detail:
      'Selected to represent KBZPay on campus; completed sessions on fintech product usage, financial literacy, communication, personal branding, and sales.',
    highlight: 'BATCH 17',
  },
  {
    id: 'data-eng-l1',
    date: 'JUL 2026',
    category: 'Certification',
    title: 'Data Engineering Level-1 (Scholarship)',
    issuer: 'Realistic Infotech Group',
    detail:
      'Completed scholarship training covering relational schema modeling, data pipelines, and SQL optimization (Apr–Jul 2026).',
  },
  {
    id: 'business-skills',
    date: 'AUG 2026',
    category: 'Certification',
    title: 'Essential Skills for Business Careers',
    issuer: 'Strategy First International College',
    detail:
      'Certified across project management, leadership, financial literacy, communication, and professional career execution.',
  },
];

export const DISCIPLINES = [
  {
    index: '01',
    title: 'Design',
    metric: 'FIGMA · TOKENS · PROTOTYPES',
    body: 'User flows, semantic token architectures, and interactive Figma systems built with real engineering constraints in mind.',
  },
  {
    index: '02',
    title: 'Build',
    metric: 'C#/.NET 10 · FLUTTER · REACT',
    body: 'Clean modular monoliths, deterministic state machines, offline-first mobile storage, and crisp responsive interfaces written end to end.',
  },
  {
    index: '03',
    title: 'Validate',
    metric: '185+ TESTS · BVA / EP · CI',
    body: 'Unit and integration suites (xUnit, Vitest), boundary-value test design, security boundary checks, and local verification before shipping.',
  },
];
