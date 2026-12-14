-- 在 Supabase 项目的 SQL Editor 里整段粘贴运行，建「饮食记录」表
create table if not exists food_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  kcal int,
  protein int,
  carbs int,
  fat int,
  fiber int,
  eaten_at date not null default current_date,
  created_at timestamptz not null default now()
);

-- 开启行级安全：每个用户只能读写自己的记录
alter table food_records enable row level security;

create policy "read own records"
  on food_records for select using (auth.uid() = user_id);

create policy "insert own records"
  on food_records for insert with check (auth.uid() = user_id);

create policy "delete own records"
  on food_records for delete using (auth.uid() = user_id);
