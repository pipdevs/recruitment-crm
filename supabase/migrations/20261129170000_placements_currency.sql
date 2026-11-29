-- Placements: record the currency of the salary and fee.
--
-- Every amount was shown as £. Placements are made in GBP, EUR, CHF and more, so each
-- placement now carries an ISO 4217 code, same check as jobs.salary_currency. The form
-- defaults it from the job's pay currency, else GBP.
-- The one existing placement (a Code Compass test row) is GBP. The default is dropped
-- after the backfill so a placement saved without a currency fails instead of becoming £.

alter table public.placements add column currency text not null default 'GBP'
  check (currency ~ '^[A-Z]{3}$');
alter table public.placements alter column currency drop default;
