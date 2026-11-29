import Stripe from 'npm:stripe@17.7.0';
import { createClient } from 'npm:@supabase/supabase-js@2';

function requireEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

const stripe = new Stripe(requireEnv('STRIPE_SECRET_KEY'), { apiVersion: '2025-02-24.acacia' });
const supabase = createClient(requireEnv('SUPABASE_URL'), requireEnv('SUPABASE_SERVICE_ROLE_KEY'));
const APP_URL = requireEnv('APP_URL');

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}

// Opens Stripe's customer portal (cancel, switch plan, card, invoices) for the caller's own organisation.
// Plan changes made there reach the database through stripe-webhook.
Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

  try {
    const token = req.headers.get('Authorization')?.replace('Bearer ', '');
    if (!token) return json({ error: 'Not signed in' }, 401);
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return json({ error: 'Not signed in' }, 401);

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organisation_id, role')
      .eq('id', user.id)
      .single();
    if (profileError) throw profileError;
    if (profile.role !== 'Admin') return json({ error: 'Only Admins can manage the subscription' }, 403);
    if (!profile.organisation_id) return json({ error: 'No organisation' }, 403);

    const { data: org, error: orgError } = await supabase
      .from('organisations')
      .select('stripe_customer_id')
      .eq('id', profile.organisation_id)
      .single();
    if (orgError) throw orgError;
    if (!org.stripe_customer_id) return json({ error: 'No subscription to manage' }, 400);

    const session = await stripe.billingPortal.sessions.create({
      customer: org.stripe_customer_id,
      return_url: `${APP_URL}/billing`,
    });

    return json({ url: session.url });
  } catch (err) {
    console.error(err);
    return json({ error: 'Internal error' }, 500);
  }
});
