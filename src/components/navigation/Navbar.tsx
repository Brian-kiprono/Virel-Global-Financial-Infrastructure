import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Code2,
  CreditCard,
  Globe2,
  Layers,
  Menu,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

type MegaMenuKey = 'products' | 'solutions' | 'developers' | 'company' | null;

export const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const toggleMenu = (key: Exclude<MegaMenuKey, null>) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#FAF9F6]/92 backdrop-blur-md border-b border-[#E2E6EE]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link to="/" className="whitespace-nowrap shrink-0" aria-label="Virel Home">
          <Logo />
        </Link>

        {/* Zone 2: Concise Single-Line Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          <button
            type="button"
            onClick={() => toggleMenu('products')}
            aria-expanded={openMenu === 'products'}
            className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              openMenu === 'products' || location.pathname.startsWith('/products')
                ? 'text-[#4F46E5]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <span>Products</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                openMenu === 'products' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => toggleMenu('solutions')}
            aria-expanded={openMenu === 'solutions'}
            className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              openMenu === 'solutions' ||
              location.pathname === '/global-payments' ||
              location.pathname === '/payment-demo'
                ? 'text-[#4F46E5]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <span>Solutions</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                openMenu === 'solutions' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => toggleMenu('developers')}
            aria-expanded={openMenu === 'developers'}
            className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              openMenu === 'developers' ||
              location.pathname.startsWith('/developers') ||
              location.pathname === '/api-explorer'
                ? 'text-[#4F46E5]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <span>Developers</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                openMenu === 'developers' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                isActive ? 'text-[#4F46E5]' : 'text-[#334155] hover:text-[#0F172A]'
              }`
            }
          >
            Pricing
          </NavLink>

          <button
            type="button"
            onClick={() => toggleMenu('company')}
            aria-expanded={openMenu === 'company'}
            className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
              openMenu === 'company' ||
              location.pathname === '/about' ||
              location.pathname === '/support'
                ? 'text-[#4F46E5]'
                : 'text-[#334155] hover:text-[#0F172A]'
            }`}
          >
            <span>Company</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-150 ${
                openMenu === 'company' ? 'rotate-180' : ''
              }`}
            />
          </button>
        </nav>

        {/* Zone 3: Action Controls */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-[#334155] hover:text-[#0F172A] whitespace-nowrap shrink-0 transition-colors"
          >
            Sign in
          </Link>
          <Button size="sm" onClick={() => navigate('/payment-demo')}>
            <span>Get started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-lg text-[#0F172A] hover:bg-[#F3F5F8] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Mega Menu Panel */}
      {openMenu && (
        <div className="hidden lg:block absolute left-0 right-0 top-16 bg-white border-b border-[#E2E6EE] shadow-lg virel-animate-fade-up">
          <div className="max-w-7xl mx-auto px-8 py-7">
            {openMenu === 'products' && (
              <div className="grid grid-cols-12 gap-8">
                <div className="col-span-4 pr-4 border-r border-[#E2E6EE]">
                  <p className="text-xs font-medium text-[#4F46E5]">Core Infrastructure</p>
                  <h3 className="font-display text-lg font-semibold text-[#0F172A] mt-1">
                    Modular financial rails for global teams
                  </h3>
                  <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                    Adopt a single capability like Checkout Infrastructure or unify acceptance, treasury FX, and disbursements.
                  </p>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] mt-4 hover:underline"
                  >
                    <span>View all 10 platform products</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-3">
                  {[
                    { slug: 'online-payments', name: 'Virel Acquire', desc: 'Online Payments & intent orchestration', Icon: CreditCard },
                    { slug: 'global-collections', name: 'Virel Mesh Accounts', desc: 'Multi-currency virtual collection IBANs', Icon: Globe2 },
                    { slug: 'payouts', name: 'Virel Disburse', desc: 'Automated vendor & marketplace payouts', Icon: Layers },
                    { slug: 'recurring-billing', name: 'Virel Cadence', desc: 'Subscriptions, metering & smart invoicing', Icon: Code2 },
                    { slug: 'currency-conversion', name: 'Virel FX Desk', desc: 'Transparent multi-currency conversion', Icon: Globe2 },
                    { slug: 'fraud-prevention', name: 'Virel Sentinel', desc: 'Explainable risk scoring & dispute desk', Icon: ShieldCheck },
                  ].map((item) => {
                    const Icon = item.Icon;
                    return (
                      <Link
                        key={item.slug}
                        to={`/products/${item.slug}`}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#FAF9F6] border border-transparent hover:border-[#E2E6EE] transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[#0F172A]">{item.name}</p>
                          <p className="text-xs text-[#64748B] mt-0.5">{item.desc}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {openMenu === 'solutions' && (
              <div className="grid grid-cols-3 gap-6">
                <Link
                  to="/global-payments"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <Globe2 className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Global Payments Architecture</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Interactive payment journey, regional rail configurator, and sample currency corridors.
                  </p>
                </Link>
                <Link
                  to="/payment-demo"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <CreditCard className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Interactive Checkout Demo</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Test approvals, 3DS challenges, declines, and receipts with synthetic test presets.
                  </p>
                </Link>
                <Link
                  to="/dashboard"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <Layers className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Merchant Operations Dashboard</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Inspect analytics, transactions, refunds, simulated payouts, disputes, and CSV exports.
                  </p>
                </Link>
              </div>
            )}

            {openMenu === 'developers' && (
              <div className="grid grid-cols-3 gap-6">
                <Link
                  to="/developers"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <BookOpen className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Developer Portal & Docs</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    17 complete guides covering PaymentIntents, Webhooks, Idempotency, Security, and SDKs.
                  </p>
                </Link>
                <Link
                  to="/api-explorer"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <Terminal className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Interactive API Playground</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Edit parameters, execute local simulated requests, and inspect headers & JSON responses.
                  </p>
                </Link>
                <Link
                  to="/legal/security"
                  className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                >
                  <ShieldCheck className="w-5 h-5 text-[#4F46E5] mb-2.5" />
                  <p className="text-sm font-semibold text-[#0F172A]">Security & Architecture</p>
                  <p className="text-xs text-[#64748B] mt-1">
                    Review implemented frontend safety controls, HMAC signing, and demo boundary disclosures.
                  </p>
                </Link>
              </div>
            )}

            {openMenu === 'company' && (
              <div className="grid grid-cols-4 gap-4">
                {[
                  { to: '/about', title: 'About Virel', desc: 'Mission, design philosophy & architecture' },
                  { to: '/support', title: 'Support Center', desc: 'Contact engineering & knowledge base' },
                  { to: '/legal/privacy', title: 'Privacy & Legal', desc: 'Draft policies & risk disclosures' },
                  { to: '/pricing', title: 'Pricing Calculator', desc: 'Illustrative fee estimator & plan matrix' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="p-4 rounded-xl border border-[#E2E6EE] hover:border-[#4F46E5] bg-[#FAF9F6] transition-colors"
                  >
                    <p className="text-sm font-semibold text-[#0F172A]">{link.title}</p>
                    <p className="text-xs text-[#64748B] mt-1">{link.desc}</p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2E6EE] px-4 py-5 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 gap-1">
            {[
              { to: '/products', label: 'Products Overview' },
              { to: '/global-payments', label: 'Global Payments' },
              { to: '/payment-demo', label: 'Interactive Checkout Demo' },
              { to: '/developers', label: 'Developer Documentation' },
              { to: '/api-explorer', label: 'API Playground' },
              { to: '/pricing', label: 'Pricing & Calculator' },
              { to: '/about', label: 'About Virel' },
              { to: '/support', label: 'Support Center' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F3F5F8]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-3 border-t border-[#E2E6EE] flex flex-col sm:flex-row gap-2.5">
            <Button variant="outline" className="w-full" onClick={() => navigate('/dashboard')}>
              Sign in to Dashboard
            </Button>
            <Button className="w-full" onClick={() => navigate('/payment-demo')}>
              Start building
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
