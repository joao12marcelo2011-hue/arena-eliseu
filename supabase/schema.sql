-- =====================================================================
-- Arena Eliseu v8.0 — Schema Supabase (PostgreSQL + Auth + RLS)
-- =====================================================================

create extension if not exists pgcrypto;

-- 1. Perfis de usuários
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  display_name text not null check (char_length(trim(display_name)) between 2 and 60),
  church_area text not null default 'IEADPE Área 19',
  role text not null default 'student' check (role in ('student', 'admin')),
  daily_goal int not null default 10 check (daily_goal in (5, 10, 15, 20)),
  login_count int not null default 0,
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Progresso completo sincronizado (backup na nuvem + resumo para ranking)
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  schema_version int not null default 8,
  xp int not null default 0 check (xp >= 0),
  level int not null default 1 check (level >= 1),
  hits int not null default 0 check (hits >= 0),
  attempts int not null default 0 check (attempts >= 0),
  best_streak int not null default 0 check (best_streak >= 0),
  read_chapters_count int not null default 0 check (read_chapters_count >= 0),
  readiness int not null default 0 check (readiness between 0 and 100),
  state_json jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- 3. Registro de acessos / pessoas que logaram no site
create table if not exists public.login_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  email text not null,
  event_type text not null check (event_type in ('signup', 'login', 'session_resume', 'logout')),
  device_label text,
  user_agent text,
  created_at timestamptz not null default now()
);

create index if not exists idx_login_events_user_date
  on public.login_events (user_id, created_at desc);
create index if not exists idx_login_events_created_at
  on public.login_events (created_at desc);
create index if not exists idx_user_progress_ranking
  on public.user_progress (xp desc, readiness desc);

-- 4. Função auxiliar segura para checar admin
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- 5. Impede escalação de privilégio (usuário comum não pode virar admin via API)
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role
     and auth.role() = 'authenticated'
     and not public.is_admin() then
    raise exception 'Sem permissão para alterar o nível de acesso.';
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_role on public.profiles;
create trigger trg_protect_profile_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

-- 6. Cria perfil e progresso automaticamente ao cadastrar em auth.users
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_area text;
begin
  v_name := coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), split_part(new.email, '@', 1));
  v_name := left(v_name, 60);
  v_area := coalesce(nullif(trim(new.raw_user_meta_data ->> 'church_area'), ''), 'IEADPE Área 19');
  v_area := left(v_area, 60);

  insert into public.profiles (id, email, display_name, church_area)
  values (new.id, lower(new.email), v_name, v_area)
  on conflict (id) do nothing;

  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 7. RPC para registrar login com e-mail verificado do auth.users (sem spoofing)
create or replace function public.record_login_event(
  p_event_type text,
  p_device_label text default null,
  p_user_agent text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
begin
  if v_uid is null then
    raise exception 'Usuário não autenticado.';
  end if;
  if p_event_type not in ('signup', 'login', 'session_resume', 'logout') then
    raise exception 'Tipo de evento inválido.';
  end if;

  select lower(email) into v_email from auth.users where id = v_uid;

  insert into public.login_events (user_id, email, event_type, device_label, user_agent)
  values (
    v_uid,
    coalesce(v_email, ''),
    p_event_type,
    left(coalesce(p_device_label, 'Navegador'), 80),
    left(coalesce(p_user_agent, ''), 240)
  );

  if p_event_type in ('login', 'signup') then
    update public.profiles
    set login_count = login_count + 1,
        last_login_at = now(),
        updated_at = now()
    where id = v_uid;
  end if;
end;
$$;

-- 8. RPC de ranking (não expõe e-mail de outros estudantes)
create or replace function public.get_leaderboard(p_limit int default 25)
returns table (
  user_id uuid,
  display_name text,
  church_area text,
  xp int,
  level int,
  hits int,
  attempts int,
  readiness int,
  best_streak int
)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.id,
    p.display_name,
    p.church_area,
    coalesce(up.xp, 0),
    coalesce(up.level, 1),
    coalesce(up.hits, 0),
    coalesce(up.attempts, 0),
    coalesce(up.readiness, 0),
    coalesce(up.best_streak, 0)
  from public.profiles p
  left join public.user_progress up on up.user_id = p.id
  order by coalesce(up.xp, 0) desc, coalesce(up.readiness, 0) desc, p.created_at asc
  limit least(greatest(p_limit, 1), 100);
$$;

-- 9. RPC exclusiva do Admin: lista quem se cadastrou/logou e progresso
create or replace function public.admin_list_users()
returns table (
  user_id uuid,
  display_name text,
  email text,
  church_area text,
  role text,
  login_count int,
  last_login_at timestamptz,
  created_at timestamptz,
  xp int,
  level int,
  readiness int,
  hits int,
  attempts int
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'Acesso restrito ao administrador.';
  end if;

  return query
  select
    p.id,
    p.display_name,
    p.email,
    p.church_area,
    p.role,
    p.login_count,
    p.last_login_at,
    p.created_at,
    coalesce(up.xp, 0),
    coalesce(up.level, 1),
    coalesce(up.readiness, 0),
    coalesce(up.hits, 0),
    coalesce(up.attempts, 0)
  from public.profiles p
  left join public.user_progress up on up.user_id = p.id
  order by p.last_login_at desc nulls last, p.created_at desc;
end;
$$;

-- 10. Row Level Security (obrigatório em todas as tabelas!)
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.login_events enable row level security;

-- Policies: profiles
drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Policies: user_progress
drop policy if exists "progress_select_own_or_admin" on public.user_progress;
create policy "progress_select_own_or_admin"
  on public.user_progress for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "progress_insert_own" on public.user_progress;
create policy "progress_insert_own"
  on public.user_progress for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "progress_update_own" on public.user_progress;
create policy "progress_update_own"
  on public.user_progress for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Policies: login_events
drop policy if exists "logins_select_own_or_admin" on public.login_events;
create policy "logins_select_own_or_admin"
  on public.login_events for select
  to authenticated
  using (auth.uid() = user_id or public.is_admin());

drop policy if exists "logins_insert_own" on public.login_events;
create policy "logins_insert_own"
  on public.login_events for insert
  to authenticated
  with check (auth.uid() = user_id);

-- Permissões de execução das RPCs
revoke all on function public.is_admin() from public;
revoke all on function public.record_login_event(text, text, text) from public;
revoke all on function public.get_leaderboard(int) from public;
revoke all on function public.admin_list_users() from public;

grant execute on function public.is_admin() to authenticated;
grant execute on function public.record_login_event(text, text, text) to authenticated;
grant execute on function public.get_leaderboard(int) to authenticated;
grant execute on function public.admin_list_users() to authenticated;

-- Depois de criar SUA conta pelo site, rode este comando com seu e-mail para virar admin:
-- update public.profiles set role = 'admin' where email = 'seu-email@exemplo.com';
