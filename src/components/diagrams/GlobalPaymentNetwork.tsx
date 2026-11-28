import React, { useEffect, useRef, useState } from 'react';
import { GLOBAL_REGIONS } from '../../data/regions';
import { formatMoney } from '../../utils/format';
import { gsap, prefersReducedMotion } from '../../animations/gsap';

interface CorridorArc {
  id: string;
  from: string;
  to: string;
  d: string;
  label: string;
}

const CORRIDORS: CorridorArc[] = [
  { id: 'c1', from: 'na', to: 'eu', d: 'M 210 165 Q 338 82 465 140', label: 'USD -> EUR' },
  { id: 'c2', from: 'uk', to: 'na', d: 'M 432 128 Q 320 198 210 165', label: 'GBP -> USD' },
  { id: 'c3', from: 'eu', to: 'ea', d: 'M 465 140 Q 535 190 545 255', label: 'EUR -> KES' },
  { id: 'c4', from: 'eu', to: 'sea', d: 'M 465 140 Q 610 145 720 252', label: 'EUR -> SGD' },
  { id: 'c5', from: 'sea', to: 'jp', d: 'M 720 252 Q 785 218 805 168', label: 'SGD -> JPY' },
  { id: 'c6', from: 'na', to: 'jp', d: 'M 210 165 Q 505 55 805 168', label: 'USD -> JPY' },
];

export const GlobalPaymentNetwork: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('na');
  const svgRef = useRef<SVGSVGElement | null>(null);

  const selectedRegion = GLOBAL_REGIONS.find((r) => r.id === selectedId) ?? GLOBAL_REGIONS[0];

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const particles = svg.querySelectorAll<SVGCircleElement>('[data-particle]');
      particles.forEach((p, idx) => {
        const pathId = p.getAttribute('data-path');
        const pathEl = pathId ? svg.querySelector<SVGPathElement>(`#${pathId}`) : null;
        if (!pathEl) return;
        const length = pathEl.getTotalLength();
        const proxy = { t: (idx * 0.18) % 1 };
        const updatePos = () => {
          const pt = pathEl.getPointAtLength(proxy.t * length);
          p.setAttribute('cx', pt.x.toFixed(1));
          p.setAttribute('cy', pt.y.toFixed(1));
        };
        updatePos();
        gsap.to(proxy, {
          t: proxy.t + 1,
          duration: 3.4 + (idx % 3) * 0.7,
          repeat: -1,
          ease: 'none',
          modifiers: {
            t: (val: string) => String(parseFloat(val) % 1),
          },
          onUpdate: updatePos,
        });
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <div className="rounded-2xl border border-[#E2E6EE] bg-white text-[#0F172A] overflow-hidden shadow-sm">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E2E6EE] bg-[#FAF9F6]">
        <div>
          <p className="text-xs font-semibold text-[#4F46E5]">Illustrative Routing Topology</p>
          <p className="text-xs text-[#64748B]">Select any regional hub to inspect sample corridor metrics</p>
        </div>
        <span className="text-[11px] font-mono text-[#64748B]">Demo Network · Synthetic Telemetry</span>
      </div>

      {/* SVG Network Diagram on airy luminous canvas */}
      <div className="relative px-3 pt-4 pb-2 bg-[radial-gradient(circle_at_50%_25%,rgba(79,70,229,0.06),transparent_70%)] bg-[#F8FAFC]">
        <svg
          ref={svgRef}
          viewBox="0 0 920 340"
          className="w-full h-auto select-none"
          role="img"
          aria-label="Interactive illustrative global payment network diagram"
        >
          <defs>
            <pattern id="virel-grid-light" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="0.9" />
            </pattern>
          </defs>
          <rect width="920" height="340" fill="url(#virel-grid-light)" rx="12" />

          {/* Soft architectural regional silhouettes */}
          <path
            d="M110,120 L270,110 L295,190 L225,225 L145,210 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <path
            d="M395,95 L530,90 L555,170 L420,175 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <path
            d="M475,190 L595,195 L585,295 L495,290 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />
          <path
            d="M625,120 L845,125 L850,280 L670,285 L635,210 Z"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1"
          />

          {/* Corridor Arcs */}
          {CORRIDORS.map((arc) => {
            const highlighted = arc.from === selectedId || arc.to === selectedId;
            return (
              <g key={arc.id}>
                <path
                  id={`arc-${arc.id}`}
                  d={arc.d}
                  fill="none"
                  stroke={highlighted ? '#4F46E5' : '#94A3B8'}
                  strokeOpacity={highlighted ? 0.9 : 0.45}
                  strokeWidth={highlighted ? 2.2 : 1.25}
                  strokeDasharray={highlighted ? 'none' : '4 4'}
                />
                <circle
                  data-particle="true"
                  data-path={`arc-${arc.id}`}
                  r={highlighted ? 4.4 : 3.2}
                  cx="0"
                  cy="0"
                  fill={highlighted ? '#4F46E5' : '#0891B2'}
                />
              </g>
            );
          })}

          {/* Regional Hubs */}
          {GLOBAL_REGIONS.map((region) => {
            const active = region.id === selectedId;
            return (
              <g
                key={region.id}
                transform={`translate(${region.svgX}, ${region.svgY})`}
                onClick={() => setSelectedId(region.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(region.id);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${region.name} (${region.currency})`}
                className="cursor-pointer focus:outline-none"
              >
                <circle
                  r={active ? 18 : 13}
                  fill={active ? 'rgba(79,70,229,0.14)' : '#FFFFFF'}
                  stroke={active ? '#4F46E5' : '#94A3B8'}
                  strokeWidth={active ? 2 : 1.25}
                />
                <circle r={active ? 6 : 4.5} fill={active ? '#4F46E5' : '#475569'} />
                <g transform="translate(0, 29)">
                  <rect
                    x="-46"
                    y="-10"
                    width="92"
                    height="20"
                    rx="5"
                    fill={active ? '#4F46E5' : '#FFFFFF'}
                    stroke={active ? '#4F46E5' : '#CBD5E1'}
                    strokeWidth="1"
                  />
                  <text
                    textAnchor="middle"
                    y="3.5"
                    fill={active ? '#FFFFFF' : '#0F172A'}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {region.currency} · {region.demoSharePercent}%
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Hub Readout */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 px-5 py-4 border-t border-[#E2E6EE] bg-white">
        <div>
          <p className="text-[11px] text-[#64748B]">Selected Hub</p>
          <p className="text-sm font-semibold text-[#0F172A] mt-0.5">
            {selectedRegion.name} · {selectedRegion.hubCity}
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#64748B]">Sample Monthly Volume (Demo)</p>
          <p className="text-sm font-mono font-semibold text-[#4F46E5] tabular-nums mt-0.5">
            {formatMoney(selectedRegion.demoMonthlyVolumeUsd, 'USD', true)} ({selectedRegion.currency})
          </p>
        </div>
        <div>
          <p className="text-[11px] text-[#64748B]">Simulated Routing Latency</p>
          <p className="text-sm font-mono font-semibold text-emerald-700 tabular-nums mt-0.5">
            {selectedRegion.demoAvgLatencyMs} ms avg
          </p>
        </div>
      </div>
    </div>
  );
};
