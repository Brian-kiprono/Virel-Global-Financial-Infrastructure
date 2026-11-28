import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  FileSpreadsheet,
  Globe2,
  KeyRound,
  Lock,
  Play,
  RefreshCw,
  Repeat,
  ShieldCheck,
  Terminal,
  Webhook,
} from 'lucide-react';
import { animateHeroEntrance, animateScrollSections } from '../animations/gsap';
import { Button } from '../components/ui/Button';
import { GlobalPaymentNetwork } from '../components/diagrams/GlobalPaymentNetwork';
import { PaymentLifecycleDiagram } from '../components/diagrams/PaymentLifecycleDiagram';
import { GlobalReachMap } from '../components/diagrams/GlobalReachMap';
import { buildAnalyticsSeries, buildRegionalDistribution } from '../data/analytics';
import { usePlatform } from '../context/PlatformContext';
import { formatMoney } from '../utils/format';

const WORKFLOW_PREVIEWS = {
  paymentIntent: {
    label: 'PaymentIntent Flow',
    resource: 'POST /v1/payment_intents',
    summary: 'Orchestrates collection, risk verification, and multi-rail routing in one deterministic object.',
    fields: [
      { key: 'Amount & Currency', value: '$12,400.00 USD (minor units)' },
      { key: 'Allowed Methods', value: 'Cards, Bank Transfers, Digital Wallets' },
      { key: 'Idempotency Protection', value: '24-hour deterministic key window' },
      { key: 'Simulated Outcome', value: 'Authorized & settled to merchant ledger' },
    ],
  },
  webhookVerify: {
    label: 'Signed Webhook Event',
    resource: 'EVENT payment_intent.succeeded',
    summary: 'Delivers verifiable asynchronous settlement updates with HMAC-SHA256 signatures and replay protection.',
    fields: [
      { key: 'Signature Header', value: 'Virel-Signature (HMAC-SHA256)' },
      { key: 'Tolerance Window', value: '300 seconds timestamp guard' },
      { key: 'Delivery Policy', value: 'Exponential backoff retry schedule' },
      { key: 'Event State', value: 'Verified & acknowledged (HTTP 200)' },
    ],
  },
  payoutDispatch: {
    label: 'Batch Payout Dispatch',
    resource: 'POST /v1/payouts',
    summary: 'Distributes cleared treasury balances to verified commercial bank destinations with zero double-spend.',
    fields: [
      { key: 'Transfer Amount', value: '$28,400.00 USD' },
      { key: 'Destination Rail', value: 'Commercial Checking ···· 4419 (Demo)' },
      { key: 'Balance Guard', value: 'Verified available reserve threshold' },
      { key: 'Settlement Window', value: 'T+1 business day (illustrative)' },
    ],
  },
};

