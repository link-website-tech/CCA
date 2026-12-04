-- Bảng lưu hồ sơ và tiến độ học tập của người dùng
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Học viên mới',
  streak integer not null default 0,
  last_study_date date,
  gems integer not null default 0,
  completed_lessons integer[] not null default '{}',
  passed_tasks integer[] not null default '{}',
  updated_at timestamptz not null default now()
);

-- Bảng lưu lịch sử nhận Gems để ngăn chặn nhận thưởng lặp lại
create table if not exists public.reward_logs (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  reward_key text not null,
  gems_earned integer not null,
  created_at timestamptz not null default now(),
  unique (user_id, reward_key)
);

-- Bật Row Level Security (RLS)
alter table public.user_progress enable row level security;
alter table public.reward_logs enable row level security;

-- Chính sách: Người dùng chỉ được xem và cập nhật dữ liệu của chính mình
create policy "Xem tien do ca nhan"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "Tao tien do ca nhan"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "Cap nhat ten hien thi"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Xem lich su thuong"
  on public.reward_logs for select
  using (auth.uid() = user_id);

-- Tự động tạo bản ghi tiến độ khi có tài khoản mới đăng ký
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.user_progress (user_id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1), 'Học viên')
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Hàm RPC xử lý hoàn thành bài học, cập nhật Streak theo ngày thực tế và cộng Gems an toàn
create or replace function public.complete_lesson_and_reward(
  p_lesson_id integer,
  p_gems_reward integer default 10
)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_row public.user_progress%rowtype;
  v_new_streak integer;
  v_new_gems integer;
  v_new_lessons integer[];
  v_reward_key text := 'lesson_' || p_lesson_id::text;
  v_inserted integer := 0;
begin
  if v_uid is null then
    raise exception 'Chua dang nhap';
  end if;

  if p_lesson_id < 1 or p_lesson_id > 60 then
    raise exception 'Ma bai hoc khong hop le';
  end if;

  insert into public.user_progress (user_id)
  values (v_uid)
  on conflict (user_id) do nothing;

  select * into v_row from public.user_progress where user_id = v_uid for update;

  -- Tính Streak theo ngày thực tế (múi giờ Việt Nam)
  if v_row.last_study_date is null then
    v_new_streak := 1;
  elsif v_row.last_study_date = v_today then
    v_new_streak := v_row.streak;
  elsif v_row.last_study_date = (v_today - 1) then
    v_new_streak := v_row.streak + 1;
  else
    v_new_streak := 1;
  end if;

  -- Ghi nhận phần thưởng nếu chưa từng nhận cho bài học này
  insert into public.reward_logs (user_id, reward_key, gems_earned)
  values (v_uid, v_reward_key, p_gems_reward)
  on conflict (user_id, reward_key) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted > 0 then
    v_new_gems := v_row.gems + p_gems_reward;
  else
    v_new_gems := v_row.gems;
  end if;

  if not (p_lesson_id = any(v_row.completed_lessons)) then
    v_new_lessons := array_append(v_row.completed_lessons, p_lesson_id);
  else
    v_new_lessons := v_row.completed_lessons;
  end if;

  update public.user_progress
  set
    streak = v_new_streak,
    last_study_date = v_today,
    gems = v_new_gems,
    completed_lessons = v_new_lessons,
    updated_at = now()
  where user_id = v_uid;

  return jsonb_build_object(
    'streak', v_new_streak,
    'gems', v_new_gems,
    'completed_lessons', v_new_lessons,
    'gems_added', case when v_inserted > 0 then p_gems_reward else 0 end
  );
end;
$$;

-- Hàm RPC ghi nhận vượt qua bài kiểm tra Task (1 đến 4)
create or replace function public.complete_task_exam(
  p_task_id integer,
  p_gems_reward integer default 50
)
returns jsonb
language plpgsql
security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_today date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_row public.user_progress%rowtype;
  v_new_streak integer;
  v_new_gems integer;
  v_new_tasks integer[];
  v_reward_key text := 'task_exam_' || p_task_id::text;
  v_inserted integer := 0;
begin
  if v_uid is null then
    raise exception 'Chua dang nhap';
  end if;

  if p_task_id < 1 or p_task_id > 4 then
    raise exception 'Ma Task khong hop le';
  end if;

  select * into v_row from public.user_progress where user_id = v_uid for update;

  if v_row.last_study_date is null then
    v_new_streak := 1;
  elsif v_row.last_study_date = v_today then
    v_new_streak := v_row.streak;
  elsif v_row.last_study_date = (v_today - 1) then
    v_new_streak := v_row.streak + 1;
  else
    v_new_streak := 1;
  end if;

  insert into public.reward_logs (user_id, reward_key, gems_earned)
  values (v_uid, v_reward_key, p_gems_reward)
  on conflict (user_id, reward_key) do nothing;

  get diagnostics v_inserted = row_count;

  if v_inserted > 0 then
    v_new_gems := v_row.gems + p_gems_reward;
  else
    v_new_gems := v_row.gems;
  end if;

  if not (p_task_id = any(v_row.passed_tasks)) then
    v_new_tasks := array_append(v_row.passed_tasks, p_task_id);
  else
    v_new_tasks := v_row.passed_tasks;
  end if;

  update public.user_progress
  set
    streak = v_new_streak,
    last_study_date = v_today,
    gems = v_new_gems,
    passed_tasks = v_new_tasks,
    updated_at = now()
  where user_id = v_uid;

  return jsonb_build_object(
    'streak', v_new_streak,
    'gems', v_new_gems,
    'passed_tasks', v_new_tasks,
    'gems_added', case when v_inserted > 0 then p_gems_reward else 0 end
  );
end;
$$;