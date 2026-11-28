import React from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { formatDateShort, formatMoney } from '../../utils/format';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Button } from '../../components/ui/Button';

export const Disputes: React.FC = () => {
  const { disputes, toggleDisputeEvidence, submitDisputeDemo } = usePlatform();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-medium text-[#4F46E5]">Virel Sentinel · Synthetic Cases</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
          Disputes & Evidence Desk
        </h1>
        <p className="text-xs text-[#64748B] mt-1">
          All dispute records and deadlines below are synthetic demonstrations.
        </p>
      </div>

      <div className="space-y-4">
        {disputes.map((d) => {
          const allChecked = d.evidenceChecklist.every((ev) => ev.completed);
          return (
            <div
              key={d.id}
              className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E6EE]">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-sm font-bold text-[#0F172A]">{d.id}</span>
                    <StatusBadge status={d.status} />
                    <span className="text-xs font-mono text-[#64748B]">
                      Txn: {d.transactionRef}
                    </span>
                  </div>
                  <p className="text-xs text-[#334155] mt-1">
                    <strong>{d.customerName}</strong> · {d.reason}
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <p className="font-mono text-xl font-bold text-[#0F172A] tabular-nums">
                    {formatMoney(d.amount, d.currency)}
                  </p>
                  <p className="text-[11px] font-mono text-[#64748B] mt-0.5">
                    Response due: {formatDateShort(d.dueDate)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0F172A] mb-2.5">
                  Evidence Checklist (Interactive Demo)
                </p>
                <div className="space-y-2">
                  {d.evidenceChecklist.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={d.status !== 'needs_response'}
                      onClick={() => toggleDisputeEvidence(d.id, item.id)}
                      className="w-full text-left flex items-center gap-2.5 p-2.5 rounded-lg bg-[#FAF9F6] border border-[#E2E6EE] hover:border-[#CBD5E1] disabled:opacity-75 cursor-pointer"
                    >
                      {item.completed ? (
                        <CheckSquare className="w-4 h-4 text-[#4F46E5] shrink-0" />
                      ) : (
                        <Square className="w-4 h-4 text-[#64748B] shrink-0" />
                      )}
                      <span
                        className={`text-xs ${
                          item.completed ? 'text-[#0F172A] font-medium' : 'text-[#475569]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {d.status === 'needs_response' && (
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <p className="text-xs text-[#64748B]">
                    {allChecked
                      ? 'All checklist items ready for simulated submission.'
                      : 'Check remaining evidence items before submitting demo response.'}
                  </p>
                  <Button
                    size="sm"
                    disabled={!allChecked}
                    onClick={() => submitDisputeDemo(d.id)}
                  >
                    Submit Evidence (Demo)
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
