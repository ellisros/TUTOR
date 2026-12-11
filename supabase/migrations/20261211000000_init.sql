-- TUTOR initial schema.
-- Course content (catalogue, lessons, questions) lives in the repo under src/content so it can be
-- reviewed in pull requests. The database holds per-user data only. Content ids are text so they
-- stay stable across languages and deployments.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text,
  locale text not null default 'en' check (locale in ('en', 'cy')),
  created_at timestamptz not null default now()
);

create table public.user_qualifications (
  user_id uuid not null references auth.users (id) on delete cascade,
  qualification_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, qualification_id)
);

create table public.lesson_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  lesson_id text not null,
  completed_at timestamptz,
  quiz_score int,
  quiz_max int,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table public.decks (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  subject_id text,
  source text not null default 'manual' check (source in ('manual', 'paste', 'upload', 'ai')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index decks_user_idx on public.decks (user_id);

create table public.cards (
  id uuid primary key,
  deck_id uuid not null references public.decks (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  front text not null check (char_length(front) between 1 and 2000),
  back text not null check (char_length(back) between 1 and 4000),
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index cards_deck_idx on public.cards (deck_id);

-- Review state for any card: user cards (uuid as text) and built-in lesson cards ("lessonId:termId").
create table public.card_states (
  user_id uuid not null references auth.users (id) on delete cascade,
  card_id text not null,
  level int not null check (level between 0 and 5),
  due_at timestamptz not null,
  reviews int not null default 0,
  lapses int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);
create index card_states_due_idx on public.card_states (user_id, due_at);

create table public.test_attempts (
  id uuid primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  assessment_id text not null,
  timed boolean not null,
  started_at timestamptz not null,
  finished_at timestamptz not null,
  score int not null,
  max_score int not null,
  -- { topicId: { score, max } }
  by_topic jsonb not null default '{}'::jsonb,
  -- { questionId: answer }
  answers jsonb not null default '{}'::jsonb
);
create index test_attempts_user_idx on public.test_attempts (user_id, finished_at desc);

-- Row level security: every table is private to its owner.
alter table public.profiles enable row level security;
alter table public.user_qualifications enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.decks enable row level security;
alter table public.cards enable row level security;
alter table public.card_states enable row level security;
alter table public.test_attempts enable row level security;

create policy "own profile" on public.profiles for all
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
create policy "own rows" on public.user_qualifications for all
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows" on public.lesson_progress for all
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows" on public.decks for all
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows" on public.cards for all
  using ((select auth.uid()) = user_id)
  with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.decks d where d.id = deck_id and d.user_id = (select auth.uid()))
  );
create policy "own rows" on public.card_states for all
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows" on public.test_attempts for all
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Create a profile row when someone signs up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
