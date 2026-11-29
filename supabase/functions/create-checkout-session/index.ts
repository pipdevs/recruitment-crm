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

// The only plans that can be bought. The browser names a plan; the price comes from here.
const PRICES = new Map([
  ['pro', requireEnv('STRIPE_PRICE_PRO')],
  ['growth', requireEnv('STRIPE_PRICE_GROWTH')],
]);

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, content-type',
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS });

  try {
    const token = req.headers.get('Authorization')?.replace('Bearer ', '');
    if (!token) return json({ error: 'Not signed in' }, 401);
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    if (authError || !user) return json({ error: 'Not signed in' }, 401);

    const { plan } = await req.json();
    const priceId = PRICES.get(plan);
    if (!priceId) return json({ error: 'Unknown plan' }, 400);

    // Always the caller's own organisation, never one named in the request.
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('organisation_id, role')
      .eq('id', user.id)
      .single();
    if (profileError) throw profileError;
    if (profile.role !== 'Admin') return json({ error: 'Only Admins can change the plan' }, 403);
    if (!profile.organisation_id) return json({ error: 'No organisation' }, 403);

    const { data: org, error: orgError } = await supabase
      .from('organisations')
      .select('id, name, stripe_customer_id')
      .eq('id', profile.organisation_id)
      .single();
    if (orgError) throw orgError;

    let customerId: string | null = org.stripe_customer_id;
    if (!customerId) {
      const customer = await stripe.customers.create({
        name: org.name,
        metadata: { organisation_id: org.id },
      });
      customerId = customer.id;
      const { error: saveError } = await supabase
        .from('organisations')
        .update({ stripe_customer_id: customerId })
        .eq('id', org.id);
      if (saveError) throw saveError;
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      success_url: `${APP_URL}/billing?success=true`,
      cancel_url: `${APP_URL}/billing?cancelled=true`,
      metadata: { organisation_id: org.id },
    });

    return json({ url: session.url });
  } catch (err) {
    console.error(err);
    return json({ error: 'Internal error' }, 500);
  }
});
