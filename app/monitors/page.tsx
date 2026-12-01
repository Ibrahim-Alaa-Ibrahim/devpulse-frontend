'use client';

import { useEffect, useState } from 'react';
import { createMonitor, getMonitors, type Monitor } from '@/lib/api';

export default function MonitorsPage() {
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('https://');
  const [interval, setIntervalValue] = useState('60');
  const [loadError, setLoadError] = useState('');
  const [formError, setFormError] = useState('');

  async function load() {
    try {
      setMonitors(await getMonitors());
      setLoadError('');
    } catch {
      setLoadError('Could not reach the backend. Is it running on port 4000?');
    }
  }

  useEffect(() => {
    load();
    const timer = setInterval(load, 5000);
    return () => clearInterval(timer);
  }, []);

  async function handleCreate() {
    if (!name.trim()) return;
    try {
      await createMonitor(name.trim(), url.trim(), Number(interval) || 60);
      setName('');
      setUrl('https://');
      setFormError('');
      await load();
    } catch (e) {
      setFormError(e instanceof Error ? e.message : 'Failed to create monitor');
    }
  }

  return (
    <main className="min-h-screen bg-slate-900 p-8 text-slate-100">
      <h1 className="mb-6 text-3xl font-bold text-blue-400">Uptime Monitors</h1>

      <div className="mb-2 flex flex-wrap gap-3">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="w-48 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2"
        />
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="min-w-64 flex-1 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2"
        />
        <input
          value={interval}
          onChange={(e) => setIntervalValue(e.target.value)}
          type="number"
          min={10}
          title="Check interval in seconds"
          className="w-28 rounded-lg border border-slate-600 bg-slate-800 px-4 py-2"
        />
        <button
          onClick={handleCreate}
          className="rounded-lg bg-blue-500 px-5 py-2 font-semibold hover:bg-blue-600"
        >
          Add
        </button>
      </div>
      <p className="mb-8 text-xs text-slate-500">Interval is in seconds (minimum 10).</p>

      {formError && <p className="mb-4 text-red-400">{formError}</p>}
      {loadError && <p className="mb-4 text-red-400">{loadError}</p>}

      <ul className="space-y-3">
        {monitors.map((m) => {
          const latest = m.checks[0];
          const uptime = m.checks.length
            ? Math.round((m.checks.filter((c) => c.isUp).length / m.checks.length) * 100)
            : null;
          const dot = latest
            ? latest.isUp
              ? 'bg-green-500'
              : 'bg-red-500'
            : 'bg-slate-500';

          return (
            <li key={m.id} className="rounded-lg border border-slate-700 bg-slate-800 p-4">
              <div className="flex items-center gap-3">
                <span className={`h-3 w-3 rounded-full ${dot}`} />
                <p className="font-semibold">{m.name}</p>
                <span className="text-sm text-slate-400">{m.url}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-6 text-sm">
                <span className="text-slate-300">
                  {latest
                    ? latest.isUp
                      ? `UP · ${latest.responseMs}ms`
                      : `DOWN · ${latest.error || 'no response'}`
                    : 'Waiting for first check...'}
                </span>
                {uptime !== null && (
                  <span className="text-slate-400">
                    Uptime: {uptime}% (last {m.checks.length})
                  </span>
                )}
                <span className="text-slate-500">every {m.intervalSeconds}s</span>
              </div>

              <div className="mt-3 flex gap-0.5">
                {[...m.checks].reverse().map((c) => (
                  <span
                    key={c.id}
                    title={`${new Date(c.checkedAt).toLocaleTimeString()} · ${
                      c.isUp ? 'UP' : 'DOWN'
                    } · ${c.responseMs}ms`}
                    className={`h-6 w-2 rounded-sm ${c.isUp ? 'bg-green-500' : 'bg-red-500'}`}
                  />
                ))}
              </div>
            </li>
          );
        })}
      </ul>
    </main>
  );
}

