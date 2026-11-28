import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Check, Info } from 'lucide-react';
import { PRICING_COMPARISON, PRICING_PLANS } from '../data/pricing';
import { Button } from '../components/ui/Button';
import { formatMoney } from '../utils/format';

export const Pricing: React.FC = () => {
  const navigate = useNavigate();

  // Interactive Calculator Inputs
  const [selectedPlanId, setSelectedPlanId] = useState<'starter' | 'growth' | 'enterprise'>('growth');
  const [monthlyVolume, setMonthlyVolume] = useState<number>(150000);
  const [avgTxValue, setAvgTxValue] = useState<number>(125);
  const [intlPercent, setIntlPercent] = useState<number>(28);
  const [fxPercent, setFxPercent] = useState<number>(18);

  const selectedPlan = PRICING_PLANS.find((p) => p.id === selectedPlanId) ?? PRICING_PLANS[1];

  const calc = useMemo(() => {
    const safeVolume = Math.max(0, monthlyVolume);
    const safeAvg = Math.max(1, avgTxValue);
    const txCount = Math.round(safeVolume / safeAvg);
    const fxVolume = safeVolume * (Math.min(100, Math.max(0, fxPercent)) / 100);
    const intlVolume = safeVolume * (Math.min(100, Math.max(0, intlPercent)) / 100);

    const baseProcessingFee =
      safeVolume * (selectedPlan.domesticRatePercent / 100) + txCount * selectedPlan.fixedFeeUsd;
    const internationalFee = intlVolume * (selectedPlan.internationalAddPercent / 100);
    const fxConversionFee = fxVolume * (selectedPlan.fxSpreadPercent / 100);
    const monthlyFixed = selectedPlan.monthlyFeeUsd ?? 0;

    const totalCost = baseProcessingFee + internationalFee + fxConversionFee + monthlyFixed;
    const effectiveRate = safeVolume > 0 ? (totalCost / safeVolume) * 100 : 0;

    return {
      txCount,
      fxVolume,
      baseProcessingFee,
      internationalFee,
      fxConversionFee,
      monthlyFixed,
      totalCost,
      effectiveRate,
    };
  }, [monthlyVolume, avgTxValue, intlPercent, fxPercent, selectedPlan]);

  const handleTxCountChange = (count: number) => {
    const safeCount = Math.max(1, count);
    setMonthlyVolume(Math.round(safeCount * avgTxValue));
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E6EE] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#4F46E5]">
              Proposed Demonstration Pricing · Illustrative Estimates Only
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] tracking-tight mt-2">
              Transparent fee structures built for global volume.
            </h1>
            <p className="text-base text-[#475569] mt-4 leading-relaxed">
              Review our proposed demonstration tiers and model your monthly processing, cross-border, and FX conversion costs instantly. These figures are illustrative sandbox estimates, not binding commercial quotations.
            </p>
          </div>

          {/* 3 Plan Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-12">
            {PRICING_PLANS.map((plan) => {
              const isHighlighted = plan.id === 'growth';
              return (
                <div
                  key={plan.id}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#F5F7FF] text-[#0F172A] border-2 border-[#4F46E5] shadow-sm'
                      : 'bg-[#FAF9F6] text-[#0F172A] border border-[#E2E6EE]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-display text-2xl font-bold">{plan.name}</h2>
                      <span
                        className={`text-xs font-mono font-semibold ${
                          isHighlighted ? 'text-[#4F46E5]' : 'text-[#64748B]'
                        }`}
                      >
                        {isHighlighted ? 'Popular Demo Tier' : 'Demo Tier'}
                      </span>
                    </div>
                    <p className="text-xs mt-1 text-[#475569]">{plan.audience}</p>

                    <div className="mt-6 pb-6 border-b border-[#E2E6EE]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono text-3xl font-bold tabular-nums">
                          {plan.domesticRatePercent.toFixed(2)}%
                        </span>
                        <span className="font-mono text-sm text-[#475569] tabular-nums">
                          + ${plan.fixedFeeUsd.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs mt-1.5 text-[#64748B]">
                        {plan.monthlyFeeUsd === 0
                          ? '$0/mo platform fee · pay as you go'
                          : `$${plan.monthlyFeeUsd}/mo proposed platform base`}
                      </p>
                    </div>

                    <p className="text-xs leading-relaxed mt-5 text-[#475569]">
                      {plan.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {plan.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#4F46E5]' : 'text-emerald-600'
                            }`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E2E6EE] space-y-2">
                    <p className="text-[11px] font-mono text-[#64748B]">
                      {plan.payoutFeeNote}
                    </p>
                    <Button
                      variant={isHighlighted ? 'primary' : 'outline'}
                      className="w-full"
                      onClick={() => {
                        if (plan.id === 'enterprise') {
                          navigate('/support');
                        } else {
                          setSelectedPlanId(plan.id);
                          document.getElementById('pricing-calculator')?.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {plan.ctaLabel}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Pricing Calculator */}
      <section id="pricing-calculator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8 lg:p-10 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E2E6EE]">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#4F46E5]">
                <Calculator className="w-4 h-4" />
                <span>Interactive Cost Estimator (Illustrative)</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1">
                Model your monthly platform economics
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F3F5F8] rounded-lg border border-[#E2E6EE]">
              {PRICING_PLANS.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    selectedPlanId === plan.id
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8">
            {/* Left Inputs */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex justify-between text-xs font-medium mb-2">
                  <label htmlFor="calc-volume" className="text-[#334155]">
                    Monthly Transaction Volume (USD)
                  </label>
                  <span className="font-mono font-semibold text-[#0F172A] tabular-nums">
                    {formatMoney(monthlyVolume, 'USD')}
                  </span>
                </div>
                <input
                  id="calc-volume"
                  type="range"
                  min={5000}
                  max={2500000}
                  step={5000}
                  value={monthlyVolume}
                  onChange={(e) => setMonthlyVolume(Number(e.target.value))}
                  className="w-full accent-[#4F46E5] cursor-pointer"
                />
                <div className="mt-2">
                  <input
                    type="number"
                    min={0}
                    aria-label="Monthly transaction volume exact input"
                    value={monthlyVolume}
                    onChange={(e) => setMonthlyVolume(Math.max(0, Number(e.target.value) || 0))}
                    className="w-full sm:w-52 px-3 py-2 rounded-lg border border-[#CBD5E1] text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="calc-avg" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Average Transaction Value (USD)
                  </label>
                  <input
                    id="calc-avg"
                    type="number"
                    min={1}
                    value={avgTxValue}
                    onChange={(e) => setAvgTxValue(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5E1] text-sm font-mono tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="calc-count" className="block text-xs font-medium text-[#334155] mb-1.5">
                    Monthly Transaction Count (auto-synced)
                  </label>
                  <input
                    id="calc-count"
                    type="number"
                    min={1}
                    value={calc.txCount}
                    onChange={(e) => handleTxCountChange(Number(e.target.value) || 1)}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#CBD5E1] text-sm font-mono tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <div className="flex justify-between text-xs font-medium mb-2">
                    <label htmlFor="calc-intl" className="text-[#334155]">
                      International Payments Share
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{intlPercent}%</span>
                  </div>
                  <input
                    id="calc-intl"
                    type="range"
                    min={0}
                    max={100}
                    value={intlPercent}
                    onChange={(e) => setIntlPercent(Number(e.target.value))}
                    className="w-full accent-[#4F46E5] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs font-medium mb-2">
                    <label htmlFor="calc-fx" className="text-[#334155]">
                      FX Conversion Share
                    </label>
                    <span className="font-mono font-semibold tabular-nums">{fxPercent}%</span>
                  </div>
                  <input
                    id="calc-fx"
                    type="range"
                    min={0}
                    max={100}
                    value={fxPercent}
                    onChange={(e) => setFxPercent(Number(e.target.value))}
                    className="w-full accent-[#4F46E5] cursor-pointer"
                  />
                </div>
              </div>

              <p className="text-xs text-[#64748B] flex items-start gap-2 pt-2">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#4F46E5]" />
                <span>
                  FX volume computed as {formatMoney(calc.fxVolume, 'USD')} ({fxPercent}% of monthly volume). Estimates reflect proposed demonstration fee formulas and are not commercial quotes.
                </span>
              </p>
            </div>

            {/* Right Results Readout */}
            <div className="lg:col-span-5 rounded-2xl bg-[#FAF9F6] border border-[#E2E6EE] p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono text-[#4F46E5]">
                  Estimated Monthly Cost · {selectedPlan.name} Plan
                </p>
                <p className="font-mono text-4xl font-bold text-[#0F172A] tabular-nums mt-2">
                  {formatMoney(calc.totalCost, 'USD')}
                </p>
                <p className="text-xs text-[#475569] mt-1 font-mono tabular-nums">
                  Effective all-in fee rate: {calc.effectiveRate.toFixed(2)}%
                </p>

                <dl className="mt-6 pt-5 border-t border-[#E2E6EE] space-y-3 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#64748B]">
                      Base processing ({selectedPlan.domesticRatePercent}% + ${selectedPlan.fixedFeeUsd.toFixed(2)} × {calc.txCount.toLocaleString()})
                    </dt>
                    <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {formatMoney(calc.baseProcessingFee, 'USD')}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#64748B]">
                      International surcharge (+{selectedPlan.internationalAddPercent}% on {intlPercent}%)
                    </dt>
                    <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {formatMoney(calc.internationalFee, 'USD')}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#64748B]">
                      Currency conversion ({selectedPlan.fxSpreadPercent}% on {fxPercent}%)
                    </dt>
                    <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {formatMoney(calc.fxConversionFee, 'USD')}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#64748B]">Monthly platform fee</dt>
                    <dd className="font-mono font-semibold text-[#0F172A] tabular-nums">
                      {formatMoney(calc.monthlyFixed, 'USD')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E2E6EE]">
                <Button className="w-full" onClick={() => navigate('/payment-demo')}>
                  Test Payment Flow in Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Matrix (Desktop Table + Mobile Stacked Cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="mb-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Plan Comparison Matrix
          </h2>
          <p className="text-sm text-[#475569] mt-1">
            Concrete limits, demonstration fee rules, and operational features per plan.
          </p>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs font-semibold text-[#0F172A]">
                <th className="py-4 px-6">Capability</th>
                <th className="py-4 px-6">Starter</th>
                <th className="py-4 px-6 text-[#4F46E5]">Growth</th>
                <th className="py-4 px-6">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EE] text-xs">
              {PRICING_COMPARISON.map((row) => (
                <tr key={row.capability} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 px-6">
                    <span className="font-semibold text-[#0F172A] block">{row.capability}</span>
                    <span className="text-[11px] text-[#64748B]">{row.category}</span>
                  </td>
                  <td className="py-3.5 px-6 font-mono text-[#334155]">{row.starter}</td>
                  <td className="py-3.5 px-6 font-mono font-semibold text-[#0F172A]">{row.growth}</td>
                  <td className="py-3.5 px-6 font-mono text-[#334155]">{row.enterprise}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-3">
          {PRICING_COMPARISON.map((row) => (
            <div key={row.capability} className="rounded-xl border border-[#E2E6EE] bg-white p-4 space-y-2">
              <p className="text-xs font-semibold text-[#0F172A]">{row.capability}</p>
              <div className="grid grid-cols-3 gap-2 text-[11px] pt-2 border-t border-[#E2E6EE]">
                <div>
                  <span className="text-[#64748B] block">Starter</span>
                  <span className="font-mono text-[#0F172A]">{row.starter}</span>
                </div>
                <div>
                  <span className="text-[#4F46E5] font-semibold block">Growth</span>
                  <span className="font-mono text-[#0F172A]">{row.growth}</span>
                </div>
                <div>
                  <span className="text-[#64748B] block">Enterprise</span>
                  <span className="font-mono text-[#0F172A]">{row.enterprise}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