export const Home: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();
  const { transactions } = usePlatform();
  const [activeWorkflowTab, setActiveWorkflowTab] =
    useState<keyof typeof WORKFLOW_PREVIEWS>('paymentIntent');
  const [simulatedPing, setSimulatedPing] = useState<string | null>(null);
  const [intelWindow, setIntelWindow] = useState<'7d' | '30d'>('30d');

  useEffect(() => {
    const cleanHero = animateHeroEntrance(rootRef.current);
    const cleanScroll = animateScrollSections(rootRef.current);
    return () => {
      cleanHero();
      cleanScroll();
    };
  }, []);

  const chartSeries = buildAnalyticsSeries(intelWindow, 'USD', transactions);
  const regionalSeries = buildRegionalDistribution(transactions);
  const currentWorkflow = WORKFLOW_PREVIEWS[activeWorkflowTab];

  const handleTestWorkflow = () => {
    setSimulatedPing(
      `Simulated ${currentWorkflow.label} verified in 42 ms (local sandbox preview).`,
    );
  };

  return (
    <div ref={rootRef} className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="pt-12 pb-16 lg:pt-20 lg:pb-24 border-b border-[#E2E6EE] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p data-hero-animate className="text-xs font-medium text-[#4F46E5]">
                Global Financial Infrastructure · Demonstration Ecosystem
              </p>
              <h1
                data-hero-animate
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#0F172A] leading-[1.06]"
              >
                Move money across borders without friction.
              </h1>
              <p
                data-hero-animate
                className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl"
              >
                Virel unifies global payment acceptance, multi-currency collections, automated payouts, and reconciliation-grade analytics behind one clean platform and merchant workspace.
              </p>

              <div data-hero-animate className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button size="lg" onClick={() => navigate('/payment-demo')}>
                  <span>Start building</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => navigate('/products')}>
                  <span>Explore the platform</span>
                </Button>
              </div>

              <div
                data-hero-animate
                className="grid grid-cols-3 gap-5 pt-6 border-t border-[#E2E6EE]"
              >
                <div>
                  <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">6</p>
                  <p className="text-xs text-[#64748B] mt-0.5">Sample currencies</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">10</p>
                  <p className="text-xs text-[#64748B] mt-0.5">Unified modules</p>
                </div>
                <div>
                  <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">17</p>
                  <p className="text-xs text-[#64748B] mt-0.5">Platform guides</p>
                </div>
              </div>
            </div>

            <div data-hero-animate className="lg:col-span-7">
              <GlobalPaymentNetwork />
            </div>
          </div>
        </div>
      </section>

      {/* Platform Introduction — Asymmetric Bento */}
      <section data-reveal className="py-20 bg-[#FAF9F6] border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4F46E5]">Unified Financial System</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2">
                Eight core financial capabilities, composed as one coherent architecture.
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Inspect all 10 products</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              to="/products/online-payments"
              className="md:col-span-2 rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center mb-4">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#0F172A]">
                  01. Online Payments & Checkout
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Normalize cards, bank transfers, digital wallets, and mobile money under a deterministic PaymentIntent state machine.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2E6EE] flex items-center justify-between text-xs font-medium text-[#4F46E5]">
                <span>Virel Acquire & Elements</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              to="/products/global-collections"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <Globe2 className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  02. Global Collections
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Virtual multi-currency receiving accounts with structured remittance reconciliation.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel Mesh Accounts</span>
            </Link>

            <Link
              to="/products/payouts"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  03. Payouts
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Automated vendor and marketplace disbursements with arrival estimates and balance guards.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel Disburse</span>
            </Link>

            <Link
              to="/products/recurring-billing"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <Repeat className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  04. Recurring Billing
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Proration, usage metering, dunning retries, and subscription lifecycle governance.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel Cadence</span>
            </Link>

            <Link
              to="/products/currency-conversion"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <RefreshCw className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  05. Currency Conversion
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Transparent spread previews and multi-currency ledger holding across 6 sample currencies.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel FX Desk</span>
            </Link>

            <Link
              to="/products/financial-reporting"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  06. Financial Reporting
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Gross-to-net fee breakdowns, period comparisons, and downloadable CSV ledger exports.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel LedgerSight</span>
            </Link>

            <Link
              to="/products/fraud-prevention"
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 hover:border-[#4F46E5] transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#F3F5F8] text-[#0F172A] flex items-center justify-center mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0F172A]">
                  07. Fraud Prevention & APIs
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                  Explainable transaction risk scoring, 3DS triggers, dispute checklists, and clean integrations.
                </p>
              </div>
              <span className="mt-5 text-xs font-medium text-[#475569]">Virel Sentinel</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Global Payments Demonstration */}
      <section data-reveal className="py-20 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4F46E5]">End-to-End Flow</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2">
                Trace every millisecond from checkout to ledger confirmation.
              </h2>
            </div>
            <Button variant="outline" onClick={() => navigate('/payment-demo')}>
              <span>Try Interactive Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <PaymentLifecycleDiagram />
        </div>
      </section>

      {/* Financial Intelligence Section */}
      <section data-reveal className="py-20 bg-[#FAF9F6] border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4F46E5]">Financial Intelligence (Demo Data)</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2">
                Clear visibility into volume, approval rates, and regional mix.
              </h2>
            </div>
            <div className="flex items-center gap-1 p-1 bg-white border border-[#E2E6EE] rounded-lg self-start">
              <button
                type="button"
                onClick={() => setIntelWindow('7d')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  intelWindow === '7d' ? 'bg-[#4F46E5] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                7 Days
              </button>
              <button
                type="button"
                onClick={() => setIntelWindow('30d')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  intelWindow === '30d' ? 'bg-[#4F46E5] text-white' : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                30 Days
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Sample Processed Volume', value: '$284,500', note: '+14.2% vs prior period (demo)' },
              { label: 'Simulated Success Rate', value: '98.1%', note: 'Across card & bank rails' },
              { label: 'Net Revenue After Fees', value: '$275,680', note: '96.9% net margin' },
              { label: 'Scheduled Payout Speed', value: '1.2 days', note: 'Average clearing window' },
            ].map((kpi) => (
              <div key={kpi.label} className="rounded-xl border border-[#E2E6EE] bg-white p-5">
                <p className="text-xs text-[#64748B]">{kpi.label}</p>
                <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums mt-1.5">
                  {kpi.value}
                </p>
                <p className="text-xs text-[#475569] mt-1">{kpi.note}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-[#E2E6EE] bg-white p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#0F172A]">
                    Transaction Volume & Net Revenue Trend
                  </h3>
                  <p className="text-xs text-[#64748B]">Illustrative USD demonstration telemetry</p>
                </div>
                <Link to="/dashboard/analytics" className="text-xs font-semibold text-[#4F46E5] hover:underline">
                  Full Analytics
                </Link>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartSeries} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="virelVolGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.22} />
                        <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    />
                    <Tooltip
                      formatter={(val) => [formatMoney(Number(val ?? 0), 'USD'), 'Amount']}
                      contentStyle={{
                        borderRadius: '10px',
                        borderColor: '#E2E6EE',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="volume"
                      name="Gross Volume"
                      stroke="#4F46E5"
                      strokeWidth={2}
                      fill="url(#virelVolGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      name="Net Revenue"
                      stroke="#059669"
                      strokeWidth={2}
                      fill="transparent"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E2E6EE] bg-white p-6">
              <div className="mb-5">
                <h3 className="font-display text-base font-semibold text-[#0F172A]">
                  Regional Volume Distribution
                </h3>
                <p className="text-xs text-[#64748B]">Synthetic USD equivalent by corridor</p>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={regionalSeries}
                    layout="vertical"
                    margin={{ top: 4, right: 16, left: 20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" horizontal={false} />
                    <XAxis
                      type="number"
                      tick={{ fontSize: 11, fill: '#64748B' }}
                      axisLine={false}
                      tickLine={false}
                      tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
                    />
                    <YAxis
                      type="category"
                      dataKey="region"
                      width={110}
                      tick={{ fontSize: 11, fill: '#334155' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(val) => [formatMoney(Number(val ?? 0), 'USD'), 'Volume']}
                      contentStyle={{ borderRadius: '10px', borderColor: '#E2E6EE', fontSize: '12px' }}
                    />
                    <Bar dataKey="volumeUsd" fill="#4F46E5" radius={[0, 6, 6, 0]} barSize={18} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Developer & Operations Architecture — Clean Light Visual Inspector (No Raw Code) */}
      <section data-reveal className="py-20 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium text-[#4F46E5]">Built for Engineers & Ops</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight leading-tight">
                Predictable orchestration, structured schemas, and verifiable webhooks.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                Explore resource lifecycles visually, verify idempotency behavior, and run interactive sandbox requests in our API Explorer without leaving your browser.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  { Icon: Terminal, title: 'Interactive API Playground', desc: 'Configure parameters, inspect status codes, headers, and structured outputs.' },
                  { Icon: Webhook, title: 'HMAC-Signed Webhooks', desc: 'Deterministic event delivery with constant-time signature checks.' },
                  { Icon: KeyRound, title: 'Idempotent by Default', desc: 'Safe retries on network timeouts without double-charging.' },
                ].map((item) => {
                  const Icon = item.Icon;
                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] border border-indigo-200 flex items-center justify-center text-[#4F46E5] shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#0F172A]">{item.title}</p>
                        <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3 pt-3">
                <Button onClick={() => navigate('/developers')}>Read Documentation</Button>
                <Button variant="outline" onClick={() => navigate('/api-explorer')}>
                  Open API Playground
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap gap-2">
                {(Object.keys(WORKFLOW_PREVIEWS) as Array<keyof typeof WORKFLOW_PREVIEWS>).map(
                  (key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setActiveWorkflowTab(key);
                        setSimulatedPing(null);
                      }}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                        activeWorkflowTab === key
                          ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                          : 'bg-[#FAF9F6] text-[#475569] border-[#E2E6EE] hover:text-[#0F172A]'
                      }`}
                    >
                      {WORKFLOW_PREVIEWS[key].label}
                    </button>
                  ),
                )}
              </div>

              <div className="rounded-2xl border border-[#E2E6EE] bg-[#FAF9F6] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E6EE]">
                  <div>
                    <span className="text-xs font-mono font-semibold text-[#4F46E5]">
                      {currentWorkflow.resource}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#0F172A] mt-0.5">
                      {currentWorkflow.label}
                    </h3>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleTestWorkflow}>
                    <Play className="w-3.5 h-3.5" />
                    <span>Test Event</span>
                  </Button>
                </div>

                <p className="text-xs text-[#475569] leading-relaxed">{currentWorkflow.summary}</p>

                <div className="rounded-xl bg-white border border-[#E2E6EE] divide-y divide-[#E2E6EE]">
                  {currentWorkflow.fields.map((f) => (
                    <div
                      key={f.key}
                      className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs"
                    >
                      <span className="text-[#64748B] font-medium">{f.key}</span>
                      <span className="font-mono font-semibold text-[#0F172A]">{f.value}</span>
                    </div>
                  ))}
                </div>

                {simulatedPing && (
                  <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 flex items-center gap-2 text-xs text-emerald-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{simulatedPing}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Reliability */}
      <section data-reveal className="py-20 bg-[#FAF9F6] border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#4F46E5]">Security & Transparency</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2">
              Honest security architecture without fabricated compliance claims.
            </h2>
            <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
              We strictly distinguish what is actively implemented in this frontend demonstration from enterprise infrastructure controls required prior to commercial processing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                title: 'Zero Card Storage in Browser',
                status: 'Implemented in Demo',
                desc: 'Checkout demos use clearly marked synthetic test presets. Real card numbers are never collected, stored, or transmitted.',
              },
              {
                title: 'Schema Input Validation',
                status: 'Implemented in Demo',
                desc: 'Zod schemas and strict TypeScript types validate customer inputs, pricing bounds, and support forms before state mutation.',
              },
              {
                title: 'Non-Secret Client Tokens',
                status: 'Implemented in Demo',
                desc: 'Dashboard settings display clearly marked sample placeholders (pk_demo_*) and never expose live secret keys.',
              },
              {
                title: 'Encryption in Transit (TLS)',
                status: 'Platform Architecture',
                desc: 'Production API specifications mandate TLS 1.2+ encryption and strict Bearer token authentication.',
              },
              {
                title: 'Webhook HMAC Verification',
                status: 'Platform Architecture',
                desc: 'Server SDKs document constant-time signature validation with replay-window tolerances.',
              },
              {
                title: 'Audit Logging & RBAC',
                status: 'Illustrative Workspace',
                desc: 'Transaction timelines and team role models demonstrate operational accountability across finance and engineering.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#E2E6EE] bg-white p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <Lock className="w-4 h-4 text-[#4F46E5]" />
                    <span className="text-[11px] font-mono text-[#64748B]">{item.status}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#0F172A]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] mt-2 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section data-reveal className="py-20 bg-white border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#4F46E5]">Global Reach (Illustrative Corridors)</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight mt-2">
              Explore regional currencies and payment method preferences.
            </h2>
          </div>

          <GlobalReachMap />
        </div>
      </section>

      {/* Final CTA — Crisp Light Architectural Banner */}
      <section data-reveal className="py-20 bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-white via-[#F5F7FF] to-[#EEF2FF] text-[#0F172A] p-8 sm:p-12 lg:p-14 border border-[#E2E6EE] flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#4F46E5]">Interactive Sandbox</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mt-1">
                Experience the complete platform live.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] mt-3 leading-relaxed">
                Run a simulated multi-currency checkout and watch the transaction immediately update balances, analytics charts, and ledger exports in the Merchant Dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button size="lg" onClick={() => navigate('/payment-demo')}>
                <span>Launch Checkout Demo</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/dashboard')}>
                Open Dashboard
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
