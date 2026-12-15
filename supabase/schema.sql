-- 東華僑伴：資料表與權限
-- 用法：Supabase 專案 → SQL Editor → 貼上整份 → Run

-- 1. 知識庫：管理後台新增或修改的知識（內建知識在網站的 kb.js）
create table if not exists public.kb (
  id         text primary key,
  cat        text not null,
  t          text not null,
  en         text default '',
  a          text not null,
  src        text default '',
  tags       text[] default array['全體'],
  checked    date default current_date,
  deleted    boolean default false,
  updated_at timestamptz default now()
);

-- 2. 提問紀錄：做統計、知識缺口偵測
create table if not exists public.logs (
  id         uuid primary key,
  q          text not null check (char_length(q) <= 500),
  who        text,
  cat        text,
  found      boolean,
  refs       text[],
  fb         text check (fb in ('up','down')),
  resolved   boolean default false,
  created_at timestamptz default now()
);

alter table public.kb   enable row level security;
alter table public.logs enable row level security;

-- 知識庫：所有人可讀，只有登入的管理員可寫
drop policy if exists "kb read"  on public.kb;
drop policy if exists "kb write" on public.kb;
create policy "kb read"  on public.kb for select using (true);
create policy "kb write" on public.kb for all to authenticated using (true) with check (true);

-- 提問紀錄：學生（未登入）只能新增；只有管理員能讀和修改
drop policy if exists "logs insert" on public.logs;
drop policy if exists "logs admin"  on public.logs;
create policy "logs insert" on public.logs for insert to anon, authenticated
  with check (fb is null and resolved = false);
create policy "logs admin"  on public.logs for all to authenticated using (true) with check (true);

-- 學生按 👍／👎：只能改 fb 這一欄，透過這個函式
create or replace function public.set_feedback(log_id uuid, v text)
returns void language sql security definer set search_path = public as $$
  update public.logs set fb = v where id = log_id and v in ('up','down');
$$;
grant execute on function public.set_feedback(uuid, text) to anon, authenticated;

-- 新版 Supabase 不會自動開放資料表給網站使用，要手動授權（RLS 規則照樣有效）
grant usage on schema public to anon, authenticated;
grant select on public.kb to anon, authenticated;
grant insert, update, delete on public.kb to authenticated;
grant insert on public.logs to anon, authenticated;
grant select, update, delete on public.logs to authenticated;

-- 雙語知識庫：英文版內容
alter table public.kb add column if not exists aen text default '';
