-- Lock Firmcraft-internal tables to the service role.
--
-- These tables were created in the exposed public schema without row-level
-- security, so on a default Supabase project the anon and authenticated roles
-- (the public anon key, and Clerk-JWT users through the Data API) could read
-- and write them directly. Every app code path uses the service-role client,
-- which bypasses RLS, so enabling RLS with no policies and revoking the API
-- roles changes nothing for the apps and closes direct API access.
--
-- Scheduling/dispatch tables (tenant_id isolation), tenants, widget_keys,
-- webhook_events and device_tokens already have RLS and are not touched.

do $$
declare
    t text;
    internal_tables text[] := array[
        'clients', 'client_partners', 'client_skills', 'client_health_beacons',
        'partners', 'invoices', 'usage_events', 'infrastructure',
        'prospects', 'companies', 'contacts', 'correspondence',
        'inbound_leads', 'opportunities', 'page_views', 'tracking_events',
        'security_incidents',
        'survey_tokens', 'survey_respondents', 'survey_company_answers',
        'survey_individual_answers'
    ];
begin
    foreach t in array internal_tables loop
        if to_regclass(format('public.%I', t)) is not null then
            execute format('alter table public.%I enable row level security;', t);
            execute format('revoke all on public.%I from anon, authenticated;', t);
        else
            raise notice 'skipping missing table public.%', t;
        end if;
    end loop;
end
$$;
