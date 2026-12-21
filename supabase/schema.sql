-- IdeiaTasks: schema inicial e controle de acesso por empresa.
-- Execute no SQL Editor do projeto Supabase.

create extension if not exists pgcrypto;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null check (role in ('admin', 'client')),
  company_id uuid references public.companies(id) on delete restrict,
  created_at timestamptz not null default now(),
  constraint profile_company_role_check check (
    (role = 'admin') or (role = 'client' and company_id is not null)
  )
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title text not null,
  description text,
  status text not null default 'Pendente'
    check (status in ('Pendente', 'Em andamento', 'Concluída')),
  priority text not null default 'Média'
    check (priority in ('Baixa', 'Média', 'Alta')),
  responsible text,
  due_date date,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.task_messages (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  message text not null check (char_length(trim(message)) > 0),
  created_at timestamptz not null default now()
);

create index if not exists tasks_company_id_idx on public.tasks(company_id);
create index if not exists tasks_status_idx on public.tasks(status);
create index if not exists task_messages_task_id_created_at_idx on public.task_messages(task_id, created_at);

create or replace function public.current_user_role()
returns text language sql stable security definer set search_path = public
as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.current_user_company_id()
returns uuid language sql stable security definer set search_path = public
as $$
  select company_id from public.profiles where id = auth.uid()
$$;

alter table public.companies enable row level security;
alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.task_messages enable row level security;

drop policy if exists "Admins manage companies" on public.companies;
create policy "Admins manage companies" on public.companies
for all to authenticated
using (public.current_user_role() = 'admin')
with check (public.current_user_role() = 'admin');

drop policy if exists "Users read own profile and admins read all" on public.profiles;
create policy "Users read own profile and admins read all" on public.profiles
for select to authenticated
using (id = auth.uid() or public.current_user_role() = 'admin');

drop policy if exists "Admins manage profiles" on public.profiles;
create policy "Admins manage profiles" on public.profiles
for all to authenticated
using (public.current_user_role() = 'admin')
with check (public.current_user_role() = 'admin');

drop policy if exists "Admins read all tasks and clients read company tasks" on public.tasks;
create policy "Admins read all tasks and clients read company tasks" on public.tasks
for select to authenticated
using (
  public.current_user_role() = 'admin'
  or company_id = public.current_user_company_id()
);

drop policy if exists "Admins create tasks" on public.tasks;
create policy "Admins create tasks" on public.tasks
for insert to authenticated
with check (public.current_user_role() = 'admin');

drop policy if exists "Admins update tasks" on public.tasks;
create policy "Admins update tasks" on public.tasks
for update to authenticated
using (public.current_user_role() = 'admin')
with check (public.current_user_role() = 'admin');

drop policy if exists "Admins delete tasks" on public.tasks;
create policy "Admins delete tasks" on public.tasks
for delete to authenticated
using (public.current_user_role() = 'admin');

drop policy if exists "Task participants read task messages" on public.task_messages;
create policy "Task participants read task messages" on public.task_messages
for select to authenticated
using (
  public.current_user_role() = 'admin'
  or exists (
    select 1 from public.tasks t
    where t.id = task_id and t.company_id = public.current_user_company_id()
  )
);

drop policy if exists "Task participants send messages" on public.task_messages;
create policy "Task participants send messages" on public.task_messages
for insert to authenticated
with check (
  sender_id = auth.uid()
  and (
    public.current_user_role() = 'admin'
    or exists (
      select 1 from public.tasks t
      where t.id = task_id and t.company_id = public.current_user_company_id()
    )
  )
);

-- Importante: usuários clientes não recebem políticas de INSERT, UPDATE ou DELETE
-- na tabela tasks. Portanto, podem visualizar suas tarefas, mas não alterá-las.
