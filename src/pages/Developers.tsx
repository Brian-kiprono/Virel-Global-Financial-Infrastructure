import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Info,
  Menu,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import { DOC_SECTIONS } from '../data/documentation';
import { Button } from '../components/ui/Button';

const GROUPS = ['Start Here', 'Core Resources', 'Operations & Safety'] as const;

export const Developers: React.FC = () => {
  const { sectionId } = useParams<{ sectionId?: string }>();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeIndex = Math.max(
    0,
    DOC_SECTIONS.findIndex((s) => s.id === (sectionId ?? 'introduction')),
  );
  const activeDoc = DOC_SECTIONS[activeIndex] ?? DOC_SECTIONS[0];
  const prevDoc = activeIndex > 0 ? DOC_SECTIONS[activeIndex - 1] : null;
  const nextDoc = activeIndex < DOC_SECTIONS.length - 1 ? DOC_SECTIONS[activeIndex + 1] : null;

  const filteredSections = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return DOC_SECTIONS;
    return DOC_SECTIONS.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.bodyParagraphs.some((p) => p.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const parsedResponseEntries = useMemo(() => {
    const formatReadableValue = (val: unknown): string => {
      if (val === null || val === undefined) return '—';
      if (Array.isArray(val)) {
        if (val.length === 0) return 'None';
        return val
          .map((item) =>
            typeof item === 'object' && item !== null
              ? Object.values(item as Record<string, unknown>).slice(0, 2).join(' · ')
              : String(item),
          )
          .join(', ');
      }
      if (typeof val === 'object') {
        return Object.entries(val as Record<string, unknown>)
          .map(([subK, subV]) => `${subK}: ${String(subV)}`)
          .join(' · ');
      }
      return String(val);
    };

    try {
      const obj = JSON.parse(activeDoc.sampleResponse) as Record<string, unknown>;
      return Object.entries(obj).map(([k, v]) => ({
        key: k,
        value: formatReadableValue(v),
      }));
    } catch {
      return [];
    }
  }, [activeDoc.sampleResponse]);

  const handleSelectDoc = (id: string) => {
    setMobileNavOpen(false);
    navigate(`/developers/${id}`);
  };

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Light Developer Portal Top Strip */}
      <section className="bg-white border-b border-[#E2E6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#4F46E5]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Virel Developer Portal · 17 Reference Guides (Simulated Sandbox)</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1.5">
              Platform Documentation & Architecture Reference
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm" onClick={() => navigate('/api-explorer')}>
              <Terminal className="w-3.5 h-3.5" />
              <span>Launch API Playground</span>
            </Button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#FAF9F6] border border-[#CBD5E1] text-xs font-medium text-[#0F172A] cursor-pointer"
            >
              {mobileNavOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Docs Menu</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3-Column Documentation Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Sidebar Navigation */}
          <aside
            className={`lg:col-span-3 lg:sticky lg:top-20 space-y-5 ${
              mobileNavOpen ? 'block' : 'hidden lg:block'
            }`}
            aria-label="Documentation sections"
          >
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 17 guides..."
                aria-label="Search documentation"
                className="w-full h-10 pl-9 pr-3 rounded-xl border border-[#CBD5E1] bg-white text-xs text-[#0F172A] focus:outline-none focus:border-[#4F46E5]"
              />
            </div>

            <div className="rounded-2xl border border-[#E2E6EE] bg-white p-4 space-y-5 max-h-[70vh] overflow-y-auto virel-scroll">
              {GROUPS.map((group) => {
                const items = filteredSections.filter((s) => s.group === group);
                if (!items.length) return null;
                return (
                  <div key={group}>
                    <p className="text-[11px] font-mono font-semibold text-[#64748B] px-2.5 mb-1.5">
                      {group}
                    </p>
                    <ul className="space-y-0.5">
                      {items.map((doc) => {
                        const active = doc.id === activeDoc.id;
                        return (
                          <li key={doc.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectDoc(doc.id)}
                              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#EEF2FF] text-[#4F46E5] font-semibold'
                                  : 'text-[#334155] hover:bg-[#FAF9F6] hover:text-[#0F172A]'
                              }`}
                            >
                              {doc.title}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
              {filteredSections.length === 0 && (
                <p className="text-xs text-[#64748B] px-2 py-4">
                  No documentation guides match "{searchQuery}".
                </p>
              )}
            </div>
          </aside>

          {/* Center Main Documentation Content */}
          <article className="lg:col-span-5 rounded-2xl border border-[#E2E6EE] bg-white p-6 sm:p-8 space-y-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#64748B]">
              <Link to="/developers" className="hover:text-[#0F172A]">
                Developers
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span>{activeDoc.group}</span>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="font-medium text-[#0F172A]">{activeDoc.title}</span>
            </nav>

            <div>
              {activeDoc.endpointBadge && (
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-[#F3F5F8] border border-[#E2E6EE] text-xs font-mono mb-3">
                  <span className="font-semibold text-[#4F46E5]">
                    {activeDoc.endpointBadge.method}
                  </span>
                  <span className="text-[#0F172A]">{activeDoc.endpointBadge.path}</span>
                </div>
              )}
              <h2 className="font-display text-3xl font-bold text-[#0F172A] tracking-tight">
                {activeDoc.title}
              </h2>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">{activeDoc.summary}</p>
            </div>

            <div className="space-y-4 text-sm text-[#334155] leading-relaxed">
              {activeDoc.bodyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {activeDoc.callouts?.map((c) => (
              <div
                key={c.title}
                className={`rounded-xl border p-4 flex items-start gap-3 ${
                  c.tone === 'warning'
                    ? 'bg-amber-50 border-amber-200 text-amber-950'
                    : 'bg-[#EEF2FF]/60 border-indigo-200 text-indigo-950'
                }`}
              >
                {c.tone === 'warning' ? (
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                ) : (
                  <Info className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-xs font-semibold">{c.title}</p>
                  <p className="text-xs mt-1 leading-relaxed opacity-90">{c.text}</p>
                </div>
              </div>
            ))}

            {activeDoc.parameters && (
              <div className="pt-2">
                <h3 className="font-display text-base font-semibold text-[#0F172A] mb-3">
                  Parameters (Simulated Schema)
                </h3>
                <div className="rounded-xl border border-[#E2E6EE] overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FAF9F6] border-b border-[#E2E6EE] text-[#64748B]">
                        <th className="py-2.5 px-3 font-medium">Field</th>
                        <th className="py-2.5 px-3 font-medium">Type</th>
                        <th className="py-2.5 px-3 font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E6EE]">
                      {activeDoc.parameters.map((param) => (
                        <tr key={param.name}>
                          <td className="py-2.5 px-3 font-mono font-semibold text-[#0F172A]">
                            {param.name}
                            {param.required && (
                              <span className="text-rose-600 ml-1" title="Required">
                                *
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[#4F46E5]">{param.type}</td>
                          <td className="py-2.5 px-3 text-[#475569]">{param.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-[#E2E6EE] flex items-center justify-between gap-4">
              {prevDoc ? (
                <button
                  type="button"
                  onClick={() => handleSelectDoc(prevDoc.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#334155] hover:text-[#4F46E5] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{prevDoc.title}</span>
                </button>
              ) : (
                <span />
              )}
              {nextDoc && (
                <button
                  type="button"
                  onClick={() => handleSelectDoc(nextDoc.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                >
                  <span>{nextDoc.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </article>

          {/* Right Contextual Visual Property Inspector (Zero raw code blocks) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
            <div className="rounded-2xl border border-[#E2E6EE] bg-white p-5 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E6EE]">
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">Simulated Output Fields</p>
                  <p className="text-[11px] text-[#64748B]">Structured response model</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>200 OK</span>
                </span>
              </div>

              <div className="divide-y divide-[#E2E6EE]">
                {parsedResponseEntries.map((entry) => (
                  <div key={entry.key} className="py-2.5 flex items-start justify-between gap-3 text-xs">
                    <span className="font-mono text-[#64748B]">{entry.key}</span>
                    <span className="font-mono font-semibold text-[#0F172A] text-right break-all">
                      {entry.value}
                    </span>
                  </div>
                ))}
              </div>

              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => navigate('/api-explorer')}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Test Live in API Playground</span>
              </Button>
            </div>

            <div className="rounded-2xl border border-[#E2E6EE] bg-[#F5F7FF] p-5 space-y-2">
              <p className="text-xs font-semibold text-[#4F46E5]">Supported Integrations</p>
              <p className="text-xs text-[#334155] leading-relaxed">
                Designed for TypeScript, JavaScript, Python, and standard REST clients using TLS 1.2+ and Bearer authentication.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
