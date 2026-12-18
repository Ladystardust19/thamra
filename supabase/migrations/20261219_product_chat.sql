create table public.product_chat (
  id bigint generated always as identity primary key,
  room text not null check (room ~ '^[a-f0-9]{64}$'),
  staff boolean not null,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
alter table public.product_chat enable row level security;
revoke all on public.product_chat from public, anon, authenticated;
grant select, insert on public.product_chat to service_role;
create index product_chat_latest on public.product_chat (room, id desc);

create view public.product_chat_inbox with (security_invoker = true) as
  select distinct on (room) room, id, staff, body, created_at
  from public.product_chat order by room, id desc;
revoke all on public.product_chat_inbox from public, anon, authenticated;
grant select on public.product_chat_inbox to service_role;
