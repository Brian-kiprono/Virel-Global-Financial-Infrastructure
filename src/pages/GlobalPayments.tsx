import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Globe2, SlidersHorizontal } from 'lucide-react';
import { PaymentLifecycleDiagram } from '../components/diagrams/PaymentLifecycleDiagram';
import { GlobalReachMap } from '../components/diagrams/GlobalReachMap';
import { CurrencyConverterDemo } from '../components/diagrams/CurrencyConverterDemo';
import { GLOBAL_REGIONS, PAYMENT_METHOD_CATALOG } from '../data/regions';
import { PaymentMethodType } from '../types';
import { Button } from '../components/ui/Button';

export const GlobalPayments: React.FC = () => {
  const navigate = useNavigate();
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>('card');

  // Configurable demonstration availability toggles per region
  const [regionAvailability, setRegionAvailability] = useState<Record<string, PaymentMethodType[]>>(() => {
    const init: Record<string, PaymentMethodType[]> = {};
    GLOBAL_REGIONS.forEach((r) => {
      init[r.id] = [...r.supportedMethods];
    });
    return init;
  });

  const activeMethodSpec =
    PAYMENT_METHOD_CATALOG.find((m) => m.id === selectedMethod) ?? PAYMENT_METHOD_CATALOG[0];

  const toggleMethodInRegion = (regionId: string, method: PaymentMethodType) => {
    setRegionAvailability((prev) => {
      const current = prev[regionId] ?? [];
      const exists = current.includes(method);
      return {
        ...prev,
        [regionId]: exists ? current.filter((m) => m !== method) : [...current, method],
      };
    });
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Header */}
      <section className="bg-white border-b border-[#E2E6EE] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#4F46E5]">
              Global Payments Architecture · Demonstration Capabilities
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] tracking-tight mt-2">
              Orchestrate local payment methods across international corridors.
            </h1>
            <p className="text-base text-[#475569] mt-4 leading-relaxed">
              Follow the lifecycle of a payment from customer initiation through clearing and merchant settlement, and configure illustrative payment method availability by region.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <Button onClick={() => navigate('/payment-demo')}>
                <span>Try Live Checkout Simulator</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={() => navigate('/developers/payment-methods')}>
                Read PaymentMethods Docs
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        {/* 6-Stage Animated Lifecycle */}
        <PaymentLifecycleDiagram />

        {/* Interactive Payment Method Selector */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-medium text-[#4F46E5]">Rail Explorer</p>
            <h2 className="font-display text-3xl font-bold text-[#0F172A] mt-1">
              How different payment rails move funds
            </h2>
            <p className="text-sm text-[#475569] mt-2 max-w-2xl">
              Not every payment method operates identically or is available in every jurisdiction. Select a method below to inspect its simulated settlement model.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-2">
              {PAYMENT_METHOD_CATALOG.map((method) => {
                const active = method.id === selectedMethod;
                return (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethod(method.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#4F46E5] bg-white shadow-xs'
                        : 'border-[#E2E6EE] bg-white/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0F172A]">{method.label}</span>
                      <span className="text-[11px] font-mono text-[#64748B]">
                        {method.sampleRegions.length} sample regions
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] mt-1">{method.settlementWindow}</p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#E2E6EE]">
                <div>
                  <p className="text-xs font-mono text-[#4F46E5]">Illustrative Rail Specification</p>
                  <h3 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
                    {activeMethodSpec.label}
                  </h3>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-md bg-[#F3F5F8] border border-[#E2E6EE] text-[#334155]">
                  Chargeback Risk: {activeMethodSpec.chargebackRisk}
                </span>
              </div>

              <p className="text-sm text-[#475569] leading-relaxed">
                {activeMethodSpec.description}
              </p>

              <div className="rounded-xl bg-[#F5F7FF] text-[#0F172A] p-4 border border-indigo-200">
                <p className="text-[11px] font-mono font-semibold text-[#4F46E5] mb-1.5">Settlement Sequence</p>
                <p className="text-xs font-mono leading-relaxed">{activeMethodSpec.flowDetail}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0F172A] mb-2">
                  Configured Sample Regions
                </p>
                <div className="flex flex-wrap gap-2">
                  {activeMethodSpec.sampleRegions.map((reg) => (
                    <span
                      key={reg}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-[#FAF9F6] border border-[#E2E6EE] text-[#334155]"
                    >
                      <Globe2 className="w-3.5 h-3.5 text-[#4F46E5]" />
                      <span>{reg}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Configurable Availability Matrix */}
        <section className="rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#4F46E5]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Configurable Demonstration Matrix</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F172A] mt-1">
                Regional Payment Method Availability
              </h2>
              <p className="text-xs text-[#64748B] mt-1">
                Toggle cells below to simulate merchant payment-method routing policies per region.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto virel-scroll">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[#E2E6EE] text-xs text-[#64748B]">
                  <th className="py-3 pr-4 font-medium">Region (Demo)</th>
                  <th className="py-3 px-3 font-medium">Currency</th>
                  {PAYMENT_METHOD_CATALOG.map((m) => (
                    <th key={m.id} className="py-3 px-3 font-medium text-center">
                      {m.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EE] text-xs">
                {GLOBAL_REGIONS.map((region) => {
                  const enabledList = regionAvailability[region.id] ?? [];
                  return (
                    <tr key={region.id} className="hover:bg-[#FAF9F6]">
                      <td className="py-3.5 pr-4 font-semibold text-[#0F172A]">{region.name}</td>
                      <td className="py-3.5 px-3 font-mono text-[#475569]">{region.currency}</td>
                      {PAYMENT_METHOD_CATALOG.map((method) => {
                        const enabled = enabledList.includes(method.id);
                        return (
                          <td key={method.id} className="py-3.5 px-3 text-center">
                            <button
                              type="button"
                              onClick={() => toggleMethodInRegion(region.id, method.id)}
                              aria-pressed={enabled}
                              aria-label={`Toggle ${method.label} for ${region.name}`}
                              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer ${
                                enabled
                                  ? 'bg-[#EEF2FF] border-[#4F46E5] text-[#4F46E5]'
                                  : 'bg-[#FAF9F6] border-[#E2E6EE] text-slate-300 hover:border-[#CBD5E1]'
                              }`}
                            >
                              {enabled ? <Check className="w-4 h-4" /> : <span className="text-xs">—</span>}
                            </button>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Regional Explorer & FX Simulator */}
        <GlobalReachMap />
        <CurrencyConverterDemo />
      </div>
    </div>
  );
};
