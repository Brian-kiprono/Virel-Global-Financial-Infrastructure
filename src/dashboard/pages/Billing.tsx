import React, { useState } from 'react';
import { FileText, XCircle } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { SubscriptionRecord } from '../../types';
import { formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';
import { Modal } from '../../components/ui/Overlay';

export const Billing: React.FC = () => {
  const { subscriptions, cancelDemoSubscription } = usePlatform();
  const [invoiceSub, setInvoiceSub] = useState<SubscriptionRecord | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4F46E5]">Virel Cadence · Synthetic Subscriptions</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
          Billing & Subscriptions
        </h1>
      </div>

      <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
        <div className="overflow-x-auto virel-scroll">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead>
              <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-xs text-[#64748B]">
                <th className="py-3.5 px-6 font-medium">Customer</th>
                <th className="py-3.5 px-4 font-medium">Plan</th>
                <th className="py-3.5 px-4 font-medium">Status</th>
                <th className="py-3.5 px-4 font-medium">Next Invoice</th>
                <th className="py-3.5 px-4 font-medium text-right">Recurring Amount</th>
                <th className="py-3.5 px-6 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E6EE] text-xs">
              {subscriptions.map((sub) => (
                <tr key={sub.id} className="hover:bg-[#FAF9F6]">
                  <td className="py-3.5 px-6 font-semibold text-[#0F172A]">{sub.customerName}</td>
                  <td className="py-3.5 px-4 text-[#334155]">{sub.planName}</td>
                  <td className="py-3.5 px-4">
                    <StatusBadge status={sub.status} />
                  </td>
                  <td className="py-3.5 px-4 font-mono text-[#64748B] tabular-nums">
                    {sub.status === 'canceled' ? '—' : sub.nextBillingDate}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#0F172A] text-right tabular-nums">
                    {formatMoney(sub.amount, sub.currency)} / {sub.interval}
                  </td>
                  <td className="py-3.5 px-6 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setInvoiceSub(sub)}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Invoice</span>
                      </Button>
                      {sub.status !== 'canceled' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => cancelDemoSubscription(sub.id)}
                        >
                          <XCircle className="w-3.5 h-3.5 text-rose-600" />
                          <span>Cancel</span>
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Invoice Preview Modal */}
      <Modal
        open={Boolean(invoiceSub)}
        onClose={() => setInvoiceSub(null)}
        title="Upcoming Invoice Preview (Demo)"
        subtitle={invoiceSub ? `${invoiceSub.customerName} · ${invoiceSub.id}` : ''}
      >
        {invoiceSub && (
          <div className="space-y-4 text-xs">
            <div className="rounded-xl bg-[#FAF9F6] border border-[#E2E6EE] p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Billing Cycle</span>
                <span className="font-mono font-semibold text-[#0F172A]">
                  {invoiceSub.nextBillingDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Line Item</span>
                <span className="font-medium text-[#0F172A]">{invoiceSub.planName}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E2E6EE] text-sm font-semibold">
                <span>Scheduled Total</span>
                <span className="font-mono tabular-nums">
                  {formatMoney(invoiceSub.amount, invoiceSub.currency)}
                </span>
              </div>
            </div>
            <p className="text-[#64748B]">
              This is a synthetic recurring billing preview. No real invoice will be charged.
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
};
