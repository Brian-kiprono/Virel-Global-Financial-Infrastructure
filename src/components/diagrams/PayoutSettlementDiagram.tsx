import React, { useState } from 'react';
import { Building2, CheckCircle2, Clock, Layers, Shield } from 'lucide-react';

const SETTLEMENT_STAGES = [
  {
    id: 'collected',
    label: '1. Captured Balance',
    status: 'Cleared',
    window: 'T+0h',
    detail: 'Authorized customer payments accumulate into currency-segregated merchant balances.',
    Icon: Layers,
  },
  {
    id: 'screening',
    label: '2. Reserve & Risk Hold',
    status: 'Verified',
    window: 'T+4h',
    detail: 'Sentinel policy verifies chargeback reserve thresholds and pending refund buffers.',
    Icon: Shield,
  },
  {
    id: 'batching',
    label: '3. Clearing Dispatch',
    status: 'In Transit',
    window: 'T+24h',
    detail: 'Virel Disburse batches eligible funds and transmits instructions to regional bank rails.',
    Icon: Clock,
  },
  {
    id: 'settled',
    label: '4. Bank Arrival',
    status: 'Completed',
    window: 'T+24–48h',
    detail: 'Destination commercial bank account receives funds with statement descriptor & trace ID.',
    Icon: Building2,
  },
];

export const PayoutSettlementDiagram: React.FC = () => {
  const [selectedStage, setSelectedStage] = useState(0);
  const current = SETTLEMENT_STAGES[selectedStage];

  return (
    <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">Settlement & Payout Lifecycle (Demo)</p>
          <h3 className="font-display text-lg font-semibold text-[#0F172A] mt-0.5">
            How collected funds reach your destination bank
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Simulated Ledger Pipeline</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {SETTLEMENT_STAGES.map((stage, idx) => {
          const Icon = stage.Icon;
          const active = idx === selectedStage;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedStage(idx)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'border-[#4F46E5] bg-[#EEF2FF]/60'
                  : 'border-[#E2E6EE] bg-[#FAF9F6] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    active ? 'bg-[#4F46E5] text-white' : 'bg-white border border-[#E2E6EE] text-[#475569]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
                  {stage.window}
                </span>
              </div>
              <p className="text-xs font-semibold text-[#0F172A]">{stage.label}</p>
              <p className="text-[11px] text-[#64748B] mt-1">{stage.status}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl bg-[#FAF9F6] border border-[#E2E6EE] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#0F172A]">{current.label}</p>
          <p className="text-xs text-[#475569] mt-1">{current.detail}</p>
        </div>
        <span className="text-xs font-mono text-[#4F46E5] shrink-0">
          Window: {current.window}
        </span>
      </div>
    </div>
  );
};
