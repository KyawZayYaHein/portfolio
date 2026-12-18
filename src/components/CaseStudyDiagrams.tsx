import { BaganAStarLab } from './BaganAStarLab';

interface CaseStudyDiagramProps {
  diagramId: 'matchguard' | 'dayofglow' | 'baganetic' | 'baganetic-mobile' | 'memoora';
}

function DiagramFrame({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="theater-grid-bg border border-[var(--theater-hairline)] p-5 sm:p-7"
      style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--theater-hairline)] pb-3">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--theater-lavender)]">
          {title}
        </span>
        <span className="font-mono-tech text-[10.5px] tracking-[0.08em] text-[var(--theater-muted)]">
          {subtitle}
        </span>
      </div>
      <div className="overflow-x-auto">{children}</div>
    </div>
  );
}

export function CaseStudyDiagram({ diagramId }: CaseStudyDiagramProps) {
  if (diagramId === 'matchguard') {
    return (
      <DiagramFrame
        title="SYSTEM TOPOLOGY // MATCHGUARD .NET 10 MODULAR MONOLITH"
        subtitle="NON-CUSTODIAL · SEC-01..SEC-13"
      >
        <svg
          viewBox="0 0 780 300"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="MatchGuard modular monolith and non-custodial security boundary architecture"
        >
          <defs>
            <marker
              id="mg-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#A5B4FC" />
            </marker>
          </defs>

          {/* Client Box */}
          <rect x="16" y="88" width="150" height="114" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
          <text x="91" y="114" textAnchor="middle" fill="#DCC5FF" fontSize="10" className="font-mono-tech">
            CLIENT LAYER
          </text>
          <text x="91" y="138" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600" className="font-display">
            Next.js 15
          </text>
          <text x="91" y="160" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">
            Buyer · Seller · Admin
          </text>
          <text x="91" y="180" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">
            JWT + Rotating Cookie
          </text>

          {/* Arrow Client -> API */}
          <line x1="166" y1="145" x2="214" y2="145" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#mg-arrow)" />

          {/* Modular Monolith Container */}
          <rect
            x="220"
            y="22"
            width="340"
            height="254"
            fill="#0F0C26"
            stroke="#7447C8"
            strokeWidth="1.5"
            strokeDasharray="5 3"
          />
          <text x="236" y="44" fill="#DCC5FF" fontSize="10.5" className="font-mono-tech">
            ASP.NET CORE (.NET 10) MODULAR MONOLITH
          </text>

          {/* 4 Domain Modules */}
          <rect x="236" y="60" width="146" height="84" fill="#18133A" stroke="rgba(220,197,255,0.32)" strokeWidth="1" />
          <text x="248" y="81" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">SEC-01..05</text>
          <text x="248" y="101" fill="#FFFFFF" fontSize="12.5" fontWeight="600" className="font-body">Identity &amp; NRC</text>
          <text x="248" y="120" fill="#A49DC4" fontSize="9.5" className="font-mono-tech">Re-verify on rename</text>

          <rect x="398" y="60" width="146" height="84" fill="#18133A" stroke="rgba(220,197,255,0.32)" strokeWidth="1" />
          <text x="410" y="81" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">CATALOG + QUOTA</text>
          <text x="410" y="101" fill="#FFFFFF" fontSize="12.5" fontWeight="600" className="font-body">Stores &amp; Plans</text>
          <text x="410" y="120" fill="#A49DC4" fontSize="9.5" className="font-mono-tech">Tier listing limits</text>

          <rect x="236" y="162" width="146" height="94" fill="#21174E" stroke="#DCC5FF" strokeWidth="1.3" />
          <text x="248" y="183" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">SEC-06..08</text>
          <text x="248" y="203" fill="#FFFFFF" fontSize="12.5" fontWeight="600" className="font-body">Order State Engine</text>
          <text x="248" y="222" fill="#C9C1E3" fontSize="9" className="font-mono-tech">Placed→Acc→Ship→Done</text>
          <text x="248" y="239" fill="#A5B4FC" fontSize="9" className="font-mono-tech">Buyer-only confirm</text>

          <rect x="398" y="162" width="146" height="94" fill="#18133A" stroke="rgba(220,197,255,0.32)" strokeWidth="1" />
          <text x="410" y="183" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">SEC-09..13</text>
          <text x="410" y="203" fill="#FFFFFF" fontSize="12.5" fontWeight="600" className="font-body">Reviews &amp; Audit</text>
          <text x="410" y="222" fill="#A49DC4" fontSize="9" className="font-mono-tech">1 review / order</text>
          <text x="410" y="239" fill="#A49DC4" fontSize="9" className="font-mono-tech">Immutable dispute log</text>

          {/* Arrows API -> Storage */}
          <line x1="560" y1="98" x2="606" y2="98" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#mg-arrow)" />
          <line x1="560" y1="205" x2="606" y2="205" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#mg-arrow)" />

          {/* PostgreSQL Box */}
          <rect x="612" y="48" width="152" height="98" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
          <text x="688" y="74" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">RELATIONAL STORE</text>
          <text x="688" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600" className="font-display">PostgreSQL 16</text>
          <text x="688" y="120" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">EF Core · Unique Keys</text>

          {/* Private Evidence Box */}
          <rect x="612" y="164" width="152" height="92" fill="#120F2B" stroke="#DCC5FF" strokeWidth="1.2" />
          <text x="688" y="188" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">OFF-WEBROOT VAULT</text>
          <text x="688" y="211" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" className="font-display">Private Evidence</text>
          <text x="688" y="233" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">Magic-byte NRC checks</text>
        </svg>
      </DiagramFrame>
    );
  }

  if (diagramId === 'dayofglow') {
    return (
      <DiagramFrame
        title="RESILIENT FULL-STACK FLOW // DAYOFGLOW HYBRID AI STUDIO"
        subtitle="ZERO-CONFIG FALLBACKS · 33 TESTS IN CI"
      >
        <svg
          viewBox="0 0 780 280"
          className="h-auto w-full min-w-[640px]"
          role="img"
          aria-label="DayofGlow React 19, .NET 10 API, Supabase PostgreSQL and Gemini 2.5 Flash fallback architecture"
        >
          <defs>
            <marker id="dg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#DCC5FF" />
            </marker>
          </defs>

          {/* Frontend */}
          <rect x="16" y="76" width="184" height="128" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
          <text x="108" y="102" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">FRONTEND APP</text>
          <text x="108" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="600" className="font-display">React 19 + TanStack</text>
          <text x="108" y="150" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">Creators · Planner · AI Studio</text>
          <text x="108" y="172" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">23 Vitest + ESLint Checks</text>

          <line x1="200" y1="140" x2="252" y2="140" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#dg-arrow)" />

          {/* Backend */}
          <rect x="258" y="54" width="218" height="172" fill="#1C1442" stroke="#DCC5FF" strokeWidth="1.4" />
          <text x="367" y="80" textAnchor="middle" fill="#DCC5FF" fontSize="10" className="font-mono-tech">C# / .NET 10 WEB API</text>
          <text x="367" y="105" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600" className="font-display">Hybrid Quotation Core</text>
          <line x1="278" y1="120" x2="456" y2="120" stroke="rgba(220,197,255,0.22)" />
          <text x="367" y="142" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">6 Event Types × 16 Categories</text>
          <text x="367" y="164" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">Hire vs. DIY MMK Math</text>
          <text x="367" y="186" textAnchor="middle" fill="#A5B4FC" fontSize="10" className="font-mono-tech">Supabase JWT Role Scoping</text>
          <text x="367" y="208" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">10 xUnit Tests · Docker Ready</text>

          {/* Split arrows to Data & AI */}
          <line x1="476" y1="100" x2="530" y2="86" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#dg-arrow)" />
          <line x1="476" y1="180" x2="530" y2="194" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#dg-arrow)" />

          {/* Persistence + Fallback */}
          <rect x="536" y="32" width="226" height="100" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
          <text x="649" y="56" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">PERSISTENCE LAYER</text>
          <text x="649" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" className="font-display">Supabase PostgreSQL</text>
          <text x="649" y="104" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">↳ Auto InMemory Seed (20 Creators)</text>

          {/* AI + Fallback */}
          <rect x="536" y="150" width="226" height="100" fill="#120F2B" stroke="#DCC5FF" strokeWidth="1.2" />
          <text x="649" y="174" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">AI COPILOT &amp; STUDIO</text>
          <text x="649" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" className="font-display">Gemini 2.5 + FLUX.2</text>
          <text x="649" y="222" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">↳ Deterministic Offline JSON Fallback</text>
        </svg>
      </DiagramFrame>
    );
  }

  if (diagramId === 'baganetic') {
    return (
      <div className="space-y-6">
        <DiagramFrame
          title="DUAL-SERVICE ARCHITECTURE // EXPRESS 5 + FLASK AI + A* GRAPH"
          subtitle="GRADE A · HIGHEST COHORT MARK"
        >
          <svg
            viewBox="0 0 780 200"
            className="h-auto w-full min-w-[620px]"
            role="img"
            aria-label="Baganetic Express 5, MongoDB, Python Flask AI assistant and A* routing architecture"
          >
            <defs>
              <marker id="bg-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#DCC5FF" />
              </marker>
            </defs>

            <rect x="16" y="42" width="175" height="114" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
            <text x="103" y="68" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">BROWSER CLIENT</text>
            <text x="103" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="600" className="font-display">EJS + Leaflet Map</text>
            <text x="103" y="118" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">A* Route UI · Admin Panel</text>

            <line x1="191" y1="99" x2="246" y2="99" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#bg-arrow)" />

            <rect x="252" y="34" width="224" height="130" fill="#1C1442" stroke="#DCC5FF" strokeWidth="1.4" />
            <text x="364" y="60" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">CORE WEB API</text>
            <text x="364" y="86" textAnchor="middle" fill="#FFFFFF" fontSize="14.5" fontWeight="600" className="font-display">Node.js · Express 5</text>
            <text x="364" y="110" textAnchor="middle" fill="#C9C1E3" fontSize="9.5" className="font-mono-tech">JWT Auth · Rate Limiting</text>
            <text x="364" y="132" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">CRUD · Audit Logs · Health</text>

            <line x1="476" y1="74" x2="534" y2="62" stroke="#A5B4FC" strokeWidth="1.4" markerEnd="url(#bg-arrow)" />
            <line x1="476" y1="126" x2="534" y2="140" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#bg-arrow)" />

            <rect x="540" y="22" width="222" height="72" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.2" />
            <text x="651" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" className="font-display">MongoDB / Mongoose</text>
            <text x="651" y="70" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">Pagodas · Users · Activity Logs</text>

            <rect x="540" y="110" width="222" height="72" fill="#120F2B" stroke="#DCC5FF" strokeWidth="1.2" />
            <text x="651" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="600" className="font-display">Python / Flask AI</text>
            <text x="651" y="158" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">Pagoda-Grounded Travel Assistant</text>
          </svg>
        </DiagramFrame>

        {/* Live Interactive A* Pathfinder embedded inside the Case Study */}
        <BaganAStarLab />
      </div>
    );
  }

  if (diagramId === 'baganetic-mobile') {
    return (
      <DiagramFrame
        title="OFFLINE-FIRST MOBILE ARCHITECTURE // BAGANETIC FLUTTER"
        subtitle="TEAM SPECIAL AWARD · MIIT PROJECT SHOW 2026"
      >
        <svg
          viewBox="0 0 780 265"
          className="h-auto w-full min-w-[620px]"
          role="img"
          aria-label="Baganetic Mobile offline-first SQLite and Firebase sync architecture"
        >
          <defs>
            <marker id="bm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#DCC5FF" />
            </marker>
          </defs>

          {/* Flutter App Shell */}
          <rect x="16" y="54" width="206" height="156" fill="#1C1442" stroke="#DCC5FF" strokeWidth="1.4" />
          <text x="119" y="80" textAnchor="middle" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">FLUTTER / DART CLIENT</text>
          <text x="119" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="600" className="font-display">Provider State</text>
          <text x="119" y="132" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">EN / MM Localization</text>
          <text x="119" y="154" textAnchor="middle" fill="#C9C1E3" fontSize="10" className="font-mono-tech">Trip Planner &amp; Map UI</text>
          <text x="119" y="178" textAnchor="middle" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">Guest or Email Session</text>

          {/* Split to Offline vs Cloud */}
          <line x1="222" y1="96" x2="296" y2="76" stroke="#DCC5FF" strokeWidth="1.5" markerEnd="url(#bm-arrow)" />
          <line x1="222" y1="166" x2="296" y2="188" stroke="#A5B4FC" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#bm-arrow)" />

          {/* Offline Layer (Primary) */}
          <rect x="302" y="24" width="460" height="106" fill="#120F2B" stroke="#DCC5FF" strokeWidth="1.3" />
          <text x="322" y="48" fill="#DCC5FF" fontSize="10" className="font-mono-tech">
            OFFLINE-FIRST CORE (WORKS AT ZERO SIGNAL)
          </text>
          <rect x="322" y="62" width="132" height="52" fill="#1D1645" stroke="rgba(220,197,255,0.3)" />
          <text x="388" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" className="font-body">SQLite / Sqflite</text>
          <text x="388" y="102" textAnchor="middle" fill="#A49DC4" fontSize="9" className="font-mono-tech">Local Pagoda DB</text>

          <rect x="466" y="62" width="132" height="52" fill="#1D1645" stroke="rgba(220,197,255,0.3)" />
          <text x="532" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" className="font-body">OSM Tile Cache</text>
          <text x="532" y="102" textAnchor="middle" fill="#A49DC4" fontSize="9" className="font-mono-tech">Bagan Zone Tiles</text>

          <rect x="610" y="62" width="134" height="52" fill="#1D1645" stroke="rgba(220,197,255,0.3)" />
          <text x="677" y="85" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" className="font-body">On-Device A*</text>
          <text x="677" y="102" textAnchor="middle" fill="#A49DC4" fontSize="9" className="font-mono-tech">Local Dart Graph</text>

          {/* Cloud Layer (Opportunistic) */}
          <rect x="302" y="148" width="460" height="92" fill="#120F2B" stroke="#A5B4FC" strokeWidth="1.1" strokeDasharray="5 3" />
          <text x="322" y="172" fill="#A5B4FC" fontSize="10" className="font-mono-tech">
            CLOUD SYNC LAYER (WHEN CONNECTIVITY RETURNS)
          </text>
          <text x="322" y="198" fill="#FFFFFF" fontSize="13" fontWeight="600" className="font-body">
            Firebase Authentication + Cloud Firestore
          </text>
          <text x="322" y="220" fill="#938BB4" fontSize="9.5" className="font-mono-tech">
            Community Road-Safety Reports · Cloud Saved Trips · AI Travel Assistant
          </text>
        </svg>
      </DiagramFrame>
    );
  }

  // Memoora Design System & Product Flow
  return (
    <DiagramFrame
      title="PRODUCT EXPERIENCE & TOKEN SYSTEM // MEMOORA (50+ SCREENS)"
      subtitle="JOINT 2ND PLACE · 1-MONTH HACKATHON"
    >
      <svg
        viewBox="0 0 780 230"
        className="h-auto w-full min-w-[620px]"
        role="img"
        aria-label="Memoora dream capture to AI insight flow backed by Figma design tokens"
      >
        <defs>
          <marker id="mm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#DCC5FF" />
          </marker>
        </defs>

        {/* 3-Step User Flow */}
        <rect x="18" y="24" width="214" height="106" fill="#18133A" stroke="#DCC5FF" strokeWidth="1.2" />
        <text x="34" y="48" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">01 // CAPTURE</text>
        <text x="34" y="74" fill="#FFFFFF" fontSize="14.5" fontWeight="600" className="font-display">Wake-Up Voice / Text</text>
        <text x="34" y="98" fill="#A49DC4" fontSize="9.5" className="font-mono-tech">One-tap recording · low glare</text>

        <line x1="232" y1="77" x2="276" y2="77" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#mm-arrow)" />

        <rect x="282" y="24" width="214" height="106" fill="#1F164B" stroke="#DCC5FF" strokeWidth="1.4" />
        <text x="298" y="48" fill="#DCC5FF" fontSize="9.5" className="font-mono-tech">02 // INTERPRET</text>
        <text x="298" y="74" fill="#FFFFFF" fontSize="14.5" fontWeight="600" className="font-display">AI Symbol Analysis</text>
        <text x="298" y="98" fill="#C9C1E3" fontSize="9.5" className="font-mono-tech">Motifs · Mood tags · Meanings</text>

        <line x1="496" y1="77" x2="540" y2="77" stroke="#DCC5FF" strokeWidth="1.4" markerEnd="url(#mm-arrow)" />

        <rect x="546" y="24" width="214" height="106" fill="#18133A" stroke="#A5B4FC" strokeWidth="1.2" />
        <text x="562" y="48" fill="#A5B4FC" fontSize="9.5" className="font-mono-tech">03 // REFLECT</text>
        <text x="562" y="74" fill="#FFFFFF" fontSize="14.5" fontWeight="600" className="font-display">Weekly Insights</text>
        <text x="562" y="98" fill="#A49DC4" fontSize="9.5" className="font-mono-tech">Recurring themes &amp; mood charts</text>

        {/* Foundation Token Bar */}
        <rect x="18" y="152" width="742" height="58" fill="#110D2B" stroke="rgba(220,197,255,0.3)" strokeDasharray="4 3" />
        <text x="389" y="177" textAnchor="middle" fill="#DCC5FF" fontSize="10" className="font-mono-tech">
          FIGMA FOUNDATION LAYER · DREAMSCAPE COLOR TOKENS · TYPE SCALE · AUTO-LAYOUT COMPONENTS
        </text>
        <text x="389" y="197" textAnchor="middle" fill="#938BB4" fontSize="9.5" className="font-mono-tech">
          50+ Screens · 4-Person Team Alignment · Structured Engineering Handoff
        </text>
      </svg>
    </DiagramFrame>
  );
}
