'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  createEndpoint,
  getEndpoints,
  hookUrl,
  type WebhookEndpoint,
} from '@/lib/api';

export default function EndpointsPage() {
  const [endpoints, setEndpoints] = useState<WebhookEndpoint[]>([]);
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  async function load() {
    try {
      setEndpoints(await getEndpoints());
      setError('');
    } catch {
      setError('Could not reach the backend. Is it running on port 4000?');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate() {
    if (!name.trim()) return;
    await createEndpoint(name.trim());
    setName('');
    await load();
  }

  return (
    <main className="min-h-screen bg-slate-900 p-8 text-slate-100">
      <h1 className="mb-6 text-3xl font-bold text-blue-400">Endpoints</h1>

      <div className="mb-8 flex gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Endpoint name"
          className="flex-1 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2"
        />
        <button
          onClick={handleCreate}
          className="rounded-lg bg-blue-500 px-5 py-2 font-semibold hover:bg-blue-600"
        >
          Create
        </button>
      </div>

      {error && <p className="mb-4 text-red-400">{error}</p>}

      <ul className="space-y-3">
        {endpoints.map((ep) => (
          <li key={ep.id}>
            <Link
              href={`/endpoints/${ep.id}`}
              className="block rounded-lg border border-slate-700 bg-slate-800 p-4 hover:border-blue-500"
            >
              <p className="font-semibold">{ep.name}</p>
              <code className="text-sm text-yellow-300">{hookUrl(ep.slug)}</code>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
