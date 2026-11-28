import React, { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { z } from 'zod';
import { usePlatform } from '../../context/PlatformContext';
import { CurrencyCode, CustomerRecord } from '../../types';
import { formatDateShort, formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';
import { Drawer, Modal } from '../../components/ui/Overlay';
import { EmptyState } from '../../components/ui/EmptyState';

const newCustomerSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  company: z.string().min(2, 'Company name is required'),
  region: z.string().min(2),
  currency: z.enum(['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES']),
});

export const Customers: React.FC = () => {
  const { customers, transactions, createSyntheticCustomer } = usePlatform();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'review'>('all');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerRecord | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Form state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [region, setRegion] = useState('North America');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [formError, setFormError] = useState<string>('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return customers
      .filter((c) => (statusFilter === 'all' ? true : c.status === statusFilter))
      .filter((c) =>
        !q
          ? true
          : c.name.toLowerCase().includes(q) ||
            c.email.toLowerCase().includes(q) ||
            c.company.toLowerCase().includes(q),
      );
  }, [customers, query, statusFilter]);

  const customerTxns = useMemo(() => {
    if (!selectedCustomer) return [];
    return transactions.filter(
      (t) =>
        t.customerId === selectedCustomer.id ||
        t.customerEmail.toLowerCase() === selectedCustomer.email.toLowerCase(),
    );
  }, [selectedCustomer, transactions]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const res = newCustomerSchema.safeParse({ name, email, company, region, currency });
    if (!res.success) {
      setFormError(res.error.issues[0]?.message ?? 'Invalid input');
      return;
    }
    createSyntheticCustomer(res.data);
    setModalOpen(false);
    setName('');
    setEmail('');
    setCompany('');
    setFormError('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">Directory · Synthetic Records</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
            Customers
          </h1>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>Create Synthetic Customer</span>
        </Button>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-[#E2E6EE] bg-white p-4 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search customers by name, company, or email..."
            aria-label="Search customers"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#CBD5E1] text-xs"
          />
        </div>
        <select
          aria-label="Filter customer status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'review')}
          className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium cursor-pointer"
        >
          <option value="all">All Customers</option>
          <option value="active">Active</option>
          <option value="review">In Review</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No customers found"
          description="Try clearing your filter or create a new synthetic customer record."
          actionLabel="Create Synthetic Customer"
          onAction={() => setModalOpen(true)}
        />
      ) : (
        <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
          <div className="overflow-x-auto virel-scroll">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs text-[#64748B]">
                  <th className="py-3.5 px-5 font-medium">Customer</th>
                  <th className="py-3.5 px-4 font-medium">Company & Region</th>
                  <th className="py-3.5 px-4 font-medium">Default Method</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-5 font-medium text-right">Total Spent (USD eq.)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EE] text-xs">
                {filtered.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelectedCustomer(c)}
                    className="hover:bg-[#FAF9F6] cursor-pointer"
                  >
                    <td className="py-3.5 px-5">
                      <p className="font-semibold text-[#0F172A]">{c.name}</p>
                      <p className="text-[11px] text-[#64748B]">{c.email}</p>
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="text-[#0F172A] font-medium">{c.company}</p>
                      <p className="text-[11px] text-[#64748B]">
                        {c.region} · {c.currency}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-[#475569]">{c.defaultMethod}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#0F172A] text-right tabular-nums">
                      {formatMoney(c.totalSpentUsd, 'USD')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Customer Profile Drawer */}
      <Drawer
        open={Boolean(selectedCustomer)}
        onClose={() => setSelectedCustomer(null)}
        title={selectedCustomer?.name ?? ''}
        subtitle={selectedCustomer ? `${selectedCustomer.company} · ${selectedCustomer.id}` : ''}
      >
        {selectedCustomer && (
          <div className="space-y-6 text-xs">
            <div className="grid grid-cols-2 gap-4 rounded-xl bg-[#FAF9F6] border border-[#E2E6EE] p-4">
              <div>
                <span className="text-[#64748B]">Lifetime Spend (USD eq.)</span>
                <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums mt-0.5">
                  {formatMoney(selectedCustomer.totalSpentUsd, 'USD')}
                </p>
              </div>
              <div>
                <span className="text-[#64748B]">Created</span>
                <p className="font-mono font-semibold text-[#0F172A] mt-1">
                  {formatDateShort(selectedCustomer.createdAt)}
                </p>
              </div>
              <div>
                <span className="text-[#64748B]">Region</span>
                <p className="font-medium text-[#0F172A] mt-0.5">{selectedCustomer.region}</p>
              </div>
              <div>
                <span className="text-[#64748B]">Preferred Currency</span>
                <p className="font-mono font-semibold text-[#0F172A] mt-0.5">
                  {selectedCustomer.currency}
                </p>
              </div>
            </div>

            <div>
              <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
                Linked Transactions ({customerTxns.length})
              </h3>
              {customerTxns.length === 0 ? (
                <p className="text-[#64748B] py-4">No transactions recorded for this customer yet.</p>
              ) : (
                <div className="space-y-2">
                  {customerTxns.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl border border-[#E2E6EE] flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="font-mono font-semibold text-[#0F172A]">{t.reference}</p>
                        <p className="text-[#64748B] mt-0.5">{t.description}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-mono font-semibold text-[#0F172A] tabular-nums">
                          {formatMoney(t.amount, t.currency)}
                        </p>
                        <div className="mt-1">
                          <StatusBadge status={t.status} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </Drawer>

      {/* Create Synthetic Customer Modal */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Create Synthetic Customer"
        subtitle="Adds a local demonstration customer record."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          {formError && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-2 rounded-lg">
              {formError}
            </p>
          )}
          <div>
            <label htmlFor="nc-name" className="block text-xs font-medium text-[#334155] mb-1">
              Full Name
            </label>
            <input
              id="nc-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Elena Rostova"
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label htmlFor="nc-email" className="block text-xs font-medium text-[#334155] mb-1">
              Billing Email
            </label>
            <input
              id="nc-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="elena@example-corp.invalid"
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label htmlFor="nc-company" className="block text-xs font-medium text-[#334155] mb-1">
              Company
            </label>
            <input
              id="nc-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Example Corp Ltd"
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="nc-region" className="block text-xs font-medium text-[#334155] mb-1">
                Region
              </label>
              <select
                id="nc-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm bg-white"
              >
                <option value="North America">North America</option>
                <option value="Western Europe">Western Europe</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="East Africa">East Africa</option>
                <option value="Southeast Asia">Southeast Asia</option>
                <option value="East Asia">East Asia</option>
              </select>
            </div>
            <div>
              <label htmlFor="nc-currency" className="block text-xs font-medium text-[#334155] mb-1">
                Currency
              </label>
              <select
                id="nc-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm bg-white font-mono"
              >
                {(['USD', 'EUR', 'GBP', 'SGD', 'JPY', 'KES'] as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Save Customer</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
