import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Play, Terminal } from 'lucide-react';
import { API_EXPLORER_ENDPOINTS } from '../data/documentation';
import {
  executeSimulatedApiRequest,
  SimulatedApiResponse,
} from '../services/apiSimulator';
import { usePlatform } from '../context/PlatformContext';
import { Button } from '../components/ui/Button';

export const ApiExplorer: React.FC = () => {
  const { transactions } = usePlatform();
  const [selectedId, setSelectedId] = useState(API_EXPLORER_ENDPOINTS[0].id);
  const endpoint =
    API_EXPLORER_ENDPOINTS.find((e) => e.id === selectedId) ?? API_EXPLORER_ENDPOINTS[0];

  const [method, setMethod] = useState<'GET' | 'POST' | 'DELETE'>(endpoint.method);
  const [params, setParams] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(endpoint.defaultParams).map(([k, v]) => [k, String(v)]),
    ),
  );
  const [bodyFields, setBodyFields] = useState<Record<string, string>>(() =>
    endpoint.defaultBody
      ? Object.fromEntries(
          Object.entries(endpoint.defaultBody).map(([k, v]) => [
            k,
            Array.isArray(v) ? v.join(', ') : String(v),
          ]),
        )
      : {},
  );
  const [response, setResponse] = useState<SimulatedApiResponse | null>(null);

  const handleSelectEndpoint = (id: string) => {
    const next = API_EXPLORER_ENDPOINTS.find((e) => e.id === id) ?? API_EXPLORER_ENDPOINTS[0];
    setSelectedId(id);
    setMethod(next.method);
    setParams(
      Object.fromEntries(Object.entries(next.defaultParams).map(([k, v]) => [k, String(v)])),
    );
    setBodyFields(
      next.defaultBody
        ? Object.fromEntries(
            Object.entries(next.defaultBody).map(([k, v]) => [
              k,
              Array.isArray(v) ? v.join(', ') : String(v),
            ]),
          )
        : {},
    );
    setResponse(null);
  };

  const serializedBody = useMemo(() => {
    if (method === 'GET' || Object.keys(bodyFields).length === 0) return '';
    const converted: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(bodyFields)) {
      const asNum = Number(v);
      converted[k] = v.trim() !== '' && !Number.isNaN(asNum) ? asNum : v;
    }
    return JSON.stringify(converted);
  }, [bodyFields, method]);

  const handleExecute = () => {
    const res = executeSimulatedApiRequest(
      endpoint,
      method,
      params,
      serializedBody,
      transactions,
    );
    setResponse(res);
  };

  const responseRows = useMemo(() => {
    if (!response) return [];
    const formatReadableValue = (val: unknown): string => {
      if (val === null || val === undefined) return '—';
      if (Array.isArray(val)) {
        if (val.length === 0) return '0 items';
        return val
          .map((item) =>
            typeof item === 'object' && item !== null
              ? Object.entries(item as Record<string, unknown>)
                  .slice(0, 3)
                  .map(([k, v]) => `${k}: ${String(v)}`)
                  .join(' · ')
              : String(item),
          )
          .join(' | ');
      }
      if (typeof val === 'object') {
        return Object.entries(val as Record<string, unknown>)
          .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : String(v)}`)
          .join(' · ');
      }
      return String(val);
    };
    return Object.entries(response.body).map(([k, v]) => ({
      key: k,
      value: formatReadableValue(v),
    }));
  }, [response]);

  return (
    <div className="bg-[#FAF9F6] min-h-screen pb-20">
      <section className="bg-white border-b border-[#E2E6EE] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              to="/developers"
              className="inline-flex items-center gap-1.5 text-xs text-[#475569] hover:text-[#0F172A] mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Documentation</span>
            </Link>
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-[#4F46E5]" />
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
                Interactive API Playground
              </h1>
            </div>
            <p className="text-xs text-[#64748B] mt-1">
              Local simulation engine — edit request fields and inspect simulated HTTP outcomes.
            </p>
          </div>
          <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-[#F5F7FF] border border-indigo-200 text-[#4F46E5] self-start">
            https://api.virel-demo.invalid
          </span>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Endpoint Selector */}
          <div className="lg:col-span-3 rounded-2xl border border-[#E2E6EE] bg-white p-4 space-y-2">
            <p className="text-xs font-mono font-semibold text-[#64748B] px-2 pb-1">
              Simulated Endpoints
            </p>
            {API_EXPLORER_ENDPOINTS.map((ep) => {
              const active = ep.id === endpoint.id;
              return (
                <button
                  key={ep.id}
                  type="button"
                  onClick={() => handleSelectEndpoint(ep.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#4F46E5] bg-[#EEF2FF]/70'
                      : 'border-transparent hover:bg-[#FAF9F6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0F172A]">{ep.name}</span>
                    <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-[#4F46E5] text-white">
                      {ep.method}
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-[#64748B] mt-1 truncate">{ep.path}</p>
                </button>
              );
            })}
          </div>

          {/* Request Builder (Form fields — zero raw code editor) */}
          <div className="lg:col-span-5 rounded-2xl border border-[#E2E6EE] bg-white p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0F172A]">{endpoint.name}</h2>
              <p className="text-xs text-[#475569] mt-1">{endpoint.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <select
                aria-label="HTTP Method"
                value={method}
                onChange={(e) => setMethod(e.target.value as 'GET' | 'POST' | 'DELETE')}
                className="h-10 px-3 rounded-lg border border-[#CBD5E1] bg-[#FAF9F6] text-xs font-mono font-bold text-[#0F172A]"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="DELETE">DELETE</option>
              </select>
              <div className="flex-1 h-10 px-3 rounded-lg border border-[#E2E6EE] bg-[#FAF9F6] flex items-center text-xs font-mono text-[#334155] truncate">
                {endpoint.path}
              </div>
            </div>

            {Object.keys(params).length > 0 && (
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#0F172A]">Query & Idempotency Parameters</p>
                <div className="space-y-2.5">
                  {Object.entries(params).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-5 gap-2 items-center">
                      <label
                        htmlFor={`param-${key}`}
                        className="col-span-2 text-xs font-mono text-[#475569] truncate"
                      >
                        {key}
                      </label>
                      <input
                        id={`param-${key}`}
                        type="text"
                        value={val}
                        onChange={(e) =>
                          setParams((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        className="col-span-3 h-9 px-2.5 rounded-lg border border-[#CBD5E1] text-xs font-mono"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {method !== 'GET' && Object.keys(bodyFields).length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[#E2E6EE]">
                <p className="text-xs font-semibold text-[#0F172A]">Request Payload Fields</p>
                <div className="space-y-2.5">
                  {Object.entries(bodyFields).map(([key, val]) => (
                    <div key={key} className="grid grid-cols-5 gap-2 items-center">
                      <label
                        htmlFor={`body-${key}`}
                        className="col-span-2 text-xs font-mono text-[#475569] truncate"
                      >
                        {key}
                      </label>
                      <input
                        id={`body-${key}`}
                        type="text"
                        value={val}
                        onChange={(e) =>
                          setBodyFields((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        className="col-span-3 h-9 px-2.5 rounded-lg border border-[#CBD5E1] text-xs font-mono bg-[#FAF9F6]"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Button className="w-full" onClick={handleExecute}>
              <Play className="w-4 h-4" />
              <span>Execute Simulated Request</span>
            </Button>
          </div>

          {/* Structured Light Response Inspector */}
          <div className="lg:col-span-4 space-y-5">
            {response ? (
              <div className="rounded-2xl border border-[#E2E6EE] bg-white overflow-hidden">
                <div className="px-4 py-3 bg-[#FAF9F6] border-b border-[#E2E6EE] flex items-center justify-between gap-2 text-xs font-mono">
                  <span
                    className={`inline-flex items-center gap-1.5 font-semibold ${
                      response.status < 300 ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      HTTP {response.status} {response.statusText}
                    </span>
                  </span>
                  <span className="text-[#64748B] tabular-nums">{response.durationMs} ms (sim)</span>
                </div>

                <div className="p-4 border-b border-[#E2E6EE] space-y-1.5 bg-[#F5F7FF]/50">
                  <p className="text-[11px] font-mono font-semibold text-[#4F46E5] mb-1">
                    Response Headers
                  </p>
                  {Object.entries(response.headers).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 text-[11px] font-mono">
                      <span className="text-[#64748B]">{k}</span>
                      <span className="text-[#0F172A] text-right break-all">{v}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 space-y-2">
                  <p className="text-[11px] font-mono font-semibold text-[#64748B]">
                    Response Fields
                  </p>
                  <div className="divide-y divide-[#E2E6EE]">
                    {responseRows.map((row) => (
                      <div key={row.key} className="py-2 flex justify-between gap-3 text-xs">
                        <span className="font-mono text-[#64748B]">{row.key}</span>
                        <span className="font-mono font-semibold text-[#0F172A] text-right break-all">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-8 text-center">
                <p className="text-xs font-semibold text-[#0F172A]">Response Inspector Ready</p>
                <p className="text-xs text-[#64748B] mt-1.5 leading-relaxed">
                  Adjust any field and click "Execute Simulated Request" to inspect HTTP status codes, headers, execution timing, and structured output values.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
