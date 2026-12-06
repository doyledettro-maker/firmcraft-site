-- Lock public.client_config to the service role, like the other internal
-- tables in 20261206100000_internal_tables_rls.sql. This table exists in
-- production but was created outside the repo's migrations, so it was missed
-- there. It is only read and written through the service-role client
-- (admin/src/lib/db/config.ts), which bypasses RLS.

do $$
begin
    if to_regclass('public.client_config') is not null then
        alter table public.client_config enable row level security;
        revoke all on public.client_config from anon, authenticated;
    else
        raise notice 'skipping missing table public.client_config';
    end if;
end
$$;
