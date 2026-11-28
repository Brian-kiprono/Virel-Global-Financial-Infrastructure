import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Compass, Cpu, Globe2, Shield } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#FAF9F6] pb-20">
      <section className="bg-white border-b border-[#E2E6EE] py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-xs font-medium text-[#4F46E5]">About Virel</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0F172A] tracking-tight leading-[1.08]">
            Financial infrastructure engineered for clarity, precision, and borderless scale.
          </h1>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-3xl">
            Virel is an original global payments platform concept demonstrating how modern engineering teams unify checkout acceptance, multi-currency treasury, payouts, and ledger analytics into one coherent operating system.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E2E6EE] bg-white p-7">
            <Compass className="w-5 h-5 text-[#4F46E5] mb-3" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Our Mission</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Give ambitious businesses programmable, transparent, and resilient financial rails—removing the brittle patchwork of regional gateways, opaque FX markups, and manual reconciliation spreadsheets.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E6EE] bg-white p-7">
            <Cpu className="w-5 h-5 text-[#4F46E5] mb-3" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Engineering Philosophy</h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Financial software demands deterministic state machines, idempotent mutations, legible tabular numbers, and honest operational boundaries. Every interaction should explain what happened and why.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-8 space-y-6">
          <h2 className="font-display text-2xl font-bold text-[#0F172A]">Design & Trust Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <Globe2 className="w-4 h-4 text-[#4F46E5] mb-2" />
              <h3 className="text-sm font-semibold text-[#0F172A]">Multi-Currency Native</h3>
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                Present local pricing and inspect treasury spreads openly without hidden conversion layers.
              </p>
            </div>
            <div>
              <Shield className="w-4 h-4 text-[#4F46E5] mb-2" />
              <h3 className="text-sm font-semibold text-[#0F172A]">Honest Compliance Boundaries</h3>
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                This application operates strictly as a frontend demonstration environment with synthetic data and zero unverified licensing claims.
              </p>
            </div>
            <div>
              <Compass className="w-4 h-4 text-[#4F46E5] mb-2" />
              <h3 className="text-sm font-semibold text-[#0F172A]">Unified Operator & Developer UX</h3>
              <p className="text-xs text-[#475569] mt-1 leading-relaxed">
                Finance teams and software engineers share the same transaction references, timelines, and ledger vocabulary.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-white to-[#EEF2FF] text-[#0F172A] border border-[#E2E6EE] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl font-bold">Explore the working ecosystem</h2>
            <p className="text-sm text-[#475569] mt-1">
              Test checkout simulation or enter the Merchant Dashboard.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => navigate('/dashboard')}>
              <span>Open Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button variant="outline" onClick={() => navigate('/support')}>
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};
