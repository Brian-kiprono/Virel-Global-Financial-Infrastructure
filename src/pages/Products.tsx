import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Button } from '../components/ui/Button';
import { CurrencyConverterDemo } from '../components/diagrams/CurrencyConverterDemo';
import { PayoutSettlementDiagram } from '../components/diagrams/PayoutSettlementDiagram';

type CategoryFilter = 'All' | 'Accept' | 'Disburse & Treasury' | 'Intelligence & Protection';

export const Products: React.FC = () => {
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const navigate = useNavigate();

  const filtered =
    filter === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FAF9F6]">
      {/* Page Hero */}
      <section className="bg-white border-b border-[#E2E6EE] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-[#4F46E5]">Product Suite · 10 Core Modules</p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] tracking-tight mt-2">
              Modular financial products engineered to compose together.
            </h1>
            <p className="text-base text-[#475569] mt-4 leading-relaxed">
              Each Virel module solves a distinct operational stage—from checkout presentation and local bank collections to treasury FX, payouts, and audit-ready reporting.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-8">
            {(['All', 'Accept', 'Disburse & Treasury', 'Intelligence & Protection'] as CategoryFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    filter === cat
                      ? 'bg-[#4F46E5] text-white border-[#4F46E5]'
                      : 'bg-[#FAF9F6] text-[#475569] border-[#E2E6EE] hover:text-[#0F172A]'
                  }`}
                >
                  {cat}
                </button>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Varied Visual Compositions per Product Function (No raw code blocks) */}
      <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {filtered.map((product, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <article
              key={product.slug}
              className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-semibold text-[#4F46E5]">{product.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{product.technicalSpecs[0]?.value}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-2">
                      {product.name}
                    </h2>
                    <p className="text-sm font-medium text-[#334155] mt-1">{product.shortTagline}</p>
                    <p className="text-sm text-[#475569] mt-3 leading-relaxed">
                      {product.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {product.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E2E6EE] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-4 text-xs">
                      {product.technicalSpecs.slice(0, 2).map((spec) => (
                        <div key={spec.label}>
                          <span className="text-[#64748B] block">{spec.label}</span>
                          <span className="font-mono font-medium text-[#0F172A]">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                    <Link
                      to={`/products/${product.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline whitespace-nowrap"
                    >
                      <span>Explore {product.name}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Light Visual Composition per Product Function */}
                <div
                  className={`lg:col-span-6 p-6 sm:p-8 bg-[#FAF9F6] border-t lg:border-t-0 ${
                    isEven ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
                  } border-[#E2E6EE] flex flex-col justify-center`}
                >
                  {idx % 3 === 0 ? (
                    <div className="space-y-3">
                      <p className="text-xs font-mono font-semibold text-[#4F46E5]">
                        Technical Specification Matrix
                      </p>
                      <div className="rounded-xl bg-white border border-[#E2E6EE] divide-y divide-[#E2E6EE]">
                        {product.technicalSpecs.map((spec) => (
                          <div
                            key={spec.label}
                            className="px-4 py-3 flex items-center justify-between gap-4 text-xs"
                          >
                            <span className="text-[#64748B]">{spec.label}</span>
                            <span className="font-mono font-semibold text-[#0F172A] text-right">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl bg-[#EEF2FF]/70 border border-indigo-200 p-4">
                        <p className="text-[11px] font-semibold text-[#4F46E5]">Primary Use Case</p>
                        <p className="text-xs text-[#334155] mt-1">
                          {product.useCases[0]?.sector}: {product.useCases[0]?.scenario}
                        </p>
                      </div>
                    </div>
                  ) : idx % 3 === 1 ? (
                    <div className="space-y-3">
                      <p className="text-xs font-mono font-semibold text-[#64748B]">
                        Execution Architecture
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.architectureStages.map((st) => (
                          <div
                            key={st.stage}
                            className="rounded-xl bg-white border border-[#E2E6EE] p-3.5"
                          >
                            <p className="text-xs font-semibold text-[#0F172A]">{st.stage}</p>
                            <p className="text-[11px] font-mono text-[#4F46E5] mt-0.5">{st.role}</p>
                            <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">{st.note}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <p className="text-xs font-mono font-semibold text-[#64748B]">
                        Core Capabilities
                      </p>
                      <div className="rounded-xl bg-white border border-[#E2E6EE] divide-y divide-[#E2E6EE]">
                        {product.features.map((f) => (
                          <div key={f.title} className="p-3.5">
                            <p className="text-xs font-semibold text-[#0F172A]">{f.title}</p>
                            <p className="text-xs text-[#64748B] mt-1">{f.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        <div className="pt-6 space-y-8">
          <CurrencyConverterDemo />
          <PayoutSettlementDiagram />
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-white to-[#EEF2FF] text-[#0F172A] border border-[#E2E6EE] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">Ready to test checkout or explore the API?</h2>
            <p className="text-sm text-[#475569] mt-1">
              Every simulated flow integrates directly with the local Merchant Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate('/payment-demo')}>Open Checkout Demo</Button>
            <Button variant="outline" onClick={() => navigate('/api-explorer')}>
              API Explorer
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
