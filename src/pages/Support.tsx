import React, { useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Search } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../components/ui/Button';

const KB_ARTICLES = [
  {
    title: 'How the Checkout Demo syncs with the Merchant Dashboard',
    category: 'Demonstrations',
    answer:
      'Every payment simulated on /payment-demo creates a synthetic TransactionRecord in local state (persisted in localStorage) and immediately updates Overview KPIs, Analytics charts, and the Transactions table.',
  },
  {
    title: 'Are any real credit cards or bank accounts connected?',
    category: 'Security & Scope',
    answer:
      'No. Virel is a frontend demonstration platform. All checkout scenarios use predefined synthetic tokens, and payouts/refunds mutate local demonstration balances only.',
  },
  {
    title: 'How are exchange rates calculated in FX Desk & Checkout?',
    category: 'Currencies',
    answer:
      'Rates are derived from a static illustrative sample rate table relative to USD. They are explicitly labeled as sample demonstration rates and are not live market quotes.',
  },
  {
    title: 'How do I export CSV financial reports?',
    category: 'Reporting',
    answer:
      'Open the Merchant Dashboard, choose Reports in the sidebar, select Revenue, Transactions, Payouts, or Refunds, and click Export CSV to download a properly escaped spreadsheet.',
  },
];

const supportSchema = z.object({
  name: z.string().min(2, 'Please provide your name'),
  email: z.string().email('Please provide a valid email'),
  topic: z.string().min(2),
  message: z.string().min(10, 'Please describe your question (at least 10 characters)'),
});

export const Support: React.FC = () => {
  const [query, setQuery] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Technical Integration');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredKb = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KB_ARTICLES;
    return KB_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.answer.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q),
    );
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = supportSchema.safeParse({ name, email, topic, message });
    if (!res.success) {
      const nextErr: Record<string, string> = {};
      res.error.issues.forEach((iss) => {
        nextErr[String(iss.path[0] ?? 'form')] = iss.message;
      });
      setErrors(nextErr);
      return;
    }
    setErrors({});
    setSubmittedRef(`SUP-DEMO-${Math.floor(1000 + Math.random() * 8999)}`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="bg-[#FAF9F6] pb-20">
      <section className="bg-white border-b border-[#E2E6EE] py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-medium text-[#4F46E5]">Support Center</p>
          <h1 className="font-display text-4xl font-bold text-[#0F172A] mt-2">
            Documentation help & demonstration support
          </h1>
          <div className="relative max-w-xl mt-6">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search common platform questions..."
              aria-label="Search support articles"
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#CBD5E1] bg-[#FAF9F6] text-sm focus:outline-none focus:border-[#4F46E5]"
            />
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Knowledge Base</h2>
          {filteredKb.map((art) => (
            <div key={art.title} className="rounded-xl border border-[#E2E6EE] bg-white p-5">
              <div className="flex items-center gap-2 text-xs text-[#4F46E5] font-medium mb-1">
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{art.category}</span>
              </div>
              <h3 className="text-sm font-semibold text-[#0F172A]">{art.title}</h3>
              <p className="text-xs text-[#475569] mt-2 leading-relaxed">{art.answer}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-6 rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#0F172A]">Submit a Support Inquiry</h2>
          <p className="text-xs text-[#64748B] mt-1">
            Local form validation demonstration — creates a simulated ticket reference.
          </p>

          {submittedRef ? (
            <div className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                <span>Inquiry Logged ({submittedRef})</span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                Your simulated support request has been validated and recorded locally.
              </p>
              <Button variant="outline" size="sm" onClick={() => setSubmittedRef(null)}>
                Send Another Inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label htmlFor="sup-name" className="block text-xs font-medium text-[#334155] mb-1">
                  Your Name
                </label>
                <input
                  id="sup-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                />
                {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="sup-email" className="block text-xs font-medium text-[#334155] mb-1">
                  Work Email
                </label>
                <input
                  id="sup-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
                />
                {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="sup-topic" className="block text-xs font-medium text-[#334155] mb-1">
                  Topic
                </label>
                <select
                  id="sup-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm bg-white"
                >
                  <option value="Technical Integration">Technical Integration</option>
                  <option value="Enterprise Pricing Inquiry">Enterprise Pricing Inquiry</option>
                  <option value="Security & Compliance">Security & Compliance</option>
                  <option value="Dashboard Feedback">Dashboard Feedback</option>
                </select>
              </div>

              <div>
                <label htmlFor="sup-msg" className="block text-xs font-medium text-[#334155] mb-1">
                  Message
                </label>
                <textarea
                  id="sup-msg"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3 rounded-lg border border-[#CBD5E1] text-sm"
                />
                {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
              </div>

              <Button type="submit" className="w-full">
                Submit Support Request
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
