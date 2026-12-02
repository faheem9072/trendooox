import type { Product, Order, CustomerInquiry, SiteSettings } from '../types';

interface SupabaseConfig {
  url: string;
  anonKey: string;
}

const normalizeSupabaseUrl = (rawUrl: string): string => {
  return rawUrl
    .trim()
    .replace(/\/+$/, '')
    .replace(/\/rest\/v1$/i, '');
};

const getHeaders = (cfg: SupabaseConfig): Record<string, string> => {
  const key = cfg.anonKey.trim();
  const headers: Record<string, string> = {
    apikey: key,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  };
  // Legacy JWT keys (eyJ...) require Bearer token; new sb_publishable_ keys only use apikey
  if (key.startsWith('eyJ')) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
};

export const SUPABASE_SCHEMA_SQL = `-- Run this SQL once in Supabase Dashboard -> SQL Editor

create table if not exists findo_products (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

create table if not exists findo_orders (
  id text primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

create table if not exists findo_inquiries (
  id text primary key,
  data jsonb not null,
  created_at timestamptz default now()
);

create table if not exists findo_settings (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz default now()
);

-- Enable open access policies for storefront + admin
alter table findo_products enable row level security;
alter table findo_orders enable row level security;
alter table findo_inquiries enable row level security;
alter table findo_settings enable row level security;

drop policy if exists "Public read/write products" on findo_products;
drop policy if exists "Public read/write orders" on findo_orders;
drop policy if exists "Public read/write inquiries" on findo_inquiries;
drop policy if exists "Public read/write settings" on findo_settings;

create policy "Public read/write products" on findo_products for all using (true) with check (true);
create policy "Public read/write orders" on findo_orders for all using (true) with check (true);
create policy "Public read/write inquiries" on findo_inquiries for all using (true) with check (true);
create policy "Public read/write settings" on findo_settings for all using (true) with check (true);
`;

export async function testSupabaseConnection(
  cfg: SupabaseConfig
): Promise<{ ok: boolean; error?: string }> {
  if (!cfg.url || !cfg.anonKey) {
    return { ok: false, error: 'Missing Supabase URL or Publishable / Anon Key' };
  }
  try {
    const cleanUrl = normalizeSupabaseUrl(cfg.url);
    const res = await fetch(`${cleanUrl}/rest/v1/findo_settings?select=id&limit=1`, {
      headers: getHeaders(cfg),
    });
    if (!res.ok) {
      const txt = await res.text();
      return { ok: false, error: `HTTP ${res.status}: ${txt.slice(0, 140)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export async function syncStateToSupabase(
  cfg: SupabaseConfig,
  table: 'findo_products' | 'findo_orders' | 'findo_inquiries' | 'findo_settings',
  records: { id: string; data: Product | Order | CustomerInquiry | SiteSettings }[]
) {
  if (!cfg.url || !cfg.anonKey || records.length === 0) return;
  try {
    const cleanUrl = normalizeSupabaseUrl(cfg.url);
    await fetch(`${cleanUrl}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        ...getHeaders(cfg),
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify(records),
    });
  } catch {
    // Non-blocking fallback to localStorage
  }
}

export async function fetchTableFromSupabase<T>(
  cfg: SupabaseConfig,
  table: 'findo_products' | 'findo_orders' | 'findo_inquiries' | 'findo_settings'
): Promise<T[] | null> {
  if (!cfg.url || !cfg.anonKey) return null;
  try {
    const cleanUrl = normalizeSupabaseUrl(cfg.url);
    const res = await fetch(`${cleanUrl}/rest/v1/${table}?select=data`, {
      headers: getHeaders(cfg),
    });
    if (!res.ok) return null;
    const rows = (await res.json()) as { data: T }[];
    return rows.map((r) => r.data);
  } catch {
    return null;
  }
}

export async function deleteRecordFromSupabase(
  cfg: SupabaseConfig,
  table: 'findo_products' | 'findo_orders' | 'findo_inquiries' | 'findo_settings',
  id: string
) {
  if (!cfg.url || !cfg.anonKey || !id) return;
  try {
    const cleanUrl = normalizeSupabaseUrl(cfg.url);
    await fetch(`${cleanUrl}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getHeaders(cfg),
    });
  } catch {
    // Non-blocking fallback
  }
}

export async function clearTableInSupabase(
  cfg: SupabaseConfig,
  table: 'findo_orders' | 'findo_inquiries'
) {
  if (!cfg.url || !cfg.anonKey) return;
  try {
    const cleanUrl = normalizeSupabaseUrl(cfg.url);
    await fetch(`${cleanUrl}/rest/v1/${table}?id=neq.__none__`, {
      method: 'DELETE',
      headers: getHeaders(cfg),
    });
  } catch {
    // Non-blocking fallback
  }
}
