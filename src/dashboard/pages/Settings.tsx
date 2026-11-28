import React, { useState } from 'react';
import { Check, Copy, Plus, RotateCcw, ShieldCheck } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';
import { Button } from '../../components/ui/Button';

export const Settings: React.FC = () => {
  const {
    merchantProfile,
    updateMerchantProfile,
    preferences,
    updatePreferences,
    webhooks,
    addWebhookEndpoint,
    toggleWebhookEndpoint,
    team,
    resetDemoState,
  } = usePlatform();

  const [bizName, setBizName] = useState(merchantProfile.businessName);
  const [supEmail, setSupEmail] = useState(merchantProfile.supportEmail);
  const [descriptor, setDescriptor] = useState(merchantProfile.statementDescriptor);
  const [savedNotice, setSavedNotice] = useState('');

  const [newWebhookUrl, setNewWebhookUrl] = useState('');
  const [copiedKey, setCopiedKey] = useState(false);

  const DEMO_PUBLIC_TOKEN = 'pk_demo_virel_sandbox_99201';

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateMerchantProfile({
      businessName: bizName,
      supportEmail: supEmail,
      statementDescriptor: descriptor,
    });
    setSavedNotice('Business profile preferences saved to local demonstration state.');
  };

  const handleAddWebhook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWebhookUrl.trim().startsWith('https://')) return;
    addWebhookEndpoint(newWebhookUrl.trim(), ['payment_intent.succeeded', 'payout.paid']);
    setNewWebhookUrl('');
  };

  const handleCopyToken = async () => {
    try {
      await navigator.clipboard.writeText(DEMO_PUBLIC_TOKEN);
      setCopiedKey(true);
      setTimeout(() => setCopiedKey(false), 1600);
    } catch {
      setCopiedKey(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#4F46E5]">Workspace Configuration</p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-0.5">
            Settings
          </h1>
        </div>
        <Button variant="outline" size="sm" onClick={resetDemoState}>
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset All Demo Data</span>
        </Button>
      </div>

      {savedNotice && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-900">
          {savedNotice}
        </div>
      )}

      {/* Business Profile */}
      <form
        onSubmit={handleSaveProfile}
        className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-5"
      >
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">Business Profile</h2>
          <p className="text-xs text-[#64748B]">Updates sidebar identity and synthetic receipts.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-biz" className="block text-xs font-medium text-[#334155] mb-1">
              Merchant Display Name
            </label>
            <input
              id="set-biz"
              type="text"
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label htmlFor="set-email" className="block text-xs font-medium text-[#334155] mb-1">
              Operations Contact Email
            </label>
            <input
              id="set-email"
              type="email"
              value={supEmail}
              onChange={(e) => setSupEmail(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm"
            />
          </div>
          <div>
            <label htmlFor="set-desc" className="block text-xs font-medium text-[#334155] mb-1">
              Statement Descriptor
            </label>
            <input
              id="set-desc"
              type="text"
              value={descriptor}
              onChange={(e) => setDescriptor(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-[#CBD5E1] text-sm font-mono"
            />
          </div>
        </div>

        <Button type="submit" size="sm">
          Save Profile
        </Button>
      </form>

      {/* Demonstration Credentials (Never real secrets) */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Demonstration API Credentials
          </h2>
          <p className="text-xs text-[#64748B]">
            Non-functional sandbox placeholders only. Secret keys are never generated or exposed in browser applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2E6EE] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-[#0F172A]">Publishable Demo Token</p>
              <p className="font-mono text-[#475569] mt-1 truncate">{DEMO_PUBLIC_TOKEN}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleCopyToken}>
              {copiedKey ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey ? 'Copied' : 'Copy'}</span>
            </Button>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E2E6EE]">
            <p className="font-semibold text-[#0F172A]">Server Key Placeholder (Masked)</p>
            <p className="font-mono text-[#64748B] mt-1">
              vk_demo_••••••••••••••••••••4a91 (server-side env only)
            </p>
          </div>
        </div>
      </div>

      {/* Webhooks */}
      <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Webhook Endpoints (Simulated)
          </h2>
          <p className="text-xs text-[#64748B]">
            Manage demonstration callback destinations and inspect HMAC secret previews.
          </p>
        </div>

        <form onSubmit={handleAddWebhook} className="flex flex-col sm:flex-row gap-2">
          <input
            type="url"
            value={newWebhookUrl}
            onChange={(e) => setNewWebhookUrl(e.target.value)}
            placeholder="https://example-merchant.invalid/webhooks"
            aria-label="New webhook HTTPS URL"
            className="flex-1 h-10 px-3 rounded-lg border border-[#CBD5E1] text-xs font-mono"
          />
          <Button type="submit" size="sm">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Endpoint</span>
          </Button>
        </form>

        <div className="divide-y divide-[#E2E6EE] border border-[#E2E6EE] rounded-xl">
          {webhooks.map((wh) => (
            <div
              key={wh.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="min-w-0">
                <p className="font-mono font-semibold text-[#0F172A] truncate">{wh.url}</p>
                <p className="text-[#64748B] mt-0.5">
                  Events: {wh.events.join(', ')} · Secret: {wh.signingSecretPreview}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleWebhookEndpoint(wh.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer shrink-0 ${
                  wh.enabled
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-slate-100 border-slate-200 text-slate-600'
                }`}
              >
                {wh.enabled ? 'Enabled' : 'Paused'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Notifications & Security */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-[#0F172A]">
            Notification Preferences
          </h2>
          <div className="space-y-3 text-xs">
            {[
              { key: 'notifyOnPayment' as const, label: 'Payment authorizations & declines' },
              { key: 'notifyOnPayout' as const, label: 'Simulated payout settlement updates' },
              { key: 'notifyOnDispute' as const, label: 'New dispute evidence deadlines' },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="text-[#334155]">{item.label}</span>
                <input
                  type="checkbox"
                  checked={preferences[item.key]}
                  onChange={(e) => updatePreferences({ [item.key]: e.target.checked })}
                  className="w-4 h-4 accent-[#4F46E5]"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#4F46E5]" />
            <h2 className="font-display text-lg font-semibold text-[#0F172A]">
              Security & Team Access
            </h2>
          </div>
          <label className="flex items-center justify-between gap-3 text-xs cursor-pointer">
            <span className="text-[#334155]">Require step-up MFA on payout actions (Demo)</span>
            <input
              type="checkbox"
              checked={preferences.twoFactorDemoEnabled}
              onChange={(e) => updatePreferences({ twoFactorDemoEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#4F46E5]"
            />
          </label>
          <div className="pt-2 border-t border-[#E2E6EE] space-y-2 text-xs">
            <p className="font-semibold text-[#0F172A]">Team Members ({team.length})</p>
            {team.map((member) => (
              <div key={member.id} className="flex justify-between text-[#475569]">
                <span>{member.name}</span>
                <span className="font-mono text-[#64748B]">{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
