-- Run in Supabase SQL editor
create extension if not exists "uuid-ossp";

create table if not exists businesses (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  registration_number text,
  vat_vendor boolean not null default false,
  vat_number text,
  contact_email text,
  contact_phone text,
  logo_url text,
  created_at timestamptz default now()
);

create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null
);

create table if not exists receipts (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  file_path text not null,
  supplier_name text not null,
  expense_date date not null,
  total_amount numeric(12,2) not null,
  vat_amount numeric(12,2) not null,
  ocr_text text not null,
  reviewed boolean not null default true,
  created_at timestamptz default now()
);

create table if not exists expenses (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  receipt_id uuid references receipts(id) on delete set null,
  category text not null,
  supplier text not null,
  expense_date date not null,
  amount numeric(12,2) not null,
  vat_amount numeric(12,2) not null,
  notes text,
  created_at timestamptz default now()
);

create table if not exists income (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_name text not null,
  sale_date date not null,
  amount numeric(12,2) not null,
  description text,
  created_at timestamptz default now()
);

create table if not exists clients (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  address text,
  created_at timestamptz default now()
);

create table if not exists invoices (
  id uuid primary key default uuid_generate_v4(),
  business_id uuid not null references businesses(id) on delete cascade,
  client_id uuid not null references clients(id) on delete cascade,
  invoice_number text not null,
  issue_date date not null,
  due_date date not null,
  subtotal numeric(12,2) not null,
  vat_amount numeric(12,2) not null,
  total numeric(12,2) not null,
  status text not null check (status in ('paid','unpaid')),
  created_at timestamptz default now()
);

create table if not exists invoice_items (
  id uuid primary key default uuid_generate_v4(),
  invoice_id uuid not null references invoices(id) on delete cascade,
  description text not null,
  quantity integer not null,
  unit_price numeric(12,2) not null,
  line_total numeric(12,2) not null
);

alter table businesses enable row level security;
alter table categories enable row level security;
alter table receipts enable row level security;
alter table expenses enable row level security;
alter table income enable row level security;
alter table clients enable row level security;
alter table invoices enable row level security;
alter table invoice_items enable row level security;

create policy "business owner can manage businesses"
on businesses for all
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

create policy "business owner can manage child rows"
on receipts for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "expense access"
on expenses for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "income access"
on income for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "category access"
on categories for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "client access"
on clients for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "invoice access"
on invoices for all
using (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()))
with check (exists (select 1 from businesses b where b.id = business_id and b.owner_id = auth.uid()));

create policy "invoice items access"
on invoice_items for all
using (exists (select 1 from invoices i join businesses b on b.id = i.business_id where i.id = invoice_id and b.owner_id = auth.uid()))
with check (exists (select 1 from invoices i join businesses b on b.id = i.business_id where i.id = invoice_id and b.owner_id = auth.uid()));
