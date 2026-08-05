-- ASCENDANCY — initial schema
--
-- Apply with the Supabase CLI (`supabase db push`) or paste into the SQL editor.
-- Everything is behind row level security: the site is readable by anyone, but
-- writes always belong to the authenticated author.

create type access_tier as enum ('citizen', 'ascended', 'custodian');

-- ---------------------------------------------------------------- profiles

create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  handle      text unique not null check (char_length(handle) between 2 and 24),
  tier        access_tier not null default 'citizen',
  created_at  timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles are public"
  on public.profiles for select using (true);

create policy "own profile insert"
  on public.profiles for insert with check (auth.uid() = id);

-- deliberately excludes `tier`: upgrades are applied by the billing webhook
-- with the service role, never by the client.
create policy "own profile update"
  on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

-- ------------------------------------------------------------------ builds

create table public.builds (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles(id) on delete cascade,
  title       text not null check (char_length(title) between 1 and 80),
  summary     text check (char_length(summary) <= 600),
  draft       jsonb not null,
  patch       text not null default '4.4',
  is_private  boolean not null default false,
  upvotes     integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index builds_author_idx on public.builds (author_id, created_at desc);
create index builds_public_idx on public.builds (created_at desc) where not is_private;

alter table public.builds enable row level security;

create policy "public builds are readable"
  on public.builds for select
  using (not is_private or auth.uid() = author_id);

create policy "authors insert own builds"
  on public.builds for insert with check (auth.uid() = author_id);

create policy "authors update own builds"
  on public.builds for update using (auth.uid() = author_id);

create policy "authors delete own builds"
  on public.builds for delete using (auth.uid() = author_id);

-- Enforces the freemium storage limit server-side so a crafted request cannot
-- bypass the UI. Private builds are an Ascended feature for the same reason.
create or replace function public.enforce_build_limits()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  author_tier access_tier;
  owned integer;
begin
  select tier into author_tier from public.profiles where id = new.author_id;

  if author_tier = 'citizen' then
    if new.is_private then
      raise exception 'Private builds require the Ascended tier';
    end if;

    select count(*) into owned from public.builds where author_id = new.author_id;
    if tg_op = 'INSERT' and owned >= 3 then
      raise exception 'Citizen tier is limited to 3 saved builds';
    end if;
  end if;

  new.updated_at := now();
  return new;
end;
$$;

create trigger builds_enforce_limits
  before insert or update on public.builds
  for each row execute function public.enforce_build_limits();

-- ------------------------------------------------------------------- posts

create table public.posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles(id) on delete cascade,
  channel     text not null check (channel in ('meta','builds','roleplay','mods','multiplayer','hilfe')),
  title       text not null check (char_length(title) between 3 and 140),
  body        text not null check (char_length(body) between 1 and 8000),
  pinned      boolean not null default false,
  upvotes     integer not null default 0,
  reply_count integer not null default 0,
  created_at  timestamptz not null default now()
);

create index posts_channel_idx on public.posts (channel, created_at desc);

alter table public.posts enable row level security;

create policy "posts are public"
  on public.posts for select using (true);

create policy "members write posts"
  on public.posts for insert with check (auth.uid() = author_id);

create policy "authors edit own posts"
  on public.posts for update using (auth.uid() = author_id);

create policy "authors delete own posts"
  on public.posts for delete using (auth.uid() = author_id);

-- ----------------------------------------------------------------- replies

create table public.replies (
  id         uuid primary key default gen_random_uuid(),
  post_id    uuid not null references public.posts(id) on delete cascade,
  author_id  uuid not null references public.profiles(id) on delete cascade,
  body       text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index replies_post_idx on public.replies (post_id, created_at);

alter table public.replies enable row level security;

create policy "replies are public"
  on public.replies for select using (true);

create policy "members write replies"
  on public.replies for insert with check (auth.uid() = author_id);

create policy "authors delete own replies"
  on public.replies for delete using (auth.uid() = author_id);

-- keeps posts.reply_count honest without a client round-trip
create or replace function public.sync_reply_count()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    update public.posts set reply_count = reply_count + 1 where id = new.post_id;
  elsif tg_op = 'DELETE' then
    update public.posts set reply_count = greatest(0, reply_count - 1) where id = old.post_id;
  end if;
  return null;
end;
$$;

create trigger replies_sync_count
  after insert or delete on public.replies
  for each row execute function public.sync_reply_count();

-- ------------------------------------------------------------------- votes

create table public.votes (
  subject_type text not null check (subject_type in ('build','post','codex')),
  subject_id   text not null,
  voter_id     uuid not null references public.profiles(id) on delete cascade,
  created_at   timestamptz not null default now(),
  primary key (subject_type, subject_id, voter_id)
);

alter table public.votes enable row level security;

create policy "votes are public"
  on public.votes for select using (true);

create policy "members vote once"
  on public.votes for insert with check (auth.uid() = voter_id);

create policy "members retract own vote"
  on public.votes for delete using (auth.uid() = voter_id);

-- ------------------------------------------------------- codex tier ratings

create table public.codex_ratings (
  entry_id   text not null,
  voter_id   uuid not null references public.profiles(id) on delete cascade,
  tier       text not null check (tier in ('S','A','B','C')),
  rationale  text check (char_length(rationale) <= 1000),
  patch      text not null,
  created_at timestamptz not null default now(),
  primary key (entry_id, voter_id, patch)
);

alter table public.codex_ratings enable row level security;

create policy "ratings are public"
  on public.codex_ratings for select using (true);

create policy "members rate"
  on public.codex_ratings for insert with check (auth.uid() = voter_id);

create policy "members change own rating"
  on public.codex_ratings for update using (auth.uid() = voter_id);

-- --------------------------------------------------------- profile bootstrap

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, handle)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'handle',
      'kommandant_' || substr(new.id::text, 1, 8)
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
