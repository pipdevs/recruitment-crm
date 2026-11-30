-- Seat limit on joining: an org over its limit (e.g. after a downgrade) takes no new members.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_token   uuid;
  v_org_id  uuid;
  v_role    text;
  v_email   text;
  v_expires timestamptz;
  v_plan    text;
  v_limit   int;
begin
  v_token := nullif(new.raw_user_meta_data->>'invite_token', '')::uuid;

  if v_token is null then
    -- Founder signup: new organisation, first user is its Admin.
    insert into public.organisations (name, plan)
    values (coalesce(new.raw_user_meta_data->>'org_name', 'My Organisation'), 'free')
    returning id into v_org_id;
    v_role := 'Admin';
  else
    -- Invited signup: org and role come from the invite, never from the client.
    select i.organisation_id, i.role, i.email, i.expires_at
      into v_org_id, v_role, v_email, v_expires
      from public.invites i
     where i.token = v_token
       and not i.accepted;

    if v_org_id is null then
      raise exception 'This invite is invalid or has already been used';
    end if;

    if v_expires is not null and v_expires <= now() then
      raise exception 'This invite has expired';
    end if;

    if lower(v_email) <> lower(new.email) then
      raise exception 'This invite was issued to a different email address';
    end if;

    -- Seat limit: an org over its limit (e.g. after a downgrade) takes no new members.
    select plan into v_plan from public.organisations where id = v_org_id;
    v_limit := public.seat_limit(v_plan);
    if v_limit is null then
      raise exception 'Unknown plan %', v_plan;
    end if;
    if (select count(*) from public.profiles where organisation_id = v_org_id) >= v_limit then
      raise exception 'This organisation has no free seats. Ask an admin to upgrade the plan.';
    end if;

    update public.invites set accepted = true where token = v_token;
  end if;

  insert into public.profiles (id, full_name, role, organisation_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', 'New User'),
    v_role,
    v_org_id
  );

  return new;
end;
$$;
