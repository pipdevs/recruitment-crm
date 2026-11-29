-- Organisation billing columns are written by the Stripe webhook only.
--
-- authenticated had table-wide UPDATE on organisations, and the "Admins can update their
-- organisation" policy only checks that the row is the admin's own org. So any admin could
-- set plan = 'growth' (and billing_period_end, stripe_*) through the REST API without
-- paying. Rehearsed on prod: the Code Compass admin could do exactly that.
--
-- Same pattern as profiles (UPDATE granted on full_name and onboarding_completed only):
-- signed-in users may update the name; plan and the stripe_* / billing columns are left to
-- the webhook, which uses the service role. The app never updates organisations itself.

revoke update on public.organisations from authenticated;
grant update (name) on public.organisations to authenticated;
