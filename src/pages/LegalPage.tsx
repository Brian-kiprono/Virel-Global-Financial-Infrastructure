import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

interface LegalDoc {
  title: string;
  updated: string;
  sections: { heading: string; body: string }[];
}

const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    title: 'Privacy Policy (Demonstration Draft)',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Demonstration Scope & Local Persistence',
        body: 'This application operates strictly as a client-side demonstration ecosystem. Inputs entered into the Checkout Simulator, Customer Creator, or Settings are stored locally in your browser localStorage so you can inspect stateful dashboard interactions. No data is transmitted to a live payment processor.',
      },
      {
        heading: '2. Prohibition on Sensitive Financial Information',
        body: 'Do not enter real personal government identifiers, live bank account credentials, or real payment card numbers anywhere in this interface. Use only synthetic demonstration values.',
      },
      {
        heading: '3. Commercial Deployment Notice',
        body: 'Before any commercial launch, qualified legal counsel must draft jurisdiction-specific privacy disclosures covering GDPR, CCPA, data retention, and processor sub-lists.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service (Demonstration Draft)',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Non-Commercial Evaluation Purpose',
        body: 'Virel is provided as an interactive software architecture and UI/UX demonstration. No financial clearing, money transmission, custody, or underwriting services are offered through this website.',
      },
      {
        heading: '2. Illustrative Pricing & FX Disclaimers',
        body: 'All fee schedules, calculator outputs, and exchange rates displayed across Pricing and FX Desk are illustrative models only and do not constitute a binding offer.',
      },
    ],
  },
  cookies: {
    title: 'Cookie & Local Storage Policy (Demonstration Draft)',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Essential Local State',
        body: 'The platform uses browser localStorage key virel_demo_platform_state_v1 to preserve simulated transactions, display currency preferences, and dashboard filters across page reloads. You may reset this state anytime inside Dashboard Settings.',
      },
    ],
  },
  security: {
    title: 'Security Architecture & Boundaries',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Implemented Frontend Controls',
        body: 'Implemented controls in this codebase include strict TypeScript typing, Zod input validation, React safe JSX escaping (zero raw HTML injection), non-secret demo credential placeholders (pk_demo_*, whsec_demo_*), and RFC-4180 CSV escaping.',
      },
      {
        heading: '2. Explicit Absence of Regulatory Certifications',
        body: 'Virel does not claim PCI DSS certification, PSD2 licensing, SOC 2 attestation, or banking charters in this demonstration build. Those certifications apply exclusively to audited production infrastructure.',
      },
    ],
  },
  'acceptable-use': {
    title: 'Acceptable Use Policy (Demonstration Draft)',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Permitted Evaluation',
        body: 'Evaluators may test API Explorer payloads, checkout flows, CSV exports, and dashboard workflows freely using synthetic data.',
      },
    ],
  },
  'risk-disclosure': {
    title: 'Risk Disclosure (Demonstration Draft)',
    updated: 'November 28, 2026',
    sections: [
      {
        heading: '1. Simulated Financial Telemetry',
        body: 'All transaction volumes, success rates, risk scores, disputes, and settlement schedules shown in charts and tables are synthetic demonstration figures. Do not rely on these metrics for financial forecasting or treasury decisions.',
      },
    ],
  },
};

export const LegalPage: React.FC = () => {
  const { docType } = useParams<{ docType: string }>();
  const key = docType && LEGAL_DOCS[docType] ? docType : 'privacy';
  const doc = LEGAL_DOCS[key];

  return (
    <div className="bg-[#FAF9F6] py-14 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap gap-2">
          {Object.entries(LEGAL_DOCS).map(([slug, item]) => (
            <Link
              key={slug}
              to={`/legal/${slug}`}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                slug === key
                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                  : 'bg-white text-[#475569] border-[#E2E6EE] hover:text-[#0F172A]'
              }`}
            >
              {item.title.replace(' (Demonstration Draft)', '')}
            </Link>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-10 space-y-6">
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-950 leading-relaxed">
              Demonstration draft requiring independent legal review prior to any commercial deployment.
            </p>
          </div>

          <div>
            <h1 className="font-display text-3xl font-bold text-[#0F172A]">{doc.title}</h1>
            <p className="text-xs text-[#64748B] mt-1">Last updated: {doc.updated}</p>
          </div>

          <div className="space-y-6 pt-2">
            {doc.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#0F172A]">
                  {sec.heading}
                </h2>
                <p className="text-sm text-[#475569] leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
