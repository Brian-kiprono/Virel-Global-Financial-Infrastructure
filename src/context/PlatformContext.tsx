import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CurrencyCode,
  CustomerRecord,
  DateRangePreset,
  DisputeRecord,
  NotificationItem,
  PayoutRecord,
  SubscriptionRecord,
  TeamMember,
  TransactionRecord,
  WebhookEndpoint,
} from '../types';
import {
  INITIAL_CUSTOMERS,
  INITIAL_DISPUTES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYOUTS,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_TEAM,
  INITIAL_TRANSACTIONS,
  INITIAL_WEBHOOKS,
} from '../data/transactions';
import { convertUsdToDisplay } from '../utils/format';

interface MerchantProfile {
  businessName: string;
  supportEmail: string;
  statementDescriptor: string;
  country: string;
}

interface PlatformPreferences {
  displayCurrency: CurrencyCode;
  dateRange: DateRangePreset;
  customStartDate: string;
  customEndDate: string;
  compactTables: boolean;
  notifyOnPayment: boolean;
  notifyOnDispute: boolean;
  notifyOnPayout: boolean;
  twoFactorDemoEnabled: boolean;
}

interface PlatformContextValue {
  transactions: TransactionRecord[];
  customers: CustomerRecord[];
  payouts: PayoutRecord[];
  subscriptions: SubscriptionRecord[];
  disputes: DisputeRecord[];
  webhooks: WebhookEndpoint[];
  team: TeamMember[];
  notifications: NotificationItem[];
  merchantProfile: MerchantProfile;
  preferences: PlatformPreferences;
  availableBalanceUsd: number;
  pendingBalanceUsd: number;
  addSimulatedTransaction: (txn: TransactionRecord) => void;
  issueSimulatedRefund: (transactionId: string) => void;
  createSyntheticCustomer: (input: {
    name: string;
    email: string;
    company: string;
    region: string;
    currency: CurrencyCode;
  }) => CustomerRecord;
  requestSimulatedPayout: (amountUsd: number, destinationLabel: string) => PayoutRecord;
  cancelDemoSubscription: (subscriptionId: string) => void;
  toggleDisputeEvidence: (disputeId: string, evidenceId: string) => void;
  submitDisputeDemo: (disputeId: string) => void;
  addWebhookEndpoint: (url: string, events: string[]) => void;
  toggleWebhookEndpoint: (id: string) => void;
  markAllNotificationsRead: () => void;
  updateMerchantProfile: (profile: Partial<MerchantProfile>) => void;
  updatePreferences: (prefs: Partial<PlatformPreferences>) => void;
  resetDemoState: () => void;
}

const STORAGE_KEY = 'virel_demo_platform_state_v1';

const DEFAULT_PROFILE: MerchantProfile = {
  businessName: 'Acme Cloud Commerce (Demo)',
  supportEmail: 'finance-ops@acme-commerce.example',
  statementDescriptor: 'VIREL*ACME DEMO',
  country: 'United States',
};

const DEFAULT_PREFERENCES: PlatformPreferences = {
  displayCurrency: 'USD',
  dateRange: '30d',
  customStartDate: '2026-11-01',
  customEndDate: '2026-11-28',
  compactTables: false,
  notifyOnPayment: true,
  notifyOnDispute: true,
  notifyOnPayout: true,
  twoFactorDemoEnabled: true,
};

interface PersistedState {
  transactions: TransactionRecord[];
  customers: CustomerRecord[];
  payouts: PayoutRecord[];
  subscriptions: SubscriptionRecord[];
  disputes: DisputeRecord[];
  webhooks: WebhookEndpoint[];
  notifications: NotificationItem[];
  merchantProfile: MerchantProfile;
  preferences: PlatformPreferences;
}

