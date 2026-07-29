-- Run this once in the Supabase SQL Editor.
create table if not exists public.analytics_daily (
  day date primary key default (timezone('America/Chicago', now())::date),
  page_views integer not null default 0 check (page_views >= 0),
  resume_downloads integer not null default 0 check (resume_downloads >= 0),
  presentation_downloads integer not null default 0 check (presentation_downloads >= 0),
  scorm_launches integer not null default 0 check (scorm_launches >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.analytics_daily enable row level security;
revoke all on table public.analytics_daily from anon, authenticated;
grant select, insert, update on table public.analytics_daily to service_role;

create or replace function public.record_analytics_event(event_name text, event_day date)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if event_name not in ('page_view', 'resume_download', 'presentation_download', 'scorm_launch') then
    raise exception 'Unknown analytics event';
  end if;

  insert into public.analytics_daily (
    day, page_views, resume_downloads, presentation_downloads, scorm_launches, updated_at
  ) values (
    event_day,
    case when event_name = 'page_view' then 1 else 0 end,
    case when event_name = 'resume_download' then 1 else 0 end,
    case when event_name = 'presentation_download' then 1 else 0 end,
    case when event_name = 'scorm_launch' then 1 else 0 end,
    now()
  )
  on conflict (day) do update set
    page_views = analytics_daily.page_views + case when event_name = 'page_view' then 1 else 0 end,
    resume_downloads = analytics_daily.resume_downloads + case when event_name = 'resume_download' then 1 else 0 end,
    presentation_downloads = analytics_daily.presentation_downloads + case when event_name = 'presentation_download' then 1 else 0 end,
    scorm_launches = analytics_daily.scorm_launches + case when event_name = 'scorm_launch' then 1 else 0 end,
    updated_at = now();
end;
$$;

revoke all on function public.record_analytics_event(text, date) from public, anon, authenticated;
grant execute on function public.record_analytics_event(text, date) to service_role;
