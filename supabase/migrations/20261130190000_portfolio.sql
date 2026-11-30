create table public.portfolio_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.portfolio_admins enable row level security;
revoke all on public.portfolio_admins from anon, authenticated;
grant select on public.portfolio_admins to authenticated;
create policy "Read own admin access" on public.portfolio_admins for select to authenticated
  using (user_id=(select auth.uid()));

create table public.portfolio_projects (
  slug text primary key check (slug~'^[a-z0-9]+(-[a-z0-9]+)*$' and length(slug)<=100),
  name text not null check (length(btrim(name)) between 1 and 160),
  url text not null check (url~'^https://' and length(url)<=500),
  segment text not null default '',
  categories text[] not null default '{}' check (cardinality(categories)<=12),
  description text not null default '' check (length(description)<=600),
  concept text not null default '' check (length(concept)<=10000),
  identity text not null default '' check (length(identity)<=5000),
  features text[] not null default '{}' check (cardinality(features)<=25),
  kind text not null default 'unspecified' check (kind in ('demo','client','unspecified')),
  featured boolean not null default false,
  published boolean not null default false,
  archived boolean not null default false,
  position integer not null default 0,
  embeddable boolean not null default false,
  media jsonb not null default '{}'::jsonb check (jsonb_typeof(media)='object'),
  media_paths jsonb not null default '{}'::jsonb check (jsonb_typeof(media_paths)='object'),
  availability text not null default 'unavailable' check (availability in ('captured','protected','unavailable'))
);
create index portfolio_order on public.portfolio_projects (position, name) where published and not archived;
alter table public.portfolio_projects enable row level security;
revoke all on public.portfolio_projects from anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant insert, update, delete on public.portfolio_projects to authenticated;
create policy "Read released projects" on public.portfolio_projects for select to anon, authenticated
  using (published and not archived);
create policy "Manage projects as an administrator" on public.portfolio_projects for all to authenticated
  using (exists(select 1 from public.portfolio_admins where user_id=(select auth.uid())))
  with check (exists(select 1 from public.portfolio_admins where user_id=(select auth.uid())));

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('portfolio-media','portfolio-media',false,26214400,array['image/webp','image/avif','image/jpeg','image/png','video/mp4','video/webm']);
create policy "Read images of released projects" on storage.objects for select to anon, authenticated
  using (bucket_id='portfolio-media' and exists (
    select 1 from public.portfolio_projects p
    where p.published and not p.archived
    and objects.name in (p.media_paths->>'desktop',p.media_paths->>'mobile',p.media_paths->>'full',p.media_paths->>'video')
  ));
create policy "Read all portfolio media as an administrator" on storage.objects for select to authenticated
  using (bucket_id='portfolio-media' and exists(select 1 from public.portfolio_admins where user_id=(select auth.uid())));
create policy "Upload portfolio media as an administrator" on storage.objects for insert to authenticated
  with check (bucket_id='portfolio-media' and exists(select 1 from public.portfolio_admins where user_id=(select auth.uid())));
create policy "Remove unused portfolio media as an administrator" on storage.objects for delete to authenticated
  using (bucket_id='portfolio-media' and exists(select 1 from public.portfolio_admins where user_id=(select auth.uid()))
    and not exists(select 1 from public.portfolio_projects p where objects.name in (p.media_paths->>'desktop',p.media_paths->>'mobile',p.media_paths->>'full',p.media_paths->>'video')));

create table public.portfolio_clicks (
  id bigint generated always as identity primary key,
  project_slug text not null references public.portfolio_projects(slug) on delete cascade on update cascade,
  event text not null check (event in ('visit','preview','inquiry')),
  occurred_at timestamptz not null default now()
);
create index portfolio_clicks_slug on public.portfolio_clicks (project_slug);
create index portfolio_clicks_timestamp on public.portfolio_clicks (occurred_at);
alter table public.portfolio_clicks enable row level security;
revoke all on public.portfolio_clicks from anon, authenticated;
grant insert (project_slug,event) on public.portfolio_clicks to anon, authenticated;
grant select on public.portfolio_clicks to authenticated;
create policy "Record anonymous clicks on released projects" on public.portfolio_clicks for insert to anon, authenticated
  with check (exists (select 1 from public.portfolio_projects p where p.slug=project_slug and p.published and not p.archived));
create policy "Read click counts as an administrator" on public.portfolio_clicks for select to authenticated
  using (exists(select 1 from public.portfolio_admins where user_id=(select auth.uid())));
create function public.portfolio_click_totals()
returns table (project_slug text,event text,total bigint)
language sql stable security invoker set search_path = ''
as $$
  select c.project_slug,c.event,count(*) from public.portfolio_clicks c
  where c.occurred_at >= current_timestamp - interval '30 days'
  group by c.project_slug,c.event;
$$;
revoke all on function public.portfolio_click_totals() from public,anon;
grant execute on function public.portfolio_click_totals() to authenticated;
