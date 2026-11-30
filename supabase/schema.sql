create extension if not exists pgcrypto;

create table if not exists public.app_records (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  record_type text not null check (
    record_type in (
      'order',
      'product',
      'customer',
      'report',
      'transaction',
      'invoice',
      'discount',
      'conversation',
      'email',
      'setting'
    )
  ),
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists app_records_owner_type_created_idx
  on public.app_records (owner_id, record_type, created_at desc);

create or replace function public.set_app_records_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists app_records_set_updated_at on public.app_records;
create trigger app_records_set_updated_at
  before update on public.app_records
  for each row
  execute function public.set_app_records_updated_at();

alter table public.app_records enable row level security;

drop policy if exists "Users can read their own records" on public.app_records;
create policy "Users can read their own records"
  on public.app_records for select
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Users can create their own records" on public.app_records;
create policy "Users can create their own records"
  on public.app_records for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can update their own records" on public.app_records;
create policy "Users can update their own records"
  on public.app_records for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can delete their own records" on public.app_records;
create policy "Users can delete their own records"
  on public.app_records for delete
  to authenticated
  using ((select auth.uid()) = owner_id);
