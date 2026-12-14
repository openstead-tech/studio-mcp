-- Run in a disposable local Studio project. The sample row is public test data.
begin;
create table public.openstead_connect_sdk_probe (
  id integer primary key,
  marker text not null
);
alter table public.openstead_connect_sdk_probe enable row level security;
grant select on public.openstead_connect_sdk_probe to anon;
create policy sdk_probe_select on public.openstead_connect_sdk_probe
  for select to anon using (true);
insert into public.openstead_connect_sdk_probe values (27, 'studio-sdk-isolated');
notify pgrst, 'reload schema';
commit;
