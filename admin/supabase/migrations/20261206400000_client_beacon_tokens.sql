-- Per-client health beacon tokens (Dec 6, 2026).
--
-- Every VPS used to send the same shared BEACON_TOKEN, so a token copied off
-- any one box could post fake health for every client. Each box now gets its
-- own random token; only its sha256 (hex) is stored here, bound to one client.
-- The admin app reads this table with the service role only.
--
-- Add a box (token generated on the box, never pasted anywhere else):
--   TOKEN=$(openssl rand -hex 32)
--   printf %s "$TOKEN" | sha256sum      -> paste the hash into:
--   insert into public.client_beacon_tokens (client_id, token_hash)
--   values ('<client uuid>', '<sha256 hex>');
-- Rotate: insert the new hash, update the box, then set revoked_at on the old row.

create table if not exists public.client_beacon_tokens (
  id          uuid primary key default gen_random_uuid(),
  client_id   uuid not null references public.clients(id) on delete cascade,
  token_hash  text not null unique check (token_hash ~ '^[0-9a-f]{64}$'),
  label       text,
  created_at  timestamptz not null default now(),
  revoked_at  timestamptz
);

create index if not exists client_beacon_tokens_client_idx
  on public.client_beacon_tokens (client_id);

alter table public.client_beacon_tokens enable row level security;
revoke all on public.client_beacon_tokens from anon, authenticated;
