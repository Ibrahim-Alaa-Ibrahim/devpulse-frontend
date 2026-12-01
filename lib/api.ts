const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

export type WebhookEndpoint = {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
};

export async function getEndpoints(): Promise<WebhookEndpoint[]> {
  const res = await fetch(`${API_URL}/endpoints`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load endpoints');
  return res.json();
}

export async function createEndpoint(name: string): Promise<WebhookEndpoint> {
  const res = await fetch(`${API_URL}/endpoints`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) throw new Error('Failed to create endpoint');
  return res.json();
}

export const hookUrl = (slug: string) => `${API_URL}/hooks/${slug}`;

export type WebhookLog = {
  id: string;
  method: string;
  headers: Record<string, unknown>;
  body: unknown;
  query: unknown;
  ip: string | null;
  receivedAt: string;
};

export async function getEndpoint(id: string): Promise<WebhookEndpoint> {
  const res = await fetch(`${API_URL}/endpoints/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Endpoint not found');
  return res.json();
}

export async function getLogs(id: string): Promise<WebhookLog[]> {
  const res = await fetch(`${API_URL}/endpoints/${id}/logs`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load logs');
  return res.json();
}

export type MonitorCheck = {
  id: string;
  isUp: boolean;
  statusCode: number | null;
  responseMs: number;
  error: string | null;
  checkedAt: string;
};

export type Monitor = {
  id: string;
  name: string;
  url: string;
  intervalSeconds: number;
  isActive: boolean;
  createdAt: string;
  checks: MonitorCheck[];
};

export async function getMonitors(): Promise<Monitor[]> {
  const res = await fetch(`${API_URL}/monitors`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load monitors');
  return res.json();
}

export async function createMonitor(
  name: string,
  url: string,
  intervalSeconds: number,
): Promise<Monitor> {
  const res = await fetch(`${API_URL}/monitors`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, url, intervalSeconds }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message ?? 'Failed to create monitor');
  }
  return res.json();
}
