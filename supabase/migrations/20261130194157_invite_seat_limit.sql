-- Seat limits, enforced in the database so the browser can't bypass them.
-- A seat is a member (profile) or a pending invite (not accepted, not expired).

create function public.seat_limit(p_plan text) returns int
language sql immutable as $$
  select case p_plan when 'free' then 1 when 'pro' then 5 when 'growth' then 15 end
$$;

create function public.enforce_invite_seat_limit() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  v_plan  text;
  v_limit int;
  v_used  int;
begin
  select plan into v_plan from organisations where id = new.organisation_id;
  v_limit := seat_limit(v_plan);
  if v_limit is null then
    raise exception 'Unknown plan %', v_plan;
  end if;

  select (select count(*) from profiles where organisation_id = new.organisation_id)
       + (select count(*) from invites
           where organisation_id = new.organisation_id
             and not accepted
             and (expires_at is null or expires_at > now()))
    into v_used;

  if v_used >= v_limit then
    raise exception 'Your plan allows % users. Upgrade to add more.', v_limit;
  end if;
  return new;
end;
$$;

create trigger enforce_invite_seat_limit
  before insert on public.invites
  for each row execute function public.enforce_invite_seat_limit();
