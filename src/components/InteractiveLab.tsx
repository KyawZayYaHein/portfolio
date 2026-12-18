import { useState } from 'react';
import { MATCHGUARD_STATES, type OrderStateNode } from '../data/portfolioData';
import { BaganAStarLab } from './BaganAStarLab';

type LabTab = 'matchguard' | 'baganetic' | 'dayofglow';

const LAB_TABS: { id: LabTab; num: string; title: string; subtitle: string }[] = [
  {
    id: 'matchguard',
    num: '01',
    title: 'MatchGuard State Engine',
    subtitle: '.NET 10 order lifecycle & SEC-01..13 guards',
  },
  {
    id: 'baganetic',
    num: '02',
    title: 'Baganetic A* Pathfinder',
    subtitle: 'Live shortest-path graph over Bagan pagodas',
  },
  {
    id: 'dayofglow',
    num: '03',
    title: 'DayofGlow Hybrid AI',
    subtitle: 'Hire vs. DIY planner with offline fallback',
  },
];

const SIGNAL_HEIGHTS = [
  20, 34, 26, 48, 38, 68, 54, 92, 100, 76, 46, 28, 42, 58, 32, 22, 52, 80, 62, 34, 24, 44, 70, 38,
];

export function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<LabTab>('matchguard');
  const [selectedStateId, setSelectedStateId] = useState<OrderStateNode['id']>('ACCEPTED');
  const [glowMode, setGlowMode] = useState<'HIRE' | 'DIY'>('HIRE');

  const activeState =
    MATCHGUARD_STATES.find((s) => s.id === selectedStateId) ?? MATCHGUARD_STATES[1];
  const activeStateIndex = MATCHGUARD_STATES.findIndex((s) => s.id === selectedStateId);

  return (
    <section
      id="lab"
      className="scroll-mt-20 theater-grid-bg relative border-b border-[var(--theater-hairline)]"
      style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
    >
      <div className="arch-shell border-[var(--theater-hairline)]">
        {/* Focused Section Header */}
        <div className="grid grid-cols-1 gap-4 border-b border-[var(--theater-hairline)] px-5 py-12 sm:px-10 lg:grid-cols-12 lg:items-end lg:px-14 lg:py-16">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[var(--theater-lavender)]">
              02 // Interactive Engineering Lab
            </div>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] text-white">
              Try the live systems{' '}
              <em className="font-medium italic text-[var(--theater-lavender)]">
                behind the screenshots.
              </em>
            </h2>
          </div>
          <p className="m-0 text-[15.5px] leading-[1.65] text-[var(--theater-secondary)] lg:col-span-5">
            Select one engine below to interact with real logic from my flagship
            projects—one focused view at a time.
          </p>
        </div>

        {/* Clean 3-Tab Switcher */}
        <div
          className="grid grid-cols-1 divide-y divide-[var(--theater-hairline)] border-b border-[var(--theater-hairline)] md:grid-cols-3 md:divide-x md:divide-y-0"
          role="tablist"
          aria-label="Interactive engineering demos"
        >
          {LAB_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className="flex flex-col items-start px-5 py-5 text-left transition-colors sm:px-8 cursor-pointer"
                style={{
                  backgroundColor: isSelected ? '#161136' : 'transparent',
                  borderBottom: isSelected ? '2px solid #DCC5FF' : '2px solid transparent',
                }}
              >
                <span
                  className="font-mono-tech text-[11px] tracking-[0.12em]"
                  style={{ color: isSelected ? '#DCC5FF' : 'var(--theater-muted)' }}
                >
                  {tab.num} // INTERACTIVE DEMO
                </span>
                <span className="mt-1.5 font-display text-[19px] font-semibold text-white">
                  {tab.title}
                </span>
                <span className="mt-1 text-[13px] text-[var(--theater-muted)]">
                  {tab.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Single-Focus Demo Stage */}
        <div className="px-5 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {activeTab === 'matchguard' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--theater-periwinkle)]">
                  Click any state below to inspect its server-enforced guard
                </div>

                <div className="border border-[var(--theater-hairline)] bg-[#110D2B] p-6 sm:p-8">
                  <div className="relative flex items-center justify-between gap-2 py-4">
                    <div
                      aria-hidden="true"
                      className="absolute left-6 right-6 top-1/2 h-[1px] -translate-y-1/2"
                      style={{ backgroundColor: 'rgba(165, 180, 252, 0.28)' }}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute left-6 top-1/2 h-[2px] -translate-y-1/2 transition-all duration-300"
                      style={{
                        width: `calc((100% - 48px) * ${activeStateIndex / (MATCHGUARD_STATES.length - 1)})`,
                        background: 'linear-gradient(90deg, #7447C8, #DCC5FF)',
                        boxShadow: '0 0 12px rgba(220, 197, 255, 0.65)',
                      }}
                    />

                    {MATCHGUARD_STATES.map((node, idx) => {
                      const isSelected = node.id === selectedStateId;
                      const isReached = idx <= activeStateIndex;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedStateId(node.id)}
                          aria-pressed={isSelected}
                          className="relative z-10 flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <span
                            className="flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200"
                            style={{
                              backgroundColor: isSelected ? '#271759' : '#0B0920',
                              borderColor: isSelected
                                ? '#DCC5FF'
                                : isReached
                                  ? '#8B5CF6'
                                  : 'rgba(220, 197, 255, 0.25)',
                              boxShadow: isSelected
                                ? '0 0 22px rgba(168, 121, 255, 0.8)'
                                : 'none',
                            }}
                          >
                            <span
                              className="h-2.5 w-2.5 rounded-full"
                              style={{
                                backgroundColor: isSelected
                                  ? '#FFFFFF'
                                  : isReached
                                    ? '#A5B4FC'
                                    : 'rgba(220, 197, 255, 0.28)',
                              }}
                            />
                          </span>
                          <span
                            className="font-mono-tech text-[10.5px] tracking-[0.08em]"
                            style={{ color: isSelected ? '#FFFFFF' : 'var(--theater-muted)' }}
                          >
                            {node.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Clean Rule Explanation Panel */}
              <div className="border border-[var(--theater-hairline)] bg-[#110D2B] p-6 sm:p-7 lg:col-span-5">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--theater-lavender)]">
                  {activeState.rule}
                </div>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-white">
                  State: {activeState.label}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[var(--theater-secondary)]">
                  {activeState.detail}
                </p>
                <div className="mt-5 space-y-2 border-t border-[var(--theater-hairline)] pt-4 font-mono-tech text-[11px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--theater-muted)]">AUTHORIZED ACTOR</span>
                    <span className="text-white">{activeState.actor}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--theater-muted)]">AUDIT RECORD</span>
                    <span className="truncate text-[var(--theater-periwinkle)]">
                      {activeState.auditEvent}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'baganetic' && (
            <div className="mx-auto max-w-[820px]">
              <BaganAStarLab />
            </div>
          )}

          {activeTab === 'dayofglow' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="border border-[var(--theater-hairline)] bg-[#110D2B] p-6 sm:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--theater-lavender)]">
                    HYBRID PLANNING ENGINE // MANDALAY REGION
                  </span>
                  <div
                    className="inline-flex border p-[2px]"
                    style={{ borderColor: 'var(--theater-hairline-strong)' }}
                    role="group"
                    aria-label="Planning mode"
                  >
                    {(['HIRE', 'DIY'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setGlowMode(mode)}
                        className="px-3 py-1 font-mono-tech text-[10.5px] tracking-[0.1em] transition-colors cursor-pointer"
                        style={{
                          backgroundColor: glowMode === mode ? '#7447C8' : 'transparent',
                          color: glowMode === mode ? '#FFFFFF' : 'var(--theater-muted)',
                        }}
                      >
                        {mode === 'HIRE' ? 'HIRE CREATORS' : 'DIY STUDIO'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Spectral Signal Bar Visual */}
                <div
                  className="my-8 flex h-[90px] items-center justify-between gap-1.5 px-2"
                  aria-hidden="true"
                >
                  {SIGNAL_HEIGHTS.map((height, idx) => {
                    const isPeak =
                      glowMode === 'HIRE' ? idx >= 6 && idx <= 10 : idx >= 15 && idx <= 20;
                    return (
                      <span
                        key={idx}
                        className="signal-bar block w-[3px] rounded-full"
                        style={{
                          height: `${Math.max(16, Math.round(height * 0.85))}px`,
                          backgroundColor: isPeak ? '#DCC5FF' : 'rgba(139, 92, 246, 0.38)',
                          boxShadow: isPeak ? '0 0 12px rgba(220, 197, 255, 0.7)' : 'none',
                          animationDelay: `${(idx % 6) * 150}ms`,
                        }}
                      />
                    );
                  })}
                </div>

                <div className="font-mono-tech text-[11px] text-[var(--theater-muted)]">
                  6 EVENT TYPES · 16 SERVICE CATEGORIES · .NET 10 API + GEMINI 2.5 FLASH
                </div>
              </div>

              <div className="border border-[var(--theater-hairline)] bg-[#110D2B] p-6 sm:p-7 lg:col-span-5">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[var(--theater-lavender)]">
                  {glowMode === 'HIRE' ? 'MODE // CREATOR QUOTATION' : 'MODE // SELF-MANAGED DIY'}
                </div>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-white">
                  {glowMode === 'HIRE'
                    ? 'Verified Mandalay Creators'
                    : 'Deterministic Offline Fallback'}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.68] text-[var(--theater-secondary)]">
                  {glowMode === 'HIRE'
                    ? 'Matches hosts with local Mandalay photographers, decorators, and catering teams while generating structured JSON itinerary briefs through Gemini 2.5 Flash.'
                    : 'Builds budget-capped DIY checklists and timelines with Supabase JWT role scoping and deterministic offline fallbacks when AI keys are unavailable.'}
                </p>
                <div className="mt-5 border-t border-[var(--theater-hairline)] pt-4 font-mono-tech text-[11px] text-[var(--theater-periwinkle)]">
                  33 AUTOMATED TESTS PASSING (10 xUnit + 23 Vitest)
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
