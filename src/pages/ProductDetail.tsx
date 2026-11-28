import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { Button } from '../components/ui/Button';

export const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  return (
    <div className="bg-[#FAF9F6] pb-20">
      {/* Product Hero */}
      <section className="bg-white border-b border-[#E2E6EE] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all products</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium text-[#4F46E5]">{product.category}</p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] tracking-tight">
                {product.name}
              </h1>
              <p className="text-lg text-[#334155] font-medium">{product.shortTagline}</p>
              <p className="text-base text-[#475569] leading-relaxed">{product.description}</p>

              <div className="flex flex-wrap gap-3 pt-3">
                <Button onClick={() => navigate('/payment-demo')}>
                  <span>Test in Checkout Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button variant="outline" onClick={() => navigate('/api-explorer')}>
                  Inspect API Endpoint
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E2E6EE] bg-[#FAF9F6] p-6">
              <h2 className="font-display text-sm font-semibold text-[#0F172A] mb-4">
                Technical Capabilities (Demo Spec)
              </h2>
              <dl className="divide-y divide-[#E2E6EE] text-sm">
                {product.technicalSpecs.map((spec) => (
                  <div key={spec.label} className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-xs text-[#64748B]">{spec.label}</dt>
                    <dd className="text-xs font-mono font-semibold text-[#0F172A] text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Stages */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-6">
            How {product.name} works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.architectureStages.map((stage) => (
              <div key={stage.stage} className="rounded-xl border border-[#E2E6EE] bg-white p-5">
                <p className="text-xs font-mono text-[#4F46E5] font-semibold">{stage.role}</p>
                <h3 className="font-display text-base font-semibold text-[#0F172A] mt-1">
                  {stage.stage}
                </h3>
                <p className="text-xs text-[#475569] mt-2 leading-relaxed">{stage.note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Features + Benefits & Use Cases (No live raw code) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">Key Capabilities</h2>
            <div className="space-y-3">
              {product.features.map((feat) => (
                <div key={feat.title} className="rounded-xl border border-[#E2E6EE] bg-white p-5">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-[#0F172A]">{feat.title}</h3>
                      <p className="text-xs text-[#475569] mt-1 leading-relaxed">{feat.detail}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Operational Benefits & Use Cases
            </h2>
            <div className="rounded-xl border border-[#E2E6EE] bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#4F46E5]">
                <Layers className="w-4 h-4" />
                <span>Platform Outcomes</span>
              </div>
              <ul className="space-y-2.5">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-xs text-[#334155]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E2E6EE] bg-white p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0F172A]">Use Cases</h3>
              {product.useCases.map((uc) => (
                <div key={uc.sector} className="pt-2 border-t border-[#E2E6EE] first:border-t-0 first:pt-0">
                  <p className="text-xs font-semibold text-[#4F46E5]">{uc.sector}</p>
                  <p className="text-xs text-[#475569] mt-1">{uc.scenario}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] mb-5">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-sm font-semibold text-[#0F172A]">{faq.question}</h3>
                <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
