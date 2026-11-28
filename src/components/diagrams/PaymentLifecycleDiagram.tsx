import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  CreditCard,
  LayoutDashboard,
  Lock,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../ui/Button';

interface LifecycleStage {
  step: number;
  title: string;
  actor: string;
  latencyLabel: string;
  summary: string;
  technicalNote: string;
  Icon: React.FC<{ className?: string }>;
}

const STAGES: LifecycleStage[] = [
  {
    step: 1,
    title: 'Customer Initiates',
    actor: 'Checkout UI',
    latencyLabel: '0 ms',
    summary: 'Buyer selects currency, reviews order total, and chooses a localized payment method.',
    technicalNote: 'Client creates isolated PaymentMethod token; raw details never touch merchant servers.',
    Icon: CreditCard,
  },
  {
    step: 2,
    title: 'Encrypted Transport',
    actor: 'TLS 1.3 Tunnel',
    latencyLabel: '18 ms',
    summary: 'Tokenized payload and Idempotency-Key travel over encrypted transport to Virel.',
    technicalNote: 'Schema validation verifies currency, minor-unit integer bounds, and key scope.',
    Icon: Lock,
  },
  {
    step: 3,
    title: 'Authorization',
    actor: 'Sentinel & Issuer',
    latencyLabel: '94 ms',
    summary: 'Risk checks evaluate velocity signals and route authorization to card or bank rail.',
    technicalNote: 'Adaptive 3DS challenge triggers automatically only when risk policy requires step-up.',
    Icon: ShieldCheck,
  },
  {
    step: 4,
    title: 'Rail Processing',
    actor: 'Clearing Router',
    latencyLabel: '142 ms',
    summary: 'Funds are reserved or captured and matched to the target merchant ledger currency.',
    technicalNote: 'Double-entry ledger records gross charge, transparent fee, and net balance.',
    Icon: Cpu,
  },
  {
    step: 5,
    title: 'Confirmation',
    actor: 'Signed Webhook',
    latencyLabel: '165 ms',
    summary: 'Customer sees instant receipt while merchant backend receives HMAC-signed webhook.',
    technicalNote: 'Event payment_intent.succeeded dispatches with retry backoff guarantees.',
    Icon: CheckCircle2,
  },
  {
    step: 6,
    title: 'Dashboard Sync',
    actor: 'Merchant Ledger',
    latencyLabel: '190 ms',
    summary: 'Transaction appears in Merchant Dashboard analytics, reporting, and available balance.',
    technicalNote: 'Ready for CSV reconciliation export, refund actions, or scheduled payout.',
    Icon: LayoutDashboard,
  },
];

export const PaymentLifecycleDiagram: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const activeStage = STAGES[activeIndex];

  const handlePlay = () => {
    setActiveIndex(0);
    setIsPlaying(true);
  };

  return (
    <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 md:p-8 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E6EE]">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">Interactive Architecture Flow</p>
          <h3 className="font-display text-xl font-semibold text-[#0F172A] mt-0.5">
            From customer checkout to reconciled merchant ledger
          </h3>
        </div>
        <Button variant="outline" size="sm" onClick={handlePlay}>
          <Play className="w-3.5 h-3.5" />
          <span>{isPlaying ? 'Simulating Flow...' : 'Replay Payment Flow'}</span>
        </Button>
      </div>

      {/* Connected 6-stage horizontal rail on desktop, clean grid on mobile */}
      <div className="relative mt-7">
        <div
          className="hidden lg:block absolute top-6 left-8 right-8 h-0.5 bg-[#E2E6EE]"
          aria-hidden="true"
        />
        <div
          className="hidden lg:block absolute top-6 left-8 h-0.5 bg-[#4F46E5] transition-all duration-300"
          style={{ width: `${(activeIndex / (STAGES.length - 1)) * 90}%` }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
          {STAGES.map((stage, idx) => {
            const Icon = stage.Icon;
            const isSelected = idx === activeIndex;
            const isPassed = idx < activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(idx);
                }}
                className={`text-left p-3.5 rounded-xl border transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? 'border-[#4F46E5] bg-[#EEF2FF]/70 shadow-xs'
                    : isPassed
                      ? 'border-emerald-200 bg-emerald-50/40'
                      : 'border-[#E2E6EE] bg-[#FAF9F6] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-[#4F46E5] text-white'
                        : isPassed
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-[#E2E6EE] text-[#475569]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B] tabular-nums">
                    0{stage.step}
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#0F172A] leading-snug">{stage.title}</p>
                <p className="text-[11px] text-[#64748B] mt-0.5">{stage.actor}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Panel */}
      <div className="mt-6 rounded-xl border border-[#E2E6EE] bg-[#FAF9F6] p-5 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 text-xs text-[#4F46E5] font-medium">
            <span>Stage 0{activeStage.step}</span>
            <span aria-hidden="true">·</span>
            <span>{activeStage.actor}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">~{activeStage.latencyLabel} (demo)</span>
          </div>
          <h4 className="font-display text-lg font-semibold text-[#0F172A] mt-1">
            {activeStage.title}
          </h4>
          <p className="text-sm text-[#475569] mt-1.5 leading-relaxed">{activeStage.summary}</p>
        </div>
        <div className="rounded-lg bg-white border border-[#E2E6EE] p-4">
          <p className="text-[11px] font-mono font-medium text-[#64748B]">System Specification</p>
          <p className="text-xs text-[#334155] mt-1.5 leading-relaxed">{activeStage.technicalNote}</p>
        </div>
      </div>
    </div>
  );
};
