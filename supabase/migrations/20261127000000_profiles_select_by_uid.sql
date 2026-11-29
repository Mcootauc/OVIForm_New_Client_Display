-- Key profile visibility on the auth user id instead of the JWT email claim.
-- The email match was exact/case-sensitive and inconsistent with
-- internal.current_user_hospital_v2_id(), which already uses id = auth.uid().
drop policy if exists "select own hospital mapping by email" on public.profiles;
drop policy if exists "select own profile by uid" on public.profiles;

create policy "select own profile by uid"
    on public.profiles
    for select
    to authenticated
    using (id = (select auth.uid()));
