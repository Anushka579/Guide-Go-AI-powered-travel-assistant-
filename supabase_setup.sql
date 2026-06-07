-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Create a table for public profiles if you want to store extra user data
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  username text unique,
  full_name text,
  avatar_url text,
  website text,

  constraint username_length check (char_length(username) >= 3)
);

-- Set up Row Level Security (RLS)
-- See https://supabase.com/docs/guides/auth/row-level-security for more details.
alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check ((select auth.uid()) = id);

create policy "Users can update own profile." on public.profiles
  for update using ((select auth.uid()) = id);

-- This trigger automatically creates a profile entry when a new user signs up via Supabase Auth.
-- Use this if you want to keep 'profiles' in sync with 'auth.users'
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Create chatbot_conversations table
create table if not exists public.chatbot_conversations (
    id uuid default uuid_generate_v4() primary key,
    session_id text not null,
    user_message text not null,
    bot_response text not null,
    destination_id text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    user_id uuid references auth.users(id)
);

-- RLS for chatbot_conversations
alter table public.chatbot_conversations enable row level security;

create policy "Users can view their own conversations" on public.chatbot_conversations
  for select using (auth.uid() = user_id);

create policy "Users can insert their own conversations" on public.chatbot_conversations
  for insert with check (auth.uid() = user_id);