function loadPersistedState(): PersistedState | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedState;
  } catch {
    return null;
  }
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadPersistedState(), []);

  const [transactions, setTransactions] = useState<TransactionRecord[]>(
    initial?.transactions ?? INITIAL_TRANSACTIONS,
  );
  const [customers, setCustomers] = useState<CustomerRecord[]>(
    initial?.customers ?? INITIAL_CUSTOMERS,
  );
  const [payouts, setPayouts] = useState<PayoutRecord[]>(initial?.payouts ?? INITIAL_PAYOUTS);
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>(
    initial?.subscriptions ?? INITIAL_SUBSCRIPTIONS,
  );
  const [disputes, setDisputes] = useState<DisputeRecord[]>(initial?.disputes ?? INITIAL_DISPUTES);
  const [webhooks, setWebhooks] = useState<WebhookEndpoint[]>(initial?.webhooks ?? INITIAL_WEBHOOKS);
  const [team] = useState<TeamMember[]>(INITIAL_TEAM);
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initial?.notifications ?? INITIAL_NOTIFICATIONS,
  );
  const [merchantProfile, setMerchantProfile] = useState<MerchantProfile>(
    initial?.merchantProfile ?? DEFAULT_PROFILE,
  );
  const [preferences, setPreferences] = useState<PlatformPreferences>(
    initial?.preferences ?? DEFAULT_PREFERENCES,
  );

  useEffect(() => {
    try {
      const payload: PersistedState = {
        transactions,
        customers,
        payouts,
        subscriptions,
        disputes,
        webhooks,
        notifications,
        merchantProfile,
        preferences,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted sandboxes
    }
  }, [
    transactions,
    customers,
    payouts,
    subscriptions,
    disputes,
    webhooks,
    notifications,
    merchantProfile,
    preferences,
  ]);

  const availableBalanceUsd = useMemo(() => {
    const succeededNet = transactions
      .filter((t) => t.status === 'succeeded')
      .reduce((sum, t) => sum + t.usdEquivalent * 0.97, 0);
    const totalPayoutsUsd = payouts.reduce((sum, p) => {
      const usd = p.currency === 'EUR' ? p.amount / 0.92 : p.amount;
      return sum + usd;
    }, 0);
    return Math.max(4250, Number((succeededNet - totalPayoutsUsd + 18500).toFixed(2)));
  }, [transactions, payouts]);

  const pendingBalanceUsd = useMemo(() => {
    return transactions
      .filter((t) => t.status === 'pending' || t.status === 'requires_action')
      .reduce((sum, t) => sum + t.usdEquivalent, 0);
  }, [transactions]);

  const addSimulatedTransaction = (txn: TransactionRecord) => {
    setTransactions((prev) => [txn, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: txn.status === 'succeeded' ? 'Simulated checkout settled' : 'Simulated checkout declined',
        detail: `${txn.reference} · ${txn.customerName} (${txn.amount} ${txn.currency})`,
        time: 'Just now',
        read: false,
        category: 'payment',
      },
      ...prev,
    ]);
  };

  const issueSimulatedRefund = (transactionId: string) => {
    setTransactions((prev) =>
      prev.map((t) => {
        if (t.id !== transactionId || t.status !== 'succeeded') return t;
        const nowIso = new Date().toISOString();
        return {
          ...t,
          status: 'refunded',
          refundedAmount: t.amount,
          timeline: [
            ...t.timeline,
            {
              label: 'Simulated refund issued',
              timestamp: nowIso,
              detail: 'Full demo refund recorded from Merchant Dashboard',
            },
          ],
        };
      }),
    );
    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: 'Simulated refund processed',
        detail: `Refund issued for transaction ${transactionId} in local demo ledger.`,
        time: 'Just now',
        read: false,
        category: 'payment',
      },
      ...prev,
    ]);
  };

  const createSyntheticCustomer: PlatformContextValue['createSyntheticCustomer'] = (input) => {
    const newCustomer: CustomerRecord = {
      id: `cus_demo_${Math.floor(100 + Math.random() * 899)}`,
      name: input.name,
      email: input.email,
      company: input.company,
      region: input.region,
      currency: input.currency,
      totalSpentUsd: 0,
      transactionCount: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      defaultMethod: 'Pending setup (Demo)',
    };
    setCustomers((prev) => [newCustomer, ...prev]);
    return newCustomer;
  };

  const requestSimulatedPayout = (amountDisplay: number, destinationLabel: string): PayoutRecord => {
    const currency = preferences.displayCurrency;
    const referenceNum = Math.floor(1200 + Math.random() * 8700);
    const newPayout: PayoutRecord = {
      id: `po_sim_${referenceNum}`,
      reference: `PO-DEMO-${referenceNum}`,
      amount: Number(amountDisplay.toFixed(2)),
      currency,
      destinationBank: destinationLabel,
      destinationLast4: '4419',
      status: 'in_transit',
      initiatedAt: new Date().toISOString(),
      estimatedArrival: new Date(Date.now() + 86_400_000).toISOString(),
      feeUsd: 0,
      isSimulated: true,
    };
    setPayouts((prev) => [newPayout, ...prev]);
    setNotifications((prev) => [
      {
        id: `notif_${Date.now()}`,
        title: 'Simulated payout queued',
        detail: `${newPayout.reference} for ${newPayout.amount} ${currency} (no real funds moved).`,
        time: 'Just now',
        read: false,
        category: 'payout',
      },
      ...prev,
    ]);
    return newPayout;
  };

  const cancelDemoSubscription = (subscriptionId: string) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === subscriptionId ? { ...s, status: 'canceled' } : s)),
    );
  };

  const toggleDisputeEvidence = (disputeId: string, evidenceId: string) => {
    setDisputes((prev) =>
      prev.map((d) => {
        if (d.id !== disputeId) return d;
        return {
          ...d,
          evidenceChecklist: d.evidenceChecklist.map((ev) =>
            ev.id === evidenceId ? { ...ev, completed: !ev.completed } : ev,
          ),
        };
      }),
    );
  };

  const submitDisputeDemo = (disputeId: string) => {
    setDisputes((prev) =>
      prev.map((d) => (d.id === disputeId ? { ...d, status: 'under_review' } : d)),
    );
  };

  const addWebhookEndpoint = (url: string, events: string[]) => {
    const newEp: WebhookEndpoint = {
      id: `wh_demo_${Math.floor(10 + Math.random() * 89)}`,
      url,
      events,
      enabled: true,
      createdAt: new Date().toISOString().slice(0, 10),
      signingSecretPreview: `whsec_demo_••••••${Math.floor(1000 + Math.random() * 8999)}`,
    };
    setWebhooks((prev) => [newEp, ...prev]);
  };

  const toggleWebhookEndpoint = (id: string) => {
    setWebhooks((prev) => prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const updateMerchantProfile = (profile: Partial<MerchantProfile>) => {
    setMerchantProfile((prev) => ({ ...prev, ...profile }));
  };

  const updatePreferences = (prefs: Partial<PlatformPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setTransactions(INITIAL_TRANSACTIONS);
    setCustomers(INITIAL_CUSTOMERS);
    setPayouts(INITIAL_PAYOUTS);
    setSubscriptions(INITIAL_SUBSCRIPTIONS);
    setDisputes(INITIAL_DISPUTES);
    setWebhooks(INITIAL_WEBHOOKS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setMerchantProfile(DEFAULT_PROFILE);
    setPreferences(DEFAULT_PREFERENCES);
  };

  return (
    <PlatformContext.Provider
      value={{
        transactions,
        customers,
        payouts,
        subscriptions,
        disputes,
        webhooks,
        team,
        notifications,
        merchantProfile,
        preferences,
        availableBalanceUsd: convertUsdToDisplay(availableBalanceUsd, 'USD'),
        pendingBalanceUsd: convertUsdToDisplay(pendingBalanceUsd, 'USD'),
        addSimulatedTransaction,
        issueSimulatedRefund,
        createSyntheticCustomer,
        requestSimulatedPayout,
        cancelDemoSubscription,
        toggleDisputeEvidence,
        submitDisputeDemo,
        addWebhookEndpoint,
        toggleWebhookEndpoint,
        markAllNotificationsRead,
        updateMerchantProfile,
        updatePreferences,
        resetDemoState,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used within PlatformProvider');
  return ctx;
}
