export interface CaseStudyPainPoint {
  title: string;
  detail: string;
}

export interface CaseStudyConstraint {
  code: string;
  label: string;
  detail: string;
}

export interface CaseStudyDecision {
  num: string;
  title: string;
  tradeoff: string;
  solution: string;
}

export interface CaseStudyPlate {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface CaseStudyDetail {
  id: string;
  index: string;
  title: string;
  eyebrow: string;
  tagline: string;
  year: string;
  repoLabel: string;
  repoUrl: string;
  heroImage: {
    src: string;
    alt: string;
    isStrip?: boolean;
    stripImages?: { src: string; alt: string }[];
  };
  meta: {
    role: string;
    architecture: string;
    verification: string;
    stackPrimary: string;
  };
  thesis: string;
  problem: {
    heading: string;
    paragraphs: string[];
    painPoints: CaseStudyPainPoint[];
  };
  constraints: {
    heading: string;
    items: CaseStudyConstraint[];
  };
  architecture: {
    heading: string;
    intro: string;
    diagramId: 'matchguard' | 'dayofglow' | 'baganetic' | 'baganetic-mobile' | 'memoora';
    decisions: CaseStudyDecision[];
  };
  gallery: {
    heading: string;
    intro: string;
    layout: 'single' | 'mobile-grid' | 'figma-showcase';
    plates: CaseStudyPlate[];
  };
  outcomes: {
    heading: string;
    metrics: { value: string; label: string }[];
    verifiedPoints: string[];
    reflectionHeading: string;
    reflections: string[];
  };
  fullStack: string[];
}

export const CASE_STUDIES: Record<string, CaseStudyDetail> = {
  matchguard: {
    id: 'matchguard',
    index: '01',
    title: 'MatchGuard',
    eyebrow: 'NON-CUSTODIAL VERIFIED MARKETPLACE',
    tagline:
      'Designing verifiable trust for Myanmar social commerce—without touching escrow funds or black-box ratings.',
    year: '2026',
    repoLabel: 'Inspect Repository on GitHub',
    repoUrl: 'https://github.com/KyawZayYaHein/TrustedMarketplace',
    heroImage: {
      src: './assets/matchguard/matchguard_catalog_hd.png',
      alt: 'MatchGuard verified-seller marketplace catalog desktop interface',
    },
    meta: {
      role: 'Backend Architect & Full-Stack Engineer',
      architecture: 'C# 13 / .NET 10 Modular Monolith · PostgreSQL',
      verification: '152 / 152 Automated Tests (SEC-01..SEC-13)',
      stackPrimary: 'ASP.NET Core · EF Core · Next.js 15 · xUnit',
    },
    thesis:
      'In informal Southeast Asian social commerce, buyers face account spoofing and non-delivery—yet traditional escrow triggers heavy banking integration and regulatory overhead. MatchGuard proves how strict domain boundaries, private identity verification, and a server-enforced order state machine can establish transparent trust without holding customer funds.',
    problem: {
      heading: 'Social commerce has a trust deficit—and escrow isn’t always viable',
      paragraphs: [
        'Buyers shopping across social feeds routinely send payments to unverified accounts with no reliable seller history, no tamper-proof review tie to an actual order, and no structured dispute trail when deliveries fail.',
        'At the same time, building an in-app wallet or custodial escrow layer for an early-stage regional marketplace introduces financial licensing hurdles, settlement risk, and payment-gateway lock-in. The product needed strong, auditable trust guarantees while staying strictly non-custodial.',
      ],
      painPoints: [
        {
          title: 'Identity & Reputation Hijacking',
          detail:
            'Bad actors can rename established storefronts or clone legitimate sellers unless identity proofs and name changes are strictly guarded.',
        },
        {
          title: 'Fake or Unverified Reviews',
          detail:
            'Open star-rating systems get gamed quickly when reviews aren’t cryptographically or relationally bound to a completed order.',
        },
        {
          title: 'Unilateral Order Tampering',
          detail:
            'If sellers can mark their own deliveries as completed without buyer confirmation, dispute records collapse before an admin can intervene.',
        },
      ],
    },
    constraints: {
      heading: 'Non-negotiable engineering boundaries',
      items: [
        {
          code: 'CON-01',
          label: 'Zero Platform Custody',
          detail:
            'Never hold buyer funds or run an in-app wallet; coordinate order states, delivery evidence, and accountability cleanly at the domain layer.',
        },
        {
          code: 'CON-02',
          label: 'Private Identity Storage',
          detail:
            'Seller National Registration Card (NRC) and business proofs must be stored outside the web root with magic-byte file validation and strict admin-only authorization.',
        },
        {
          code: 'CON-03',
          label: 'Explainable Trust Signals',
          detail:
            'Avoid opaque composite trust scores; expose factual, auditable metrics—verified tenure, completed orders, review average, and resolved complaints.',
        },
      ],
    },
    architecture: {
      heading: 'Modular Monolith with 13 enforced security invariants',
      intro:
        'Instead of over-engineering premature microservices, I structured MatchGuard as a clean .NET 10 Modular Monolith (Tasks T-01 through T-18) backed by PostgreSQL, EF Core migrations, RFC 7807 ProblemDetails error contracts, and Serilog structured logging.',
      diagramId: 'matchguard',
      decisions: [
        {
          num: '01',
          title: 'Server-Enforced Order State Machine (SEC-06..08)',
          tradeoff:
            'Allowing flexible client-driven status patches would simplify APIs but open IDOR and premature-completion exploits.',
          solution:
            'Every transition (Placed → Accepted → Shipped → Completed, plus Disputed) validates actor ownership server-side. Only the buyer can confirm receipt to move an order into Completed.',
        },
        {
          num: '02',
          title: 'Store Rename Re-Verification Guard (SEC-04)',
          tradeoff:
            'Instant storefront renames feel convenient, but enable verified sellers to transfer or disguise storefronts after building trust.',
          solution:
            'Modifying a verified store’s identity automatically triggers re-verification and logs an immutable admin audit entry.',
        },
        {
          num: '03',
          title: 'Transaction-Linked Review Constraint (SEC-09..11)',
          tradeoff:
            'Application-only checks can still race under concurrent submissions.',
          solution:
            'Enforced both domain authorization (buyer of a Completed order) and a PostgreSQL unique constraint guaranteeing at most one verified review per settled transaction.',
        },
      ],
    },
    gallery: {
      heading: 'Catalog & Verified Trust Interface',
      intro:
        'The Next.js 15 frontend surfaces seller verification clarity right at browsing time—pairing multi-filter search and price bounds with explicit buyer trust notices.',
      layout: 'single',
      plates: [
        {
          src: './assets/matchguard/matchguard_catalog_hd.png',
          alt: 'MatchGuard verified-seller marketplace catalog',
          label: 'PLATE 01 · MARKETPLACE CATALOG',
          caption:
            'Multi-filter catalog search with category pills, price bounds, and prominent buyer verification disclaimers clarifying non-custodial trust scope.',
        },
      ],
    },
    outcomes: {
      heading: 'Verified end-to-end before declaring MVP complete',
      metrics: [
        { value: '152', label: 'Automated Tests Passing (84 Unit · 68 Integration)' },
        { value: '13 / 13', label: 'Security Rules Verified (SEC-01 through SEC-13)' },
        { value: 'T-01..18', label: 'All Backend MVP Phases Shipped with 0 Vulnerabilities' },
      ],
      verifiedPoints: [
        '100% pass rate across 84 unit tests and 68 full HTTP/database integration tests verifying JWT + rotating refresh cookies, IDOR guards, seller quotas, reviews, and disputes.',
        'Production-safe demo seeder strictly isolated to Development mode alongside OpenAPI, Swagger UI, and Scalar API docs.',
      ],
      reflectionHeading: 'Honest Scope & Next Phase',
      reflections: [
        'Explicitly deferred SMS OTP gateways (D-01), mobile wallet rails like KBZPay/WavePay (D-02), and Burmese semantic pgvector search (D-04) until core trust invariants were proven under test.',
        'If scaling beyond pilot traffic, the modular domain boundaries allow extracting high-read catalog search or private document scanning into independent workers without rewriting core order invariants.',
      ],
    },
    fullStack: [
      'C# 13',
      '.NET 10',
      'ASP.NET Core',
      'Entity Framework Core',
      'PostgreSQL 16',
      'ASP.NET Core Identity',
      'JWT + Rotating Refresh Cookies',
      'xUnit',
      'Next.js 15',
      'Serilog',
    ],
  },

  dayofglow: {
    id: 'dayofglow',
    index: '02',
    title: 'DayofGlow',
    eyebrow: 'CELEBRATION MARKETPLACE & AI COPILOT',
    tagline:
      'Turning scattered Mandalay event planning into one Hybrid (Hire vs. DIY) studio powered by .NET 10 and Gemini 2.5 Flash.',
    year: '2026',
    repoLabel: 'Inspect Repository on GitHub',
    repoUrl: 'https://github.com/KyawZayYaHein/dayofglow-app',
    heroImage: {
      src: './assets/dayofglow/dayofglow_home.jpg',
      alt: 'DayofGlow Mandalay celebration marketplace landing screen',
    },
    meta: {
      role: 'Full-Stack & AI Systems Engineer',
      architecture: 'C# / .NET 10 Web API · React 19 · TanStack Start',
      verification: '33 Automated Tests · GitHub Actions CI · Docker',
      stackPrimary: 'EF Core · Supabase PostgreSQL · Gemini 2.5 Flash',
    },
    thesis:
      'Planning a Wedding, Graduation, Birthday, or အလှူ (Donation) in Mandalay usually forces families to bounce between dozens of Facebook pages, unpriced DMs, and disconnected checklists. DayofGlow unifies local creator discovery, Hybrid Hire-vs-DIY budget math, and an AI planning copilot that stays dependable even without external API keys.',
    problem: {
      heading: 'Event hosts rarely want 100% full-service OR 100% DIY',
      paragraphs: [
        'Traditional vendor directories assume you will hire professionals for every category, while generic checklist apps ignore local Myanmar event norms, MMK budgets, and real regional vendors.',
        'Families in Mandalay typically mix both: hiring a trusted local photographer and florist while handling invitations or family catering themselves. DayofGlow was designed around that Hybrid reality across 6 event types and 16 service categories.',
      ],
      painPoints: [
        {
          title: 'Opaque MMK Budgeting',
          detail:
            'Hosts struggle to estimate total celebration spend when vendor quotes live in private chat threads with no structured comparison.',
        },
        {
          title: 'Fragile AI-Dependent Demos',
          detail:
            'Many student AI apps crash completely the moment an API quota expires or an evaluator clones the repo without configuring paid keys.',
        },
        {
          title: 'Two-Sided Workflow Split',
          detail:
            'Local creators also need a focused portal to receive structured briefs and respond to leads rather than answering repetitive DMs.',
        },
      ],
    },
    constraints: {
      heading: 'Resilience & developer-experience goals',
      items: [
        {
          code: 'CON-01',
          label: 'Zero-Config Local Boot',
          detail:
            'Backend runs out-of-the-box with 20 seeded Mandalay creators using an automatic EF Core InMemory fallback whenever DATABASE_URL isn’t set.',
        },
        {
          code: 'CON-02',
          label: 'Deterministic AI Fallback',
          detail:
            'Gemini 2.5 Flash generates structured JSON itineraries and budget breakdowns, but seamlessly falls back to deterministic local planning logic offline.',
        },
        {
          code: 'CON-03',
          label: 'Cross-Stack CI Verification',
          detail:
            'Every push must pass both .NET 10 xUnit API tests and React 19 Vitest + ESLint + production build checks inside GitHub Actions.',
        },
      ],
    },
    architecture: {
      heading: 'Decoupled .NET 10 API + React 19 TanStack Start with graceful degradation',
      intro:
        'The backend isolates controllers (Vendors, VendorLeads, Bookings, Inquiries, Guidelines, Chat, Studio) from services handling Hybrid quotation math, Gemini 2.5 Flash prompts, and Supabase JWT role scoping.',
      diagramId: 'dayofglow',
      decisions: [
        {
          num: '01',
          title: 'Hybrid Hire-vs-DIY Quotation Engine',
          tradeoff:
            'Building separate Hire and DIY flows would duplicate budget tracking and force users to pick one extreme.',
          solution:
            'Modeled every celebration across 16 toggleable service categories so hosts can flip any single item between Creator Quote and DIY Checklist with live MMK recalculation.',
        },
        {
          num: '02',
          title: 'Dual Persistence Strategy (Supabase PostgreSQL + InMemory)',
          tradeoff:
            'Hard-requiring cloud Postgres slows down onboarding and automated CI test runs.',
          solution:
            'Configured EF Core to auto-apply Npgsql migrations when Supabase credentials are provided, while cleanly booting an in-memory seeded catalog locally.',
        },
        {
          num: '03',
          title: 'Structured JSON AI Copilot + Concept Studio',
          tradeoff:
            'Free-form chatbot walls of text are hard to act on when managing timelines and decor concepts.',
          solution:
            'Constrained Gemini 2.5 Flash outputs to typed itinerary/budget JSON alongside a multi-provider visual Concept Studio (NVIDIA FLUX.2 / fallback providers).',
        },
      ],
    },
    gallery: {
      heading: 'Warm Editorial Marketplace & Planning Entry',
      intro:
        'Designed to feel calm and celebratory rather than like a spreadsheet—letting Mandalay hosts step directly into guided planning or browse verified local creators.',
      layout: 'single',
      plates: [
        {
          src: './assets/dayofglow/dayofglow_home.jpg',
          alt: 'DayofGlow Mandalay celebration landing page',
          label: 'PLATE 01 · CELEBRATION STUDIO ENTRY',
          caption:
            'Clear dual entry paths (“Plan step by step” vs. “Browse creators”) paired with top-level navigation to Creators, Planner, Timeline, and AI Studio.',
        },
      ],
    },
    outcomes: {
      heading: 'Verified full-stack pipeline ready for container deployment',
      metrics: [
        { value: '33', label: 'Automated Tests Passing (10 xUnit + 23 Vitest)' },
        { value: '6 × 16', label: 'Mandalay Event Types × Service Categories' },
        { value: 'CI + Docker', label: 'GitHub Actions + Multi-Stage Render Container' },
      ],
      verifiedPoints: [
        'Backend xUnit suite validates bookings, creator leads, reviews, inquiries, AI studio fallbacks, and Supabase JWT claims.',
        'Frontend Vitest + ESLint + production build run automatically on every commit via GitHub Actions.',
      ],
      reflectionHeading: 'Key Architectural Takeaway',
      reflections: [
        'Designing deterministic fallbacks for both database seeding and AI generation wasn’t extra boilerplate—it made local debugging, CI tests, and live demos dramatically faster and immune to third-party outages.',
        'Next iteration would focus on creator availability calendars and localized Burmese/English copy parity across every quotation template.',
      ],
    },
    fullStack: [
      'C# / .NET 10',
      'ASP.NET Core Web API',
      'EF Core',
      'Supabase PostgreSQL',
      'React 19',
      'TypeScript',
      'TanStack Start & Router',
      'TanStack Query',
      'Tailwind CSS v4',
      'Gemini 2.5 Flash',
      'xUnit',
      'Vitest',
      'Docker',
      'GitHub Actions',
    ],
  },

  baganetic: {
    id: 'baganetic',
    index: '03',
    title: 'Baganetic',
    eyebrow: 'FULL-STACK TRAVEL PLATFORM & A* ENGINE',
    tagline:
      'Algorithmic temple route planning, pagoda-grounded AI guidance, and secure admin operations for Bagan’s heritage plain.',
    year: '2026',
    repoLabel: 'Inspect Repository on GitHub',
    repoUrl: 'https://github.com/KyawZayYaHein/Baganetic',
    heroImage: {
      src: './assets/baganetic/web_home.png',
      alt: 'Baganetic web travel platform over misty Bagan temples',
    },
    meta: {
      role: 'Full-Stack Developer & Designer',
      architecture: 'Node.js / Express 5 · Python / Flask · MongoDB',
      verification: 'Grade A — Highest Cohort Award (MIIT)',
      stackPrimary: 'Leaflet · Custom A* Routing · JWT · Admin CRUD',
    },
    thesis:
      'Exploring Bagan’s ancient temples means navigating dusty intersections across hundreds of monuments where generic tourist blogs fail to connect historical context with shortest-path road routing. Baganetic combines an Express 5 core API, a Python/Flask AI travel assistant, custom A* routing over real road data, and a hardened admin dashboard.',
    problem: {
      heading: 'Connecting heritage storytelling with real road-graph optimization',
      paragraphs: [
        'Travelers visiting Bagan often jump between static map pins and long history articles without knowing the most efficient route between temples like Ananda, Thatbyinnyu, Dhammayangyi, and Sulamani.',
        'Meanwhile, maintaining accurate pagoda metadata, coordinates, and visitor advisories required a dependable internal admin workflow—not hardcoded JSON files.',
      ],
      painPoints: [
        {
          title: 'Disconnected Maps & History',
          detail:
            'Generic mapping tools don’t surface architectural history, built dates, or curated multi-temple loops tailored to Bagan.',
        },
        {
          title: 'Opaque Routing & Heuristic Accuracy',
          detail:
            'Route suggestions needed to compute provably optimal shortest paths over real Bagan road distances without bloated external paid routing APIs.',
        },
        {
          title: 'Unsecured Admin Operations',
          detail:
            'Content updates needed role-protected CRUD, validation, rate limiting, health monitoring, and audit logs to prevent accidental or malicious corruption.',
        },
      ],
    },
    constraints: {
      heading: 'Academic rigor meets real web security',
      items: [
        {
          code: 'CON-01',
          label: 'Admissible A* Heuristic',
          detail:
            'Calibrated the Euclidean pixel-to-kilometer heuristic (0.008 km/px) strictly below the minimum road ratio so A* guarantees optimal paths.',
        },
        {
          code: 'CON-02',
          label: 'Polyglot Service Split',
          detail:
            'Paired Node.js / Express 5 + MongoDB for core web/auth/admin APIs with a dedicated Python / Flask service for the pagoda-grounded AI assistant.',
        },
        {
          code: 'CON-03',
          label: 'Defense-in-Depth Web Hardening',
          detail:
            'Enforced JWT auth, input validation, rate limiting, security headers, health checks, and browser-based admin activity logs.',
        },
      ],
    },
    architecture: {
      heading: 'Express 5 Core + Flask AI Service + Calibrated A* Engine',
      intro:
        'Test the live calibrated A* shortest-path graph right below—the same admissible heuristic and pagoda road-network weights built for Baganetic.',
      diagramId: 'baganetic',
      decisions: [
        {
          num: '01',
          title: 'Custom A* Over Bagan Road Graph',
          tradeoff:
            'Third-party routing APIs require billing accounts and break easily in low-connectivity or API-restricted regions.',
          solution:
            'Implemented a fast, deterministic A* engine directly over curated Bagan temple intersections, minimizing evaluated nodes while guaranteeing shortest road distance.',
        },
        {
          num: '02',
          title: 'Full Browser Admin Dashboard with Audit Trails',
          tradeoff:
            'Direct database edits are faster during prototyping but fail real-world maintainability criteria.',
          solution:
            'Built complete admin CRUD workflows with validation, health monitoring, and timestamped activity logs so every catalog edit is traceable.',
        },
      ],
    },
    gallery: {
      heading: 'Heritage-Rooted Web Presentation',
      intro:
        'Visual direction grounded in Bagan’s golden-hour mist—establishing atmosphere without sacrificing fast navigation into the interactive map and planner.',
      layout: 'single',
      plates: [
        {
          src: './assets/baganetic/web_home.png',
          alt: 'Baganetic web landing interface over misty Bagan temples',
          label: 'PLATE 01 · BAGANETIC WEB LANDING',
          caption:
            'Full-bleed Bagan temple horizon welcoming visitors into interactive pagoda discovery, A* shortest-route planning, and the AI travel assistant.',
        },
      ],
    },
    outcomes: {
      heading: 'Highest academic recognition in the cohort',
      metrics: [
        { value: 'Grade A', label: 'Highest Grade in Cohort · MIIT Special Project' },
        { value: '2 Services', label: 'Express 5 Core API + Python/Flask AI Assistant' },
        { value: 'A* Optimal', label: 'Admissible Heuristic Road-Graph Routing' },
      ],
      verifiedPoints: [
        'Achieved Grade A—the highest grade in the cohort—for the university web special project.',
        'Directly laid the algorithmic and domain foundation for Baganetic Mobile, which went on to win a Team Special Award at MIIT Project Show 2026.',
      ],
      reflectionHeading: 'What This Project Taught Me',
      reflections: [
        'Building both the web platform and its later Flutter offline-first sibling showed how dramatically connectivity constraints reshape architecture: moving from server-backed MongoDB to local SQLite + cached tiles changed every data flow.',
      ],
    },
    fullStack: [
      'Node.js',
      'Express 5',
      'Python / Flask',
      'MongoDB',
      'Mongoose',
      'Leaflet',
      'A* Pathfinding',
      'JWT Auth',
      'EJS',
      'HTML5 / CSS3',
    ],
  },

  'baganetic-mobile': {
    id: 'baganetic-mobile',
    index: '04',
    title: 'Baganetic Mobile',
    eyebrow: 'OFFLINE-FIRST FLUTTER TRAVEL COMPANION',
    tagline:
      'Bringing Bagan navigation, cached map tiles, and on-device A* routing into an offline-first Flutter app built for real signal drops.',
    year: '2026',
    repoLabel: 'Inspect Repository on GitHub',
    repoUrl: 'https://github.com/KyawZayYaHein/BaganeticMobileApp',
    heroImage: {
      src: './assets/mobile/golden_hour_showcase.jpg',
      alt: 'Baganetic Mobile Flutter app showcase screens',
      isStrip: true,
      stripImages: [
        { src: './assets/mobile/baganetic_mobile_home.png', alt: 'Baganetic Mobile home screen' },
        { src: './assets/mobile/baganetic_mobile_map.png', alt: 'Baganetic Mobile offline A* map' },
        { src: './assets/mobile/baganetic_mobile_community.png', alt: 'Baganetic Mobile temple details' },
      ],
    },
    meta: {
      role: 'Flutter Developer & UI/UX Designer (Team of 2)',
      architecture: 'Flutter / Dart · SQLite / Sqflite · Firebase & Firestore',
      verification: 'Team Special Award — MIIT Project Show 2026',
      stackPrimary: 'Provider · Offline Map Tiles · On-Device A* · EN/MM',
    },
    thesis:
      'Tourists riding e-bikes through Old Bagan regularly lose mobile data right when they need directions most. Baganetic Mobile re-engineered the travel companion around an offline-first architecture—pairing SQLite local storage, cached OpenStreetMap tiles, and on-device A* routing with Firebase cloud features when signal returns.',
    problem: {
      heading: 'Cloud-only travel apps fail the moment rural signal drops',
      paragraphs: [
        'While the Baganetic web app worked well on stable desktop/Wi-Fi connections, real travelers in Bagan navigate from their phones on unpaved temple trails with patchy 3G/4G coverage.',
        'At the same time, both international visitors and local Myanmar travelers needed smooth English/Myanmar switching, trip checklists, and community road-safety warnings.',
      ],
      painPoints: [
        {
          title: 'Dead Maps in Low-Signal Zones',
          detail:
            'Standard map widgets turn into blank grey tiles the second a rider passes behind dense temple clusters.',
        },
        {
          title: 'Online-Only Route Computation',
          detail:
            'Server-dependent routing leaves travelers stranded when they decide to detour between pagodas offline.',
        },
        {
          title: 'Single-Language Friction',
          detail:
            'Serving both local Myanmar visitors and international travelers requires first-class EN/MM localization without restarting the app.',
        },
      ],
    },
    constraints: {
      heading: 'Designing for unreliable connectivity first',
      items: [
        {
          code: 'CON-01',
          label: 'Zero-Signal Core Navigation',
          detail:
            'Pagoda catalog data, cached OpenStreetMap tiles, and A* shortest-path calculation must all execute locally on-device via SQLite/Sqflite.',
        },
        {
          code: 'CON-02',
          label: 'Guest + Email Auth Flexibility',
          detail:
            'Travelers should explore immediately in guest mode, while Firebase Auth + Firestore power saved itineraries and community road-safety reports.',
        },
        {
          code: 'CON-03',
          label: 'Cohesive Bilingual UI',
          detail:
            'Provider state management coordinates live English/Myanmar UI switching without breaking typography or card layouts.',
        },
      ],
    },
    architecture: {
      heading: 'Hybrid Local-First Engine (SQLite + Tile Cache) ↔ Firebase Cloud Sync',
      intro:
        'Separating offline-critical data from cloud-enhanced community features allowed the app to stay responsive on a slow or disconnected phone while still delivering real-time road-safety alerts online.',
      diagramId: 'baganetic-mobile',
      decisions: [
        {
          num: '01',
          title: 'SQLite Local Mirror + Cached OpenStreetMap Tiles',
          tradeoff:
            'Bundling and caching map tiles increases initial storage footprint slightly compared to pure network streaming.',
          solution:
            'Scoped tile caching specifically to the Bagan archaeological zone and backed temple data with Sqflite so navigation stays instant offline.',
        },
        {
          num: '02',
          title: 'On-Device A* Routing Engine in Dart',
          tradeoff:
            'Porting graph search to Dart meant maintaining algorithm parity with the web version.',
          solution:
            'Executed A* directly on the mobile device against the local road graph—eliminating network round-trips and making route recalculations sub-second.',
        },
      ],
    },
    gallery: {
      heading: 'Complete Mobile Flow — Discovery, Offline Map & Details',
      intro:
        'Four core screens from the Flutter build demonstrating warm heritage visual cohesion, offline shortest-path routing, pagoda browsing, and detailed historical views.',
      layout: 'mobile-grid',
      plates: [
        {
          src: './assets/mobile/baganetic_mobile_home.png',
          alt: 'Baganetic Mobile home screen',
          label: '01 · HOME & CURATED PICKS',
          caption: 'Quick entry to popular Bagan pagodas, trip tools, and localized discovery.',
        },
        {
          src: './assets/mobile/baganetic_mobile_pagodas.png',
          alt: 'Baganetic Mobile pagodas directory',
          label: '02 · PAGODA DIRECTORY',
          caption: 'Offline-cached catalog backed by SQLite for instant browsing without signal.',
        },
        {
          src: './assets/mobile/baganetic_mobile_map.png',
          alt: 'Baganetic Mobile interactive shortest-path map',
          label: '03 · ON-DEVICE A* MAP',
          caption: 'Cached OpenStreetMap tiles with live on-device shortest-path rendering.',
        },
        {
          src: './assets/mobile/baganetic_mobile_community.png',
          alt: 'Baganetic Mobile temple details and saved-place controls',
          label: '04 · DETAILS & SAVED TRIPS',
          caption: 'Historical background, saved-place controls, and community road reports.',
        },
      ],
    },
    outcomes: {
      heading: 'Recognized at MIIT Project Show 2026',
      metrics: [
        { value: 'Special Award', label: 'Team Special Award · MIIT Project Show 2026' },
        { value: '100% Offline', label: 'SQLite + Cached Tiles + On-Device A* Routing' },
        { value: 'EN / MM', label: 'Full Bilingual Localization via Provider' },
      ],
      verifiedPoints: [
        'Received a Team Special Award at MIIT Project Show 2026 (issued 19 August 2026 by Rector Dr. Win Aye for “Smart Route & Info Guide for Bagan Pagodas”; awarded to Mg Kyaw Zay Ya Hein & Ma Phyu Hnin Aung).',
        'Combined guest/email Firebase Authentication, Firestore community road-safety reports, SQLite offline caching, and on-device A* routing in one production-oriented Flutter build.',
      ],
      reflectionHeading: 'Engineering Reflection',
      reflections: [
        'Offline-first isn’t a feature you bolt on at the end—it dictates your data schema, map tile strategy, and UX empty/offline states from day one.',
      ],
    },
    fullStack: [
      'Flutter',
      'Dart',
      'Firebase Authentication',
      'Cloud Firestore',
      'SQLite / Sqflite',
      'Provider',
      'Cached OSM Tiles',
      'On-Device A* Routing',
      'EN / MM Localization',
    ],
  },

  memoora: {
    id: 'memoora',
    index: '05',
    title: 'Memoora',
    eyebrow: 'PRODUCT DESIGN SYSTEM & HACKATHON PROTOTYPE',
    tagline:
      'A 50+ screen AI dream-journaling design system engineered for half-awake voice capture, symbolic insight, and clean developer handoff.',
    year: '2026',
    repoLabel: 'Open Prototype in Figma',
    repoUrl: 'https://www.figma.com/design/nVQEGdm4VUMBKmwo45Vdj2/Dream-Chasers',
    heroImage: {
      src: './assets/memoora/memoora_details.png',
      alt: 'Memoora AI dream journaling screens',
      isStrip: true,
      stripImages: [
        { src: './assets/memoora/memoora_home.png', alt: 'Memoora home dream feed' },
        { src: './assets/memoora/memoora_record_voice.png', alt: 'Memoora voice recording screen' },
        { src: './assets/memoora/memoora_insight.png', alt: 'Memoora weekly insight screen' },
      ],
    },
    meta: {
      role: 'Lead UI/UX Designer & System Architect (Team of 4)',
      architecture: 'Figma Token System · 50+ Screens · Auto-Layout',
      verification: 'Joint 2nd Place — 1-Month Product Hackathon',
      stackPrimary: 'Figma · Design Tokens · Prototyping · Dev Handoff',
    },
    thesis:
      'Dreams fade within minutes of waking up—so a journaling app with heavy forms or harsh screens loses the user before they finish a sentence. Co-designed in a 4-person hackathon team, Memoora pairs frictionless voice capture with AI symbolic analysis inside a cohesive 50+ screen “dreamscape” design system built for real engineering handoff.',
    problem: {
      heading: 'Capturing fragile memories before they evaporate',
      paragraphs: [
        'People who want to track recurring dreams or emotional themes abandon standard note apps because typing groggily at 6 AM is tedious and raw text notes never reveal patterns over time.',
        'From a team perspective, four designers/builders working across a 1-month hackathon sprint risked shipping visually inconsistent screens unless anchored by a disciplined component library.',
      ],
      painPoints: [
        {
          title: 'High Morning Capture Friction',
          detail:
            'Multi-step forms and tiny text inputs cause users to forget key dream imagery before recording it.',
        },
        {
          title: 'Unstructured Journal Archives',
          detail:
            'Pages of plain text make it impossible to spot recurring symbols, emotions, or weekly sleep-mood trends.',
        },
        {
          title: 'Hackathon Visual Drift',
          detail:
            'Without shared color tokens, type scales, and auto-layout components, 50+ screens quickly fracture into inconsistent UI patterns.',
        },
      ],
    },
    constraints: {
      heading: 'Design-system discipline under a 1-month sprint',
      items: [
        {
          code: 'CON-01',
          label: 'One-Tap Voice Entry',
          detail:
            'Voice recording must be reachable immediately from the home canvas with calm visual feedback suitable for low-light waking moments.',
        },
        {
          code: 'CON-02',
          label: 'Token-First Consistency',
          detail:
            'Defined semantic color tokens, typography scale, iconography, and reusable components upfront before scaling to 50+ screens.',
        },
        {
          code: 'CON-03',
          label: 'Developer-Ready Handoff',
          detail:
            'Structured auto-layout frames, explicit interactive states, and clean spacing grids so engineers can translate directly into Flutter or React Native.',
        },
      ],
    },
    architecture: {
      heading: 'Capture → AI Symbolic Extraction → Weekly Emotional Insights',
      intro:
        'Every visual decision served both emotional calm and structured engineering handoff—balancing soft dawn/lavender gradients with crisp, legible hierarchy and reusable tokens.',
      diagramId: 'memoora',
      decisions: [
        {
          num: '01',
          title: 'Voice-First Capture Paired with Text Fallback',
          tradeoff:
            'Voice-only flows fail in quiet shared rooms, while text-only flows create friction on waking.',
          solution:
            'Made voice capture the primary one-tap hero flow with a seamless switch to text entry, feeding identically into AI transcription and symbol tagging.',
        },
        {
          num: '02',
          title: 'Structured Visual Token System Across 50+ Screens',
          tradeoff:
            'Investing early sprint days in tokens slows down screen #1, but multiplies team speed on screens #10–#50.',
          solution:
            'Built a documented color token palette, component variants, and navigation rails that kept all four team members aligned through final judging.',
        },
      ],
    },
    gallery: {
      heading: 'Design System Tokens & Core User Flows',
      intro:
        'Explore the documented Memoora color token system alongside the core dream-capture, AI symbol detail, and weekly pattern insight screens.',
      layout: 'figma-showcase',
      plates: [
        {
          src: './assets/memoora/memoora_colors.png',
          alt: 'Memoora Figma design system color tokens',
          label: 'SYSTEM · COLOR TOKEN ARCHITECTURE',
          caption:
            'Semantic dreamscape color tokens governing surfaces, accents, and contrast across all 50+ screens.',
        },
        {
          src: './assets/memoora/memoora_home.png',
          alt: 'Memoora home screen',
          label: '01 · DREAM FEED HOME',
          caption: 'Calm daily archive with quick-access voice capture and mood tags.',
        },
        {
          src: './assets/memoora/memoora_record_voice.png',
          alt: 'Memoora voice recording flow',
          label: '02 · WAKE-UP VOICE CAPTURE',
          caption: 'Low-friction audio capture designed for half-awake morning entry.',
        },
        {
          src: './assets/memoora/memoora_details.png',
          alt: 'Memoora dream details and AI symbol analysis',
          label: '03 · AI SYMBOL ANALYSIS',
          caption: 'Structured breakdown of extracted dream symbols, themes, and meanings.',
        },
        {
          src: './assets/memoora/memoora_insight.png',
          alt: 'Memoora weekly insight charts',
          label: '04 · WEEKLY INSIGHT PATTERNS',
          caption: 'Longitudinal charts surfacing recurring moods and dream motifs over time.',
        },
      ],
    },
    outcomes: {
      heading: 'Awarded Joint 2nd Place in the 1-Month Hackathon',
      metrics: [
        { value: 'Joint 2nd', label: '1-Month Product Hackathon (Team of 4)' },
        { value: '50+', label: 'Componentized Mobile UI/UX Screens' },
        { value: 'Full Kit', label: 'Tokens, Flows, Interactive Prototype & Dev Handoff' },
      ],
      verifiedPoints: [
        'Co-designed and delivered a complete interactive Figma prototype and developer handoff library with a four-person team.',
        'Awarded Joint 2nd Place for product cohesion, visual craft, and end-to-end user-flow completeness.',
      ],
      reflectionHeading: 'Design-to-Engineering Lesson',
      reflections: [
        'Being an engineer myself shaped how I built the Figma file: naming components semantically and respecting strict auto-layout constraints made every screen immediately buildable instead of a decorative Dribbble shot.',
      ],
    },
    fullStack: [
      'Figma',
      'Design Systems',
      'Design Tokens',
      'Auto-Layout Components',
      'Interactive Prototyping',
      'User Flows',
      'Mobile UX',
      'Developer Handoff',
    ],
  },
};

export const CASE_STUDY_ORDER = [
  'matchguard',
  'dayofglow',
  'baganetic',
  'baganetic-mobile',
  'memoora',
] as const;
