import React, { useState } from 'react';
import { GLOBAL_REGIONS, PAYMENT_METHOD_CATALOG } from '../../data/regions';
import { formatMoney } from '../../utils/format';

export const GlobalReachMap: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('eu');
  const active = GLOBAL_REGIONS.find((r) => r.id === selectedId) ?? GLOBAL_REGIONS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Interactive Regional Selector & Map */}
      <div className="lg:col-span-7 rounded-2xl border border-[#E2E6EE] bg-white p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                Regional Corridor Explorer
              </h3>
              <p className="text-xs text-[#64748B] mt-0.5">
                Illustrative demonstration dataset — click any region to inspect sample rails
              </p>
            </div>
            <span className="text-xs font-mono text-[#64748B]">6 Sample Regions</span>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E6EE]">
            <svg
              viewBox="0 0 920 330"
              className="w-full h-auto"
              role="img"
              aria-label="Interactive regional payment coverage map"
            >
              {[80, 165, 250].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="900"
                  y2={y}
                  stroke="#E2E8F0"
                  strokeDasharray="3 5"
                />
              ))}
              {GLOBAL_REGIONS.map((reg) => {
                const isSelected = reg.id === active.id;
                return (
                  <g
                    key={reg.id}
                    transform={`translate(${reg.svgX}, ${reg.svgY})`}
                    onClick={() => setSelectedId(reg.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(reg.id);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${reg.name}`}
                    className="cursor-pointer"
                  >
                    <circle
                      r={isSelected ? 26 : 18}
                      fill={isSelected ? 'rgba(79,70,229,0.14)' : '#FFFFFF'}
                      stroke={isSelected ? '#4F46E5' : '#94A3B8'}
                      strokeWidth={isSelected ? 2 : 1.2}
                    />
                    <circle r={isSelected ? 6.5 : 4.5} fill={isSelected ? '#4F46E5' : '#475569'} />
                    <text
                      y="-24"
                      textAnchor="middle"
                      fill={isSelected ? '#4F46E5' : '#334155'}
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {reg.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Region Buttons Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4">
          {GLOBAL_REGIONS.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => setSelectedId(reg.id)}
              className={`px-3 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                reg.id === active.id
                  ? 'border-[#4F46E5] bg-[#EEF2FF] text-[#0F172A]'
                  : 'border-[#E2E6EE] bg-[#FAF9F6] text-[#475569] hover:border-[#CBD5E1]'
              }`}
            >
              <p className="text-xs font-semibold truncate">{reg.name}</p>
              <p className="text-[11px] font-mono text-[#64748B] tabular-nums">
                {reg.currency} · {reg.demoSharePercent}% share
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Right Detail Card */}
      <div className="lg:col-span-5 rounded-2xl border border-[#E2E6EE] bg-white p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E2E6EE]">
            <div>
              <p className="text-xs font-medium text-[#4F46E5]">Selected Region Profile</p>
              <h4 className="font-display text-2xl font-bold text-[#0F172A] mt-0.5">
                {active.name}
              </h4>
            </div>
            <span className="font-mono text-sm font-semibold px-3 py-1 rounded-lg bg-[#F3F5F8] text-[#0F172A] border border-[#E2E6EE]">
              {active.currency}
            </span>
          </div>

          <dl className="grid grid-cols-2 gap-4 py-5 border-b border-[#E2E6EE]">
            <div>
              <dt className="text-xs text-[#64748B]">Sample Hubs</dt>
              <dd className="text-sm font-semibold text-[#0F172A] mt-1">{active.hubCity}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Demo Volume / Month</dt>
              <dd className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums mt-1">
                {formatMoney(active.demoMonthlyVolumeUsd, 'USD', true)}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Simulated Auth Latency</dt>
              <dd className="text-sm font-mono font-semibold text-emerald-700 tabular-nums mt-1">
                {active.demoAvgLatencyMs} ms
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#64748B]">Share of Demo Network</dt>
              <dd className="text-sm font-mono font-semibold text-[#0F172A] tabular-nums mt-1">
                {active.demoSharePercent}%
              </dd>
            </div>
          </dl>

          <div className="pt-5">
            <p className="text-xs font-semibold text-[#0F172A] mb-2.5">
              Illustrative Supported Methods in Region
            </p>
            <div className="space-y-2">
              {active.supportedMethods.map((methodId) => {
                const spec = PAYMENT_METHOD_CATALOG.find((m) => m.id === methodId);
                if (!spec) return null;
                return (
                  <div
                    key={methodId}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#E2E6EE]"
                  >
                    <span className="text-xs font-medium text-[#0F172A]">{spec.label}</span>
                    <span className="text-[11px] font-mono text-[#64748B]">
                      {spec.settlementWindow}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-xs text-[#64748B] mt-6 pt-4 border-t border-[#E2E6EE] leading-relaxed">
          {active.scenarioNote} Coverage figures represent illustrative sandbox scenarios, not licensed live processing footprint.
        </p>
      </div>
    </div>
  );
};
