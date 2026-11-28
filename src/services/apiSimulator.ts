import { ApiEndpointSpec, CurrencyCode, TransactionRecord } from '../types';
import { SAMPLE_FX_RATES_FROM_USD } from '../utils/format';

export interface SimulatedApiResponse {
  status: number;
  statusText: string;
  durationMs: number;
  headers: Record<string, string>;
  body: Record<string, unknown>;
}

export function executeSimulatedApiRequest(
  endpoint: ApiEndpointSpec,
  method: 'GET' | 'POST' | 'DELETE',
  params: Record<string, string>,
  bodyText: string,
  currentTransactions: TransactionRecord[],
): SimulatedApiResponse {
  const start = performance.now();
  let parsedBody: Record<string, unknown> = {};

  if (method !== 'GET' && bodyText.trim()) {
    try {
      parsedBody = JSON.parse(bodyText);
    } catch {
      return {
        status: 400,
        statusText: 'Bad Request',
        durationMs: Math.max(4, Math.round(performance.now() - start) + 18),
        headers: {
          'content-type': 'application/json',
          'virel-environment': 'demo_sandbox',
          'x-virel-request-id': `req_demo_${Math.floor(10000 + Math.random() * 89999)}`,
        },
        body: {
          error: {
            type: 'invalid_request_error',
            code: 'malformed_json',
            message: 'Request body must be valid JSON.',
          },
          simulated: true,
        },
      };
    }
  }

  const reqId = `req_demo_${Math.floor(10000 + Math.random() * 89999)}`;
  const baseHeaders: Record<string, string> = {
    'content-type': 'application/json; charset=utf-8',
    'virel-environment': 'local_simulation',
    'virel-api-version': '2026-11-01',
    'x-virel-request-id': reqId,
  };
  if (params.idempotencyKey) {
    baseHeaders['idempotency-key'] = params.idempotencyKey;
  }

  const simulatedLatency = 32 + Math.floor(Math.random() * 55);

  if (endpoint.id === 'list-transactions' && method === 'GET') {
    const limit = Math.min(20, Math.max(1, Number(params.limit) || 5));
    const statusFilter = params.status?.trim();
    const currencyFilter = params.currency?.trim().toUpperCase();
    const filtered = currentTransactions
      .filter((t) => (!statusFilter ? true : t.status === statusFilter))
      .filter((t) => (!currencyFilter ? true : t.currency === currencyFilter))
      .slice(0, limit);

    return {
      status: 200,
      statusText: 'OK',
      durationMs: simulatedLatency,
      headers: baseHeaders,
      body: {
        object: 'list',
        simulated: true,
        count: filtered.length,
        data: filtered.map((t) => ({
          id: t.id,
          reference: t.reference,
          amount: t.amount,
          currency: t.currency,
          status: t.status,
          method: t.paymentMethod,
          created_at: t.createdAt,
        })),
      },
    };
  }

  if (endpoint.id === 'fx-quote' && method === 'POST') {
    const src = ((parsedBody.source_currency as string) || 'EUR').toUpperCase() as CurrencyCode;
    const dst = ((parsedBody.target_currency as string) || 'USD').toUpperCase() as CurrencyCode;
    const amt = Number(parsedBody.source_amount) || 10000;
    const srcRate = SAMPLE_FX_RATES_FROM_USD[src] ?? 1;
    const dstRate = SAMPLE_FX_RATES_FROM_USD[dst] ?? 1;
    const sampleRate = Number((dstRate / srcRate).toFixed(4));
    return {
      status: 200,
      statusText: 'OK',
      durationMs: simulatedLatency,
      headers: baseHeaders,
      body: {
        id: `fxq_demo_${Math.floor(1000 + Math.random() * 8999)}`,
        object: 'fx_quote',
        simulated: true,
        disclaimer: 'Illustrative sample rate only — not a live market quote.',
        source_currency: src,
        target_currency: dst,
        source_amount: amt,
        sample_rate: sampleRate,
        estimated_target_amount: Number((amt * sampleRate).toFixed(2)),
      },
    };
  }

  if (method === 'DELETE') {
    return {
      status: 200,
      statusText: 'OK',
      durationMs: simulatedLatency,
      headers: baseHeaders,
      body: {
        deleted: true,
        resource: endpoint.path,
        simulated: true,
      },
    };
  }

  return {
    status: method === 'POST' ? 201 : 200,
    statusText: method === 'POST' ? 'Created' : 'OK',
    durationMs: simulatedLatency,
    headers: baseHeaders,
    body: {
      id: `${endpoint.id.slice(0, 3)}_demo_${Math.floor(10000 + Math.random() * 89999)}`,
      object: endpoint.id.replace('create-', '').replace(/-/g, '_'),
      status: endpoint.id === 'create-payment-intent' ? 'requires_confirmation' : 'succeeded',
      simulated: true,
      request_echo: parsedBody,
      timestamp: new Date().toISOString(),
    },
  };
}
