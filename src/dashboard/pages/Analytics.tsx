import React, { useMemo } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { usePlatform } from '../../context/PlatformContext';
import {
  buildAnalyticsSeries,
  buildMethodDistribution,
  buildRegionalDistribution,
} from '../../data/analytics';
import { formatMoney } from '../../utils/format';

const PIE_COLORS = ['#4F46E5', '#0F172A', '#059669', '#0891B2', '#D97706'];

export const Analytics: React.FC = () => {
  const { transactions, preferences } = usePlatform();
  const cur = preferences.displayCurrency;

  const series = useMemo(
    () => buildAnalyticsSeries(preferences.dateRange, cur, transactions),
    [preferences.dateRange, cur, transactions],
  );
  const methodMix = useMemo(() => buildMethodDistribution(transactions), [transactions]);
  const regionalMix = useMemo(() => buildRegionalDistribution(transactions), [transactions]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4F46E5]">
          Financial Intelligence · Period: {preferences.dateRange} · Currency: {cur}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
          Analytics & Performance Telemetry
        </h1>
        <p className="text-xs text-[#64748B] mt-1">
          All 7 visualizations update dynamically when you switch date range or display currency in the top bar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 1. Payment Volume Over Time */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            1. Payment Volume Over Time
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Gross processed volume in {cur}</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, cur, true)} />
                <Tooltip formatter={(v) => [formatMoney(Number(v ?? 0), cur), 'Volume']} />
                <Area type="monotone" dataKey="volume" stroke="#4F46E5" fill="#EEF2FF" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Revenue Over Time */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            2. Net Revenue Over Time
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Settled net revenue after simulated fees ({cur})</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, cur, true)} />
                <Tooltip formatter={(v) => [formatMoney(Number(v ?? 0), cur), 'Net Revenue']} />
                <Bar dataKey="revenue" fill="#059669" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 3. Transaction Success Rate */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            3. Transaction Success Rate
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Authorization approval percentage (demo)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis domain={[94, 100]} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v) => [`${Number(v ?? 0)}%`, 'Success Rate']} />
                <Line type="monotone" dataKey="successRate" stroke="#0F172A" strokeWidth={2.2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 4. Payment Method Distribution */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            4. Payment Method Distribution
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Share by USD equivalent across synthetic ledger</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={methodMix}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={84}
                  paddingAngle={2}
                >
                  {methodMix.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [formatMoney(Number(v ?? 0), 'USD'), 'Volume']} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 5. Regional Payment Distribution */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            5. Regional Payment Distribution
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Cumulative synthetic volume by corridor (USD)</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionalMix} layout="vertical" margin={{ left: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
                <YAxis type="category" dataKey="region" width={105} tick={{ fontSize: 11, fill: '#334155' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(v) => [formatMoney(Number(v ?? 0), 'USD'), 'Volume']} />
                <Bar dataKey="volumeUsd" fill="#4F46E5" radius={[0, 6, 6, 0]} barSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 6 & 7. Payout Activity & Refund Trends */}
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6">
          <h2 className="font-display text-base font-semibold text-[#0F172A] mb-1">
            6 & 7. Payout Activity vs Refund Trends ({cur})
          </h2>
          <p className="text-xs text-[#64748B] mb-4">Disbursement velocity alongside refund outflows</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={series}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EE" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatMoney(v, cur, true)} />
                <Tooltip formatter={(v) => formatMoney(Number(v ?? 0), cur)} />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="payouts" name="Payouts" fill="#0891B2" radius={[4, 4, 0, 0]} />
                <Bar dataKey="refunds" name="Refunds" fill="#DC2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
