-- Company creator FK + database access lockdown.
--
-- 1. companies.created_by referenced auth.users(id) with no delete action, so deleting a
--    user (remove_member / leave_organisation) failed for anyone who had created a company
--    (732 imported companies were created by George's Red Glade profile). It now matches
--    every other created_by: references profiles(id), set null on delete. The auth.uid()
--    default stays, so new companies still record their creator.
--
-- 2. Every RLS policy in public is for `authenticated` only, and the signed-out pages
--    (signup, login, accept invite) only call get_invite. So anon loses all table access,
--    and the account functions are callable by signed-in users only.
--    handle_new_user is a trigger on auth.users: triggers don't check EXECUTE, so it gets
--    no grant at all. get_invite stays anon-executable (accept-invite page, signed out).

-- 1. Company creator
alter table public.companies drop constraint companies_created_by_fkey;
alter table public.companies alter column created_by drop not null;
alter table public.companies
  add constraint companies_created_by_fkey
  foreign key (created_by) references public.profiles(id) on delete set null;

-- 2a. Functions: signed-in users only
revoke execute on function public.set_member_role(uuid, text)   from public, anon;
revoke execute on function public.remove_member(uuid)           from public, anon;
revoke execute on function public.leave_organisation()          from public, anon;
revoke execute on function public.get_user_organisation_id()    from public, anon;
revoke execute on function public.handle_new_user()             from public, anon;

grant execute on function public.set_member_role(uuid, text)    to authenticated;
grant execute on function public.remove_member(uuid)            to authenticated;
grant execute on function public.leave_organisation()           to authenticated;
grant execute on function public.get_user_organisation_id()     to authenticated;

-- 2b. Tables: no anon access, now or for tables created later
revoke all on all tables in schema public from anon;
alter default privileges for role postgres in schema public revoke all on tables from anon;
