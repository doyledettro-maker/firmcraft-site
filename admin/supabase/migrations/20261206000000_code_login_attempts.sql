-- Durable throttle for POST /api/mobile/code-login.
--
-- The route records every attempt here (service role only) and refuses new
-- attempts once there are too many failures in a 15-minute window, per IP and
-- across all IPs. This replaces the per-instance, in-memory throttle as the
-- real limit, since serverless instances don't share memory.

create table if not exists public.code_login_attempts (
    id          bigint generated always as identity primary key,
    ip          text not null,
    succeeded   boolean not null,
    created_at  timestamptz not null default now()
);

create index if not exists code_login_attempts_created_idx
    on public.code_login_attempts (created_at desc);
create index if not exists code_login_attempts_ip_created_idx
    on public.code_login_attempts (ip, created_at desc);

-- Service role only: no API access for anon or signed-in users.
alter table public.code_login_attempts enable row level security;
revoke all on public.code_login_attempts from anon, authenticated;

-- Keep it small: rows older than a day are never read.
-- (Run periodically, e.g. from pg_cron if enabled:)
--   delete from public.code_login_attempts where created_at < now() - interval '1 day';
