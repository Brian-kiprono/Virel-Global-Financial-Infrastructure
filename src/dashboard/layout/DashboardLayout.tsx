import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  BarChart3,
  Bell,
  Building2,
  Check,
  CreditCard,
  FileSpreadsheet,
  LayoutDashboard,
  Menu,
  Repeat,
  Search,
  Settings,
  ShieldAlert,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { Logo } from '../../components/ui/Logo';
import { usePlatform } from '../../context/PlatformContext';
import { CurrencyCode, DateRangePreset } from '../../types';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/dashboard/transactions', label: 'Transactions', icon: ArrowLeftRight },
  { to: '/dashboard/customers', label: 'Customers', icon: Users },
  { to: '/dashboard/payments', label: 'Payments', icon: CreditCard },
  { to: '/dashboard/payouts', label: 'Payouts', icon: Wallet },
  { to: '/dashboard/billing', label: 'Billing & Subscriptions', icon: Repeat },
  { to: '/dashboard/disputes', label: 'Disputes', icon: ShieldAlert },
  { to: '/dashboard/reports', label: 'Reports', icon: FileSpreadsheet },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export const DashboardLayout: React.FC = () => {
  const navigate = useNavigate();
  const {
    merchantProfile,
    preferences,
    updatePreferences,
    notifications,
    markAllNotificationsRead,
  } = usePlatform();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState('');

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    navigate(`/dashboard/transactions?q=${encodeURIComponent(quickSearch.trim())}`);
    setQuickSearch('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#0F172A] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 bg-white text-[#334155] border-r border-[#E2E6EE] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
        aria-label="Dashboard navigation"
      >
        <div className="h-16 px-5 border-b border-[#E2E6EE] flex items-center justify-between">
          <Link to="/" aria-label="Return to Virel Marketing Site">
            <Logo />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-[#64748B] hover:text-[#0F172A] hover:bg-[#F3F5F8]"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-[#E2E6EE]">
          <div className="flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-[#FAF9F6] border border-[#E2E6EE]">
            <Building2 className="w-4 h-4 text-[#4F46E5] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#0F172A] truncate">
                {merchantProfile.businessName}
              </p>
              <p className="text-[11px] font-mono text-[#64748B]">Demo Sandbox Ledger</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto virel-scroll px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                      : 'text-[#475569] hover:bg-[#FAF9F6] hover:text-[#0F172A]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#E2E6EE] space-y-2 text-xs">
          <Link
            to="/payment-demo"
            className="block w-full text-center py-2 px-3 rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] text-[#4F46E5] hover:bg-[#E0E7FF] font-semibold transition-colors"
          >
            Simulate Checkout
          </Link>
          <Link
            to="/"
            className="block w-full text-center py-1.5 text-[#64748B] hover:text-[#0F172A] transition-colors"
          >
            Back to Public Website
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Dashboard Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-[#E2E6EE] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open dashboard menu"
              className="lg:hidden p-2 rounded-lg border border-[#E2E6EE] text-[#0F172A] hover:bg-[#F3F5F8] cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            <form onSubmit={handleQuickSearchSubmit} className="relative max-w-xs w-full hidden sm:block">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search transaction ref or customer..."
                aria-label="Search transactions"
                className="w-full h-9 pl-9 pr-3 rounded-lg border border-[#E2E6EE] bg-[#FAF9F6] text-xs focus:outline-none focus:border-[#4F46E5]"
              />
            </form>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Date Range Selector */}
            <select
              aria-label="Dashboard date range"
              value={preferences.dateRange}
              onChange={(e) => updatePreferences({ dateRange: e.target.value as DateRangePreset })}
              className="h-9 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium text-[#0F172A] cursor-pointer"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="custom">Custom range</option>
            </select>

            {preferences.dateRange === 'custom' && (
              <div className="hidden xl:flex items-center gap-1.5 text-xs">
                <input
                  type="date"
                  aria-label="Start date"
                  value={preferences.customStartDate}
                  onChange={(e) => updatePreferences({ customStartDate: e.target.value })}
                  className="h-9 px-2 rounded-lg border border-[#CBD5E1] text-xs font-mono"
                />
                <span className="text-[#64748B]">to</span>
                <input
                  type="date"
                  aria-label="End date"
                  value={preferences.customEndDate}
                  onChange={(e) => updatePreferences({ customEndDate: e.target.value })}
                  className="h-9 px-2 rounded-lg border border-[#CBD5E1] text-xs font-mono"
                />
              </div>
            )}

            {/* Display Currency Selector */}
            <select
              aria-label="Display currency"
              value={preferences.displayCurrency}
              onChange={(e) =>
                updatePreferences({ displayCurrency: e.target.value as CurrencyCode })
              }
              className="h-9 px-2.5 rounded-lg border border-[#CBD5E1] bg-white text-xs font-mono font-semibold text-[#0F172A] cursor-pointer"
            >
              {(['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES'] as CurrencyCode[]).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Notifications Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotifOpen((p) => !p);
                  setAccountOpen(false);
                }}
                aria-label="Notifications"
                className="relative h-9 w-9 rounded-lg border border-[#E2E6EE] bg-white hover:bg-[#F3F5F8] flex items-center justify-center text-[#334155] cursor-pointer"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#4F46E5] text-white text-[10px] font-mono flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[#E2E6EE] bg-white shadow-xl p-4 z-50">
                  <div className="flex items-center justify-between pb-3 border-b border-[#E2E6EE]">
                    <span className="text-xs font-semibold text-[#0F172A]">Notifications</span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#4F46E5] hover:underline cursor-pointer"
                    >
                      <Check className="w-3 h-3" />
                      <span>Mark all read</span>
                    </button>
                  </div>
                  <div className="divide-y divide-[#E2E6EE] max-h-64 overflow-y-auto virel-scroll">
                    {notifications.map((n) => (
                      <div key={n.id} className="py-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className={`text-xs font-semibold ${n.read ? 'text-[#475569]' : 'text-[#0F172A]'}`}>
                            {n.title}
                          </p>
                          <span className="text-[10px] text-[#64748B] shrink-0">{n.time}</span>
                        </div>
                        <p className="text-xs text-[#64748B] mt-0.5">{n.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Account Menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setAccountOpen((p) => !p);
                  setNotifOpen(false);
                }}
                className="h-9 px-3 rounded-lg border border-[#E2E6EE] bg-white hover:bg-[#F3F5F8] flex items-center gap-2 text-xs font-semibold text-[#0F172A] cursor-pointer whitespace-nowrap"
              >
                <span className="w-5 h-5 rounded-md bg-[#4F46E5] text-white flex items-center justify-center text-[11px] font-mono">
                  NA
                </span>
                <span className="hidden md:inline">Nadia Al-Mansoor</span>
              </button>

              {accountOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl border border-[#E2E6EE] bg-white shadow-xl p-2 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-[#E2E6EE]">
                    <p className="font-semibold text-[#0F172A]">Nadia Al-Mansoor</p>
                    <p className="text-[#64748B] truncate">nadia@acme-commerce.example</p>
                  </div>
                  <Link
                    to="/dashboard/settings"
                    onClick={() => setAccountOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-[#FAF9F6] text-[#334155] mt-1"
                  >
                    Account & API Settings
                  </Link>
                  <Link
                    to="/developers"
                    onClick={() => setAccountOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-[#FAF9F6] text-[#334155]"
                  >
                    Developer Documentation
                  </Link>
                  <Link
                    to="/"
                    onClick={() => setAccountOpen(false)}
                    className="block px-3 py-2 rounded-lg hover:bg-[#FAF9F6] text-[#334155]"
                  >
                    Exit to Public Website
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
