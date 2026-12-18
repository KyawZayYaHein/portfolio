import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BAGAN_MAP_DATA,
  MATCHGUARD_STATES,
  runBaganAStar,
  type OrderStateNode,
} from '../data/portfolioData';

const SIGNAL_HEIGHTS = [
  16, 28, 22, 42, 34, 62, 48, 86, 98, 72, 44, 24, 38, 52, 26, 18, 46, 74, 58, 30, 20, 40, 66, 36, 22,
];

export function SystemsTheaterBand() {
  // 01: MatchGuard interactive state engine
  const [selectedStateId, setSelectedStateId] = useState<OrderStateNode['id']>('COMPLETED');
  const activeState =
    MATCHGUARD_STATES.find((s) => s.id === selectedStateId) ?? MATCHGUARD_STATES[3];
  const activeIndex = MATCHGUARD_STATES.findIndex((s) => s.id === selectedStateId);

  // 02: Baganetic interactive mini A* pathfinder
  const [miniGoal, setMiniGoal] = useState<string>('dhammayangyi');
  const miniStart = 'ananda';
  const astarResult = useMemo(
    () => runBaganAStar(miniStart, miniGoal),
    [miniStart, miniGoal]
  );

  // 03: DayofGlow Hybrid studio toggle
  const [glowMode, setGlowMode] = useState<'HIRE' | 'DIY'>('HIRE');

  const isEdgeInPath = (u: string, v: string) => {
    if (!astarResult) return false;
    for (let i = 0; i < astarResult.path.length - 1; i++) {
      const a = astarResult.path[i];
      const b = astarResult.path[i + 1];
      if ((a === u && b === v) || (a === v && b === u)) return true;
    }
    return false;
  };

  return (
    <section
      aria-label="Live flagship system telemetry"
      className="theater-grid-bg relative border-b border-[var(--theater-hairline)]"
      style={{
        backgroundColor: 'var(--theater-bg)',
        color: 'var(--theater-ink)',
      }}
    >
      <div className="arch-shell grid grid-cols-1 lg:grid-cols-3">
        {/* 01 / MATCHGUARD — Interactive Order State Engine */}
        <div className="flex flex-col justify-between border-b border-[var(--theater-hairline)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <div className="font-mono-tech text-[11.5px] tracking-[0.14em]">
              <span style={{ color: 'var(--theater-periwinkle)' }}>01 / </span>
              <span className="font-semibold text-white">MATCHGUARD</span>
            </div>
            <a
              href="#matchguard"
              className="inline-flex items-center gap-1 font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--theater-muted)] transition-colors hover:text-[var(--theater-lavender)]"
            >
              <span>INSPECT</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          {/* Interactive State Machine Nodes */}
          <div className="my-7">
            <div className="relative flex items-center justify-between gap-1">
              {/* Connecting baseline */}
              <div
                aria-hidden="true"
                className="absolute left-5 right-5 top-[13px] h-[1px]"
                style={{ backgroundColor: 'rgba(165, 180, 252, 0.25)' }}
              />
              {/* Active progress line */}
              <div
                aria-hidden="true"
                className="absolute left-5 top-[13px] h-[1.5px] transition-all duration-300"
                style={{
                  width: `calc((100% - 40px) * ${activeIndex / (MATCHGUARD_STATES.length - 1)})`,
                  background: 'linear-gradient(90deg, #7447C8, #DCC5FF)',
                  boxShadow: '0 0 10px rgba(220, 197, 255, 0.65)',
                }}
              />

              {MATCHGUARD_STATES.map((node, idx) => {
                const isSelected = node.id === selectedStateId;
                const isReached = idx <= activeIndex;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedStateId(node.id)}
                    className="group relative z-10 flex flex-col items-center gap-2.5 focus:outline-none cursor-pointer"
                    aria-pressed={isSelected}
                  >
                    <span
                      className="flex h-[26px] w-[26px] items-center justify-center rounded-full border transition-all duration-200"
                      style={{
                        backgroundColor: isSelected ? '#251754' : '#0B0920',
                        borderColor: isSelected
                          ? '#DCC5FF'
                          : isReached
                            ? '#8B5CF6'
                            : 'rgba(220, 197, 255, 0.25)',
                        boxShadow: isSelected
                          ? '0 0 18px rgba(168, 121, 255, 0.85)'
                          : 'none',
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full transition-colors"
                        style={{
                          backgroundColor: isSelected
                            ? '#FFFFFF'
                            : isReached
                              ? '#A5B4FC'
                              : 'rgba(220, 197, 255, 0.25)',
                        }}
                      />
                    </span>
                    <span
                      className="font-mono-tech text-[9.5px] tracking-[0.08em] transition-colors"
                      style={{
                        color: isSelected ? '#FFFFFF' : 'var(--theater-muted)',
                      }}
                    >
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="mt-4 border-l-2 pl-3 font-mono-tech text-[11px] leading-[1.5]"
              style={{ borderColor: '#7447C8', color: 'var(--theater-secondary)' }}
            >
              <span style={{ color: 'var(--theater-lavender)' }}>{activeState.rule}</span>
              <span className="block text-[10.5px]" style={{ color: 'var(--theater-muted)' }}>
                Actor: {activeState.actor} · Click states to inspect guards
              </span>
            </div>
          </div>

          <div
            className="flex items-center justify-between font-mono-tech text-[10.5px] tracking-[0.1em]"
            style={{ color: 'var(--theater-muted)' }}
          >
            <span>152/152 TESTS · .NET 10</span>
            <span style={{ color: 'var(--theater-lavender)' }}>SEC-01..13</span>
          </div>
        </div>

        {/* 02 / BAGANETIC — Interactive Mini A* Shortest-Path Graph */}
        <div className="flex flex-col justify-between border-b border-[var(--theater-hairline)] p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between">
            <div className="font-mono-tech text-[11.5px] tracking-[0.14em]">
              <span style={{ color: 'var(--theater-periwinkle)' }}>02 / </span>
              <span className="font-semibold text-white">BAGANETIC</span>
            </div>
            <a
              href="#baganetic"
              className="inline-flex items-center gap-1 font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--theater-muted)] transition-colors hover:text-[var(--theater-lavender)]"
            >
              <span>FULL LAB</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="my-4">
            <svg
              viewBox="12 42 292 184"
              className="h-[118px] w-full overflow-visible"
              role="img"
              aria-label="Interactive mini Bagan pagoda A* shortest-path graph"
            >
              <defs>
                <filter id="mini-path-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="2.8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Edges */}
              {BAGAN_MAP_DATA.edges.map((edge) => {
                const from = BAGAN_MAP_DATA.nodes[edge.from];
                const to = BAGAN_MAP_DATA.nodes[edge.to];
                const active = isEdgeInPath(edge.from, edge.to);
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x}
                    y1={from.y}
                    x2={to.x}
                    y2={to.y}
                    stroke={active ? '#DCC5FF' : 'rgba(165, 180, 252, 0.22)'}
                    strokeWidth={active ? 2.5 : 1.1}
                    filter={active ? 'url(#mini-path-glow)' : undefined}
                  />
                );
              })}

              {/* Nodes */}
              {Object.values(BAGAN_MAP_DATA.nodes).map((node) => {
                const inPath = astarResult?.path.includes(node.id);
                const isOrigin = node.id === miniStart;
                const isDest = node.id === miniGoal;
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => {
                      if (node.id !== miniStart) setMiniGoal(node.id);
                    }}
                    className="cursor-pointer"
                  >
                    <circle r="13" fill="transparent" />
                    {(isOrigin || isDest) && (
                      <circle
                        r="8.5"
                        fill="none"
                        stroke={isOrigin ? '#A5B4FC' : '#DCC5FF'}
                        strokeWidth="1.2"
                        opacity="0.7"
                      />
                    )}
                    <circle
                      r={inPath ? 4.5 : 3.2}
                      fill={
                        isDest
                          ? '#FFFFFF'
                          : isOrigin
                            ? '#A5B4FC'
                            : inPath
                              ? '#DCC5FF'
                              : '#4C3D86'
                      }
                      filter={inPath ? 'url(#mini-path-glow)' : undefined}
                    />
                  </g>
                );
              })}
            </svg>
            <div
              className="mt-1 truncate font-mono-tech text-[10.5px]"
              style={{ color: 'var(--theater-secondary)' }}
            >
              {astarResult
                ? astarResult.path.map((id) => BAGAN_MAP_DATA.nodes[id].shortName).join(' → ')
                : 'Select target node'}
            </div>
          </div>

          <div
            className="flex items-center justify-between font-mono-tech text-[10.5px] tracking-[0.1em]"
            style={{ color: 'var(--theater-muted)' }}
          >
            <span>
              {astarResult ? `${astarResult.totalDistance.toFixed(2)} KM` : '1.50 KM'} ·{' '}
              {astarResult ? `${astarResult.visitedCount}/6 NODES` : '2/6 NODES'}
            </span>
            <span style={{ color: 'var(--theater-lavender)' }}>GRADE A</span>
          </div>
        </div>

        {/* 03 / DAYOFGLOW — Hybrid AI Studio Signal & Mode Telemetry */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-center justify-between">
            <div className="font-mono-tech text-[11.5px] tracking-[0.14em]">
              <span style={{ color: 'var(--theater-periwinkle)' }}>03 / </span>
              <span className="font-semibold text-white">DAYOFGLOW</span>
            </div>

            <div
              className="inline-flex border p-[2px]"
              style={{ borderColor: 'var(--theater-hairline-strong)' }}
              role="group"
              aria-label="DayofGlow planning mode preview"
            >
              {(['HIRE', 'DIY'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setGlowMode(mode)}
                  className="px-2 py-0.5 font-mono-tech text-[9.5px] tracking-[0.1em] transition-colors cursor-pointer"
                  style={{
                    backgroundColor: glowMode === mode ? '#7447C8' : 'transparent',
                    color: glowMode === mode ? '#FFFFFF' : 'var(--theater-muted)',
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          {/* Spectral AI Signal Visualizer */}
          <div className="my-5">
            <div
              className="flex h-[74px] items-center justify-between gap-[4px] px-1"
              aria-hidden="true"
            >
              {SIGNAL_HEIGHTS.map((height, idx) => {
                const isPeak = glowMode === 'HIRE' ? idx >= 6 && idx <= 10 : idx >= 15 && idx <= 20;
                return (
                  <span
                    key={idx}
                    className="signal-bar block w-[2.5px] rounded-full"
                    style={{
                      height: `${Math.max(14, Math.round(height * 0.72))}px`,
                      backgroundColor: isPeak ? '#DCC5FF' : 'rgba(139, 92, 246, 0.42)',
                      boxShadow: isPeak ? '0 0 12px rgba(220, 197, 255, 0.7)' : 'none',
                      animationDelay: `${(idx % 7) * 140}ms`,
                    }}
                  />
                );
              })}
            </div>

            <div
              className="mt-3 font-mono-tech text-[10.5px] leading-[1.5]"
              style={{ color: 'var(--theater-secondary)' }}
            >
              {glowMode === 'HIRE' ? (
                <>
                  <span style={{ color: 'var(--theater-lavender)' }}>COPILOT // VENDOR QUOTE</span>
                  <span className="block" style={{ color: 'var(--theater-muted)' }}>
                    Mandalay 6 events × 16 services · Gemini 2.5 JSON brief
                  </span>
                </>
              ) : (
                <>
                  <span style={{ color: 'var(--theater-lavender)' }}>COPILOT // DIY STUDIO</span>
                  <span className="block" style={{ color: 'var(--theater-muted)' }}>
                    Deterministic offline budget fallback · Supabase JWT roles
                  </span>
                </>
              )}
            </div>
          </div>

          <div
            className="flex items-center justify-between font-mono-tech text-[10.5px] tracking-[0.1em]"
            style={{ color: 'var(--theater-muted)' }}
          >
            <span>.NET 10 + REACT 19 + GEMINI 2.5</span>
            <a
              href="#dayofglow"
              className="inline-flex items-center gap-1 transition-colors hover:text-[var(--theater-lavender)]"
              style={{ color: 'var(--theater-lavender)' }}
            >
              <span>33 TESTS</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
