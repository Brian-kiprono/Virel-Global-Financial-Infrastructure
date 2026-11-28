import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, ChevronLeft, ChevronRight, RotateCcw, Search } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { PaymentMethodType, TransactionRecord, TransactionStatus } from '../../types';
import { formatDateShort, formatDateTime, formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Drawer } from '../../components/ui/Overlay';
import { Button } from '../../components/ui/Button';
import { EmptyState } from '../../components/ui/EmptyState';

type SortField = 'createdAt' | 'usdEquivalent' | 'customerName';

export const Transactions: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { transactions, issueSimulatedRefund } = usePlatform();

  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
  const [methodFilter, setMethodFilter] = useState<PaymentMethodType | 'all'>('all');
  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortAsc, setSortAsc] = useState(false);
  const [page, setPage] = useState(1);
  const [selectedTxnId, setSelectedTxnId] = useState<string | null>(null);

  useEffect(() => {
    const qParam = searchParams.get('q');
    if (qParam !== null) setQuery(qParam);
  }, [searchParams]);

  const pageSize = 7;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return transactions
      .filter((t) => (statusFilter === 'all' ? true : t.status === statusFilter))
      .filter((t) => (methodFilter === 'all' ? true : t.paymentMethod === methodFilter))
      .filter((t) =>
        !q
          ? true
          : t.reference.toLowerCase().includes(q) ||
            t.customerName.toLowerCase().includes(q) ||
            t.customerEmail.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === 'createdAt') {
          cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        } else if (sortField === 'usdEquivalent') {
          cmp = a.usdEquivalent - b.usdEquivalent;
        } else {
          cmp = a.customerName.localeCompare(b.customerName);
        }
        return sortAsc ? cmp : -cmp;
      });
  }, [transactions, query, statusFilter, methodFilter, sortField, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const selectedTxn: TransactionRecord | null =
    transactions.find((t) => t.id === selectedTxnId) ?? null;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortAsc((p) => !p);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4F46E5]">Synthetic Ledger</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
          Transactions
        </h1>
      </div>

      {/* Filters & Search */}
      <div className="rounded-xl border border-[#E2E6EE] bg-white p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Filter by reference, customer, email..."
            aria-label="Filter transactions"
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-[#CBD5E1] text-xs focus:outline-none focus:border-[#4F46E5]"
          />
        </div>

        <div className="flex flex-wrap gap-2.5">
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as TransactionStatus | 'all');
              setPage(1);
            }}
            className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="succeeded">Succeeded</option>
            <option value="pending">Pending</option>
            <option value="requires_action">Action Required</option>
            <option value="failed">Failed</option>
            <option value="refunded">Refunded</option>
          </select>

          <select
            aria-label="Filter by payment method"
            value={methodFilter}
            onChange={(e) => {
              setMethodFilter(e.target.value as PaymentMethodType | 'all');
              setPage(1);
            }}
            className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-white text-xs font-medium cursor-pointer"
          >
            <option value="all">All Methods</option>
            <option value="card">Cards</option>
            <option value="bank_transfer">Bank Transfers</option>
            <option value="digital_wallet">Digital Wallets</option>
            <option value="mobile_money">Mobile Money</option>
            <option value="local_rail">Regional Instant</option>
          </select>
        </div>
      </div>

      {/* Table */}
      {paged.length === 0 ? (
        <EmptyState
          title="No matching transactions"
          description="Adjust your search query or clear filters to inspect all demonstration ledger entries."
          actionLabel="Reset Filters"
          onAction={() => {
            setQuery('');
            setStatusFilter('all');
            setMethodFilter('all');
          }}
        />
      ) : (
        <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
          <div className="overflow-x-auto virel-scroll">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs text-[#64748B]">
                  <th className="py-3.5 px-5 font-medium">Reference</th>
                  <th className="py-3.5 px-4 font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('customerName')}
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                    >
                      <span>Customer</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 font-medium">Method</th>
                  <th className="py-3.5 px-4 font-medium">Status</th>
                  <th className="py-3.5 px-4 font-medium">
                    <button
                      type="button"
                      onClick={() => handleSort('createdAt')}
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer"
                    >
                      <span>Date</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                  <th className="py-3.5 px-5 font-medium text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('usdEquivalent')}
                      className="inline-flex items-center gap-1 hover:text-[#0F172A] cursor-pointer ml-auto"
                    >
                      <span>Amount</span>
                      <ArrowUpDown className="w-3 h-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E6EE] text-xs">
                {paged.map((t) => (
                  <tr
                    key={t.id}
                    onClick={() => setSelectedTxnId(t.id)}
                    className="hover:bg-[#FAF9F6] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#4F46E5]">
                      {t.reference}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#0F172A]">{t.customerName}</p>
                      <p className="text-[11px] text-[#64748B]">{t.customerEmail}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#334155]">{t.methodLabel}</td>
                    <td className="py-3.5 px-4">
                      <StatusBadge status={t.status} />
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[#64748B] tabular-nums">
                      {formatDateShort(t.createdAt)}
                    </td>
                    <td className="py-3.5 px-5 font-mono font-semibold text-[#0F172A] text-right tabular-nums">
                      {formatMoney(t.amount, t.currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-5 py-3.5 border-t border-[#E2E6EE] bg-[#FAF9F6] flex items-center justify-between text-xs text-[#475569]">
            <span className="tabular-nums">
              Showing {(currentPage - 1) * pageSize + 1}–
              {Math.min(currentPage * pageSize, filtered.length)} of {filtered.length} entries
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg border border-[#CBD5E1] bg-white disabled:opacity-40 cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono tabular-nums">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg border border-[#CBD5E1] bg-white disabled:opacity-40 cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Detail Drawer */}
      <Drawer
        open={Boolean(selectedTxn)}
        onClose={() => setSelectedTxnId(null)}
        title={selectedTxn ? `Transaction ${selectedTxn.reference}` : ''}
        subtitle={selectedTxn ? `${selectedTxn.id} · Synthetic Ledger Entry` : ''}
      >
        {selectedTxn && (
          <div className="space-y-6 text-xs">
            <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E6EE] p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[#64748B]">Gross Amount</p>
                <p className="font-mono text-2xl font-bold text-[#0F172A] tabular-nums mt-0.5">
                  {formatMoney(selectedTxn.amount, selectedTxn.currency)}
                </p>
              </div>
              <StatusBadge status={selectedTxn.status} />
            </div>

            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E2E6EE]">
              <div>
                <span className="text-[#64748B]">Processing Fee (Demo)</span>
                <p className="font-mono font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                  {formatMoney(selectedTxn.feeAmount, selectedTxn.currency)}
                </p>
              </div>
              <div>
                <span className="text-[#64748B]">Net Settlement</span>
                <p className="font-mono font-semibold text-emerald-700 mt-0.5 tabular-nums">
                  {formatMoney(selectedTxn.netAmount, selectedTxn.currency)}
                </p>
              </div>
              <div>
                <span className="text-[#64748B]">Customer</span>
                <p className="font-semibold text-[#0F172A] mt-0.5">{selectedTxn.customerName}</p>
                <p className="text-[#64748B]">{selectedTxn.customerEmail}</p>
              </div>
              <div>
                <span className="text-[#64748B]">Payment Method</span>
                <p className="font-semibold text-[#0F172A] mt-0.5">{selectedTxn.methodLabel}</p>
                <p className="text-[#64748B]">{selectedTxn.region}</p>
              </div>
              <div>
                <span className="text-[#64748B]">Sentinel Risk Score (Demo)</span>
                <p className="font-mono font-semibold text-[#0F172A] mt-0.5 tabular-nums">
                  {selectedTxn.riskScore} / 100
                </p>
              </div>
              <div>
                <span className="text-[#64748B]">Refund Status</span>
                <p className="font-semibold text-[#0F172A] mt-0.5">
                  {selectedTxn.refundedAmount > 0
                    ? `Refunded ${formatMoney(selectedTxn.refundedAmount, selectedTxn.currency)}`
                    : 'Not refunded'}
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-3">
                Event Timeline
              </h3>
              <ol className="space-y-3">
                {selectedTxn.timeline.map((ev, i) => (
                  <li key={i} className="p-3 rounded-lg bg-[#FAF9F6] border border-[#E2E6EE]">
                    <div className="flex justify-between gap-2">
                      <span className="font-semibold text-[#0F172A]">{ev.label}</span>
                      <span className="font-mono text-[11px] text-[#64748B] tabular-nums">
                        {formatDateTime(ev.timestamp)}
                      </span>
                    </div>
                    <p className="text-[#475569] mt-1">{ev.detail}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Metadata */}
            <div>
              <h3 className="font-display text-sm font-semibold text-[#0F172A] mb-2">Metadata</h3>
              <div className="rounded-lg bg-[#FAF9F6] border border-[#E2E6EE] text-[#0F172A] p-3 font-mono text-[11px] space-y-1.5">
                {Object.entries(selectedTxn.metadata).map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <span className="text-[#64748B]">{k}</span>
                    <span className="font-medium text-[#0F172A]">{v}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedTxn.status === 'succeeded' && (
              <div className="pt-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() => issueSimulatedRefund(selectedTxn.id)}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Issue Simulated Full Refund</span>
                </Button>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};
