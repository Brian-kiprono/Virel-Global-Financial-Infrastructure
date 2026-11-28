import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="bg-white text-[#475569] border-t border-[#E2E6EE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E2E6EE]">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Logo />
            <p className="text-sm text-[#475569] leading-relaxed max-w-sm">
              Programmable global financial infrastructure for collecting, converting, and disbursing capital cleanly.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 max-w-sm" noValidate>
              <label htmlFor="footer-newsletter" className="block text-xs font-semibold text-[#0F172A]">
                Engineering & product release notes
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="you@company.example"
                  className="flex-1 min-w-0 h-10 px-3 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#4F46E5]"
                />
                <Button type="submit" size="md">
                  Subscribe
                </Button>
              </div>
              {status === 'error' && (
                <p className="text-xs text-rose-600">Please enter a valid email address.</p>
              )}
              {status === 'subscribed' && (
                <p className="inline-flex items-center gap-1.5 text-xs text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Subscribed to demonstration updates.</span>
                </p>
              )}
            </form>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-display font-semibold text-[#0F172A] text-sm mb-3">Products</h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li><Link to="/products" className="hover:text-[#0F172A] transition-colors">All Products</Link></li>
                <li><Link to="/products/online-payments" className="hover:text-[#0F172A] transition-colors">Virel Acquire</Link></li>
                <li><Link to="/products/global-collections" className="hover:text-[#0F172A] transition-colors">Mesh Accounts</Link></li>
                <li><Link to="/products/payouts" className="hover:text-[#0F172A] transition-colors">Virel Disburse</Link></li>
                <li><Link to="/products/recurring-billing" className="hover:text-[#0F172A] transition-colors">Virel Cadence</Link></li>
                <li><Link to="/products/currency-conversion" className="hover:text-[#0F172A] transition-colors">Virel FX Desk</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-[#0F172A] text-sm mb-3">Solutions & Demo</h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li><Link to="/global-payments" className="hover:text-[#0F172A] transition-colors">Global Payments</Link></li>
                <li><Link to="/payment-demo" className="hover:text-[#0F172A] transition-colors">Checkout Demo</Link></li>
                <li><Link to="/dashboard" className="hover:text-[#0F172A] transition-colors">Merchant Dashboard</Link></li>
                <li><Link to="/pricing" className="hover:text-[#0F172A] transition-colors">Pricing Calculator</Link></li>
                <li><Link to="/products/fraud-prevention" className="hover:text-[#0F172A] transition-colors">Risk & Disputes</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-[#0F172A] text-sm mb-3">Developers</h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li><Link to="/developers" className="hover:text-[#0F172A] transition-colors">Documentation</Link></li>
                <li><Link to="/developers/getting-started" className="hover:text-[#0F172A] transition-colors">Quick-Start Guide</Link></li>
                <li><Link to="/api-explorer" className="hover:text-[#0F172A] transition-colors">API Playground</Link></li>
                <li><Link to="/developers/webhooks" className="hover:text-[#0F172A] transition-colors">Webhooks</Link></li>
                <li><Link to="/developers/api-reference" className="hover:text-[#0F172A] transition-colors">API Reference</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-semibold text-[#0F172A] text-sm mb-3">Company & Legal</h3>
              <ul className="space-y-2.5 text-xs text-[#475569]">
                <li><Link to="/about" className="hover:text-[#0F172A] transition-colors">About Virel</Link></li>
                <li><Link to="/support" className="hover:text-[#0F172A] transition-colors">Support</Link></li>
                <li><Link to="/legal/security" className="hover:text-[#0F172A] transition-colors">Security</Link></li>
                <li><Link to="/legal/privacy" className="hover:text-[#0F172A] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/legal/terms" className="hover:text-[#0F172A] transition-colors">Terms of Service</Link></li>
                <li><Link to="/legal/risk-disclosure" className="hover:text-[#0F172A] transition-colors">Risk Disclosure</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © 2026 Virel Financial Infrastructure (Demonstration Environment). Synthetic data and simulated flows only — no live payment processing.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/legal/cookies" className="hover:text-[#0F172A] transition-colors">Cookie Policy</Link>
            <Link to="/legal/acceptable-use" className="hover:text-[#0F172A] transition-colors">Acceptable Use</Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
