-- Makes YOU the admin. Run once, after you signed up on the site and confirmed your email.
-- Replace the address below with yours, then: SQL Editor > New query > paste > Run.
update public.profiles
   set status = 'approved', role = 'admin', approved_at = now()
 where email = lower('YOUR-EMAIL@example.com');

-- Check: should show one row with status approved and role admin.
select email, status, role from public.profiles where role = 'admin';
