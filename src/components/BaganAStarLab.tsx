import { useMemo, useState } from 'react';
import { BAGAN_MAP_DATA, runBaganAStar } from '../data/portfolioData';

export function BaganAStarLab() {
  const [startId, setStartId] = useState('ananda');
  const [goalId, setGoalId] = useState('dhammayangyi');

  const result = useMemo(() => runBaganAStar(startId, goalId), [startId, goalId]);

  const isEdgeActive = (u: string, v: string) => {
    if (!result) return false;
    for (let i = 0; i < result.path.length - 1; i++) {
      const a = result.path[i];
      const b = result.path[i + 1];
      if ((a === u && b === v) || (a === v && b === u)) return true;
    }
    return false;
  };

  return (
    <div
      className="theater-grid-bg flex h-full flex-col justify-between border border-[var(--theater-hairline)] p-5 sm:p-6"
      style={{ backgroundColor: 'var(--theater-bg)', color: 'var(--theater-ink)' }}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--theater-hairline)] pb-3">
        <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[var(--theater-lavender)]">
          A* SHORTEST-PATH ENGINE // BAGAN GRAPH
        </span>
        <span className="font-mono-tech text-[10.5px] tracking-[0.1em] text-[var(--theater-periwinkle)]">
          ● ADMISSIBLE HEURISTIC (0.008 KM/PX)
        </span>
      </div>

      {/* Interactive SVG Graph */}
      <div className="my-4">
        <svg
          viewBox="0 28 320 208"
          className="h-[225px] w-full overflow-visible sm:h-[250px]"
          role="img"
          aria-label="Interactive Bagan pagoda road network graph"
        >
          <defs>
            <filter id="lab-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Road Edges + Distance Labels with clean halo */}
          {BAGAN_MAP_DATA.edges.map((edge) => {
            const from = BAGAN_MAP_DATA.nodes[edge.from];
            const to = BAGAN_MAP_DATA.nodes[edge.to];
            const active = isEdgeActive(edge.from, edge.to);
            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2;
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = (-dy / len) * 11;
            const ny = (dx / len) * 11;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={active ? '#DCC5FF' : 'rgba(165, 180, 252, 0.24)'}
                  strokeWidth={active ? 2.8 : 1.3}
                  filter={active ? 'url(#lab-glow)' : undefined}
                />
                <rect
                  x={mx + nx - 13}
                  y={my + ny - 7}
                  width="26"
                  height="12"
                  fill="#0B0920"
                  opacity="0.86"
                />
                <text
                  x={mx + nx}
                  y={my + ny + 2}
                  textAnchor="middle"
                  className="font-mono-tech select-none"
                  fontSize="8"
                  fill={active ? '#DCC5FF' : 'rgba(165, 180, 252, 0.55)'}
                >
                  {edge.distance.toFixed(1)}k
                </text>
              </g>
            );
          })}

          {/* Pagoda Nodes */}
          {Object.values(BAGAN_MAP_DATA.nodes).map((node) => {
            const inPath = result?.path.includes(node.id) ?? false;
            const isStart = node.id === startId;
            const isGoal = node.id === goalId;
            const labelOffsetY =
              node.id === 'gawdawpalin' ||
              node.id === 'ananda' ||
              node.id === 'sulamani'
                ? -15
                : node.id === 'thatbyinnyu'
                  ? 22
                  : 22;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => {
                  if (node.id !== startId) setGoalId(node.id);
                }}
                className="cursor-pointer"
              >
                <circle r="18" fill="transparent" />
                <circle
                  r={isStart || isGoal ? 11.5 : 8.5}
                  fill="none"
                  stroke={
                    isStart
                      ? '#A5B4FC'
                      : isGoal
                        ? '#DCC5FF'
                        : inPath
                          ? 'rgba(220, 197, 255, 0.45)'
                          : 'rgba(165, 180, 252, 0.16)'
                  }
                  strokeWidth={isStart || isGoal ? 1.5 : 1}
                />
                <circle
                  r={isStart || isGoal ? 5.5 : 4.2}
                  fill={
                    isGoal
                      ? '#FFFFFF'
                      : isStart
                        ? '#A5B4FC'
                        : inPath
                          ? '#DCC5FF'
                          : '#4C3D86'
                  }
                  filter={inPath ? 'url(#lab-glow)' : undefined}
                />
                <text
                  y={labelOffsetY}
                  textAnchor="middle"
                  className="font-mono-tech select-none"
                  fontSize="9"
                  fill={inPath ? '#F6F3FF' : '#938BB4'}
                >
                  {node.shortName}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive Controls */}
      <div className="space-y-3 border-t border-[var(--theater-hairline)] pt-4">
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <label className="flex flex-col gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--theater-muted)]">
            Origin Pagoda
            <select
              value={startId}
              onChange={(e) => setStartId(e.target.value)}
              className="h-9 border border-[var(--theater-hairline-strong)] bg-[#120F2B] px-2.5 font-mono-tech text-[11.5px] text-white focus:border-[#DCC5FF] focus:outline-none"
            >
              {Object.values(BAGAN_MAP_DATA.nodes).map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 font-mono-tech text-[10px] uppercase tracking-[0.1em] text-[var(--theater-muted)]">
            Destination Pagoda (or click map node)
            <select
              value={goalId}
              onChange={(e) => setGoalId(e.target.value)}
              className="h-9 border border-[var(--theater-hairline-strong)] bg-[#120F2B] px-2.5 font-mono-tech text-[11.5px] text-white focus:border-[#DCC5FF] focus:outline-none"
            >
              {Object.values(BAGAN_MAP_DATA.nodes).map((n) => (
                <option key={n.id} value={n.id}>
                  {n.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Live Telemetry Readout */}
        <div className="grid grid-cols-3 border border-[var(--theater-hairline)] bg-[#120F2B]/80">
          <div className="border-r border-[var(--theater-hairline)] p-2.5">
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[var(--theater-muted)]">
              Shortest Path
            </div>
            <div className="mt-1 truncate font-mono-tech text-[11px] text-white" title={result?.path.map((id) => BAGAN_MAP_DATA.nodes[id].name).join(' → ')}>
              {result
                ? result.path.map((id) => BAGAN_MAP_DATA.nodes[id].shortName).join(' → ')
                : '—'}
            </div>
          </div>
          <div className="border-r border-[var(--theater-hairline)] p-2.5">
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[var(--theater-muted)]">
              Road Distance
            </div>
            <div className="mt-1 font-mono-tech text-[11.5px] font-semibold text-[var(--theater-lavender)]">
              {result ? `${result.totalDistance.toFixed(2)} km` : '0.00 km'}
            </div>
          </div>
          <div className="p-2.5">
            <div className="font-mono-tech text-[9.5px] uppercase tracking-[0.08em] text-[var(--theater-muted)]">
              Evaluated
            </div>
            <div className="mt-1 font-mono-tech text-[11.5px] font-semibold text-[var(--theater-periwinkle)]">
              {result ? `${result.visitedCount} / 6 nodes` : '1 / 6'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
