'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  getEndpoint,
  getLogs,
  hookUrl,
  type WebhookEndpoint,
  type WebhookLog,
} from '@/lib/api';

export default function EndpointDetails({ id }: { id: string }) {
  const [endpoint, setEndpoint] = useState<WebhookEndpoint | null>(null);
  const [logs, setLogs] = useState<WebhookLog[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const [ep, items] = await Promise.all([getEndpoint(id), getLogs(id)]);
        if (!active) return;
        setEndpoint(ep);
        setLogs(items);
        setError('');
      } catch {
        if (active) setError('Could not load data from the backend.');
      }
    }

    load();
    const timer = setInterval(load, 3000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [id]);

  return (
    <main className="min-h-screen bg-slate-900 p-8 text-slate-100">
      <Link href="/endpoints" className="text-sm text-blue-400 hover:underline">
        ← Back to endpoints
      </Link>

      <h1 className="mt-3 text-3xl font-bold text-blue-400">
        {endpoint?.name ?? 'Loading...'}
      </h1>
      {endpoint && (
        <code className="mt-2 block text-sm text-yellow-300">
          {hookUrl(endpoint.slug)}
        </code>
      )}

      {error && <p className="mt-4 text-red-400">{error}</p>}

      <h2 className="mb-4 mt-8 text-xl font-semibold">
        Received requests ({logs.length})
      </h2>

      {logs.length === 0 && !error && (
        <p className="text-slate-400">No requests yet. Send a webhook to the URL above.</p>
      )}

      <ul className="space-y-4">
        {logs.map((log) => (
          <li key={log.id} className="rounded-lg border border-slate-700 bg-slate-800 p-4">
            <div className="mb-2 flex items-center gap-3">
              <span className="rounded bg-blue-500 px-2 py-0.5 text-xs font-bold">
                {log.method}
              </span>
              <span className="text-sm text-slate-400">
                {new Date(log.receivedAt).toLocaleString()}
              </span>
              <span className="text-sm text-slate-500">{log.ip}</span>
            </div>

            <p className="text-xs uppercase text-slate-400">Body</p>
            <pre className="mb-2 overflow-x-auto rounded bg-slate-900 p-3 text-sm text-green-300">
              {JSON.stringify(log.body, null, 2)}
            </pre>

            <p className="text-xs uppercase text-slate-400">Query</p>
            <pre className="mb-2 overflow-x-auto rounded bg-slate-900 p-3 text-sm text-green-300">
              {JSON.stringify(log.query, null, 2)}
            </pre>

            <details>
              <summary className="cursor-pointer text-sm text-slate-400">Headers</summary>
              <pre className="mt-2 overflow-x-auto rounded bg-slate-900 p-3 text-xs text-slate-300">
                {JSON.stringify(log.headers, null, 2)}
              </pre>
            </details>
          </li>
        ))}
      </ul>
    </main>
  );
}

