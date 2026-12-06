-- Survey respondent sessions (Dec 6, 2026).
--
-- One invitation link is shared by a whole company, so the email a person
-- types into /get-started proved nothing: anyone with the link could type a
-- coworker's email and read or overwrite that person's private answers.
-- Each respondent now gets a random session key (stored here only as a
-- sha256 hash) in an httpOnly cookie, and a one-time emailed resume link for
-- new devices. The app reads and writes these with the service role only.

alter table if exists public.survey_respondents
  add column if not exists session_key_hash text,
  add column if not exists resume_key_hash text,
  add column if not exists resume_expires_at timestamptz;

-- Indexes only where the table exists (it is absent in some databases).
do $$
begin
  if to_regclass('public.survey_respondents') is not null then
    create index if not exists survey_respondents_session_key_idx
      on public.survey_respondents (session_key_hash)
      where session_key_hash is not null;
    create index if not exists survey_respondents_resume_key_idx
      on public.survey_respondents (resume_key_hash)
      where resume_key_hash is not null;
  end if;
end $$;

-- Keep the survey tables closed to the anon/authenticated keys, in case a
-- database that holds them missed the Dec 6 RLS migration.
do $$
declare t text;
begin
  foreach t in array array[
    'survey_tokens', 'survey_respondents',
    'survey_company_answers', 'survey_individual_answers'
  ] loop
    if to_regclass('public.' || t) is not null then
      execute format('alter table public.%I enable row level security', t);
      execute format('revoke all on public.%I from anon, authenticated', t);
    end if;
  end loop;
end $$;
