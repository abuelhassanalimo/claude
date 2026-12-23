-- حائط المباركات: شغّلي الملف مرة واحدة في قاعدة Postgres على Supabase جديدة خاصة ببُشرى.
-- لا أحد يقرأ الجداول مباشرة. كل شيء يمر عبر الدوال التالية فقط.
create table if not exists public.walls (
  slug text primary key check (slug ~ '^[a-z0-9-]{3,40}$'),
  owner_key uuid not null default gen_random_uuid(),
  is_open boolean not null default true,
  created_at timestamptz not null default now()
);
create table if not exists public.wishes (
  id bigint generated always as identity primary key,
  slug text not null references public.walls(slug) on delete cascade,
  name text not null check (char_length(name) between 1 and 60),
  message text not null check (char_length(message) between 1 and 300),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists wishes_slug_idx on public.wishes (slug, id desc);
alter table public.walls enable row level security;
alter table public.wishes enable row level security;
revoke all on public.walls, public.wishes from public, anon, authenticated;

create or replace function public.list_wishes(p_slug text)
returns table (name text, message text) language sql stable security definer set search_path = '' as $$
  select w.name, w.message from public.wishes w where w.slug = p_slug and not w.hidden order by w.id desc limit 200;
$$;

create or replace function public.add_wish(p_slug text, p_name text, p_message text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  perform 1 from public.walls where slug = p_slug and is_open for update;
  if not found then raise exception 'closed'; end if;
  if (p_name || ' ' || p_message) ~* '(https?:|www\.|\.com|\.net|[0-9٠-٩]{7,})' then raise exception 'link'; end if;
  if (select count(*) from public.wishes where slug = p_slug and created_at > now() - interval '1 minute') >= 20
     or (select count(*) from public.wishes where slug = p_slug) >= 2000 then raise exception 'slow'; end if;
  insert into public.wishes (slug, name, message) values (p_slug, trim(p_name), trim(p_message));
end $$;

-- صاحب الدعوة فقط، بالمفتاح السري الموجود في رابطه
create or replace function public.owner_wishes(p_slug text, p_key uuid)
returns table (id bigint, name text, message text, hidden boolean) language sql stable security definer set search_path = '' as $$
  select w.id, w.name, w.message, w.hidden from public.wishes w join public.walls l using (slug)
  where l.slug = p_slug and l.owner_key = p_key order by w.id desc;
$$;
create or replace function public.owner_hide(p_slug text, p_key uuid, p_id bigint, p_hidden boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update public.wishes w set hidden = p_hidden from public.walls l
  where w.id = p_id and w.slug = p_slug and l.slug = p_slug and l.owner_key = p_key;
  if not found then raise exception 'denied'; end if;
end $$;

revoke all on function public.list_wishes(text), public.add_wish(text, text, text), public.owner_wishes(text, uuid), public.owner_hide(text, uuid, bigint, boolean) from public;
grant execute on function public.list_wishes(text), public.add_wish(text, text, text), public.owner_wishes(text, uuid), public.owner_hide(text, uuid, bigint, boolean) to anon, authenticated;

-- لكل عميل اشترى الحائط: insert into public.walls (slug) values ('omar-salma') returning owner_key;
-- رابطه للإدارة: wishes.html?c=omar-salma#المفتاح
