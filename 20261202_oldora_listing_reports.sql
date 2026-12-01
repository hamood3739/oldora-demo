-- OLDORA: listing reports from signed-in users. Run once in the Supabase SQL Editor.
-- Reporters can only add reports and see their own; the owner reads all reports in Table Editor.
begin;
create table if not exists public.oldora_listing_reports (
 id bigint generated always as identity primary key,
 product_id bigint not null references public.products(id) on delete cascade,
 reporter_id uuid not null references auth.users(id) on delete cascade,
 reason text not null check (reason in ('underage','fake','prohibited','mismatch','other')),
 details text check (details is null or length(details) <= 500),
 status text not null default 'new' check (status in ('new','reviewed','dismissed')),
 created_at timestamptz not null default now(),
 constraint oldora_one_report_per_user unique (product_id, reporter_id)
);
create index if not exists oldora_listing_reports_product_idx on public.oldora_listing_reports(product_id, created_at desc);
alter table public.oldora_listing_reports enable row level security;
revoke all on public.oldora_listing_reports from anon, authenticated;
grant insert, select on public.oldora_listing_reports to authenticated;
drop policy if exists oldora_reports_insert on public.oldora_listing_reports;
create policy oldora_reports_insert on public.oldora_listing_reports for insert to authenticated
 with check (reporter_id = (select auth.uid())
  and exists (select 1 from public.products p where p.id = product_id and p.status = 'approved' and p.seller_id <> (select auth.uid())));
drop policy if exists oldora_reports_read_own on public.oldora_listing_reports;
create policy oldora_reports_read_own on public.oldora_listing_reports for select to authenticated
 using (reporter_id = (select auth.uid()));
commit;
