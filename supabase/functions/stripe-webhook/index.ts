import Stripe from 'npm:stripe@17.7.0';
import { createClient } from 'npm:@supabase/supabase-js@2';

function requireEnv(name: string): string {
  const value = Deno.env.get(name);
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

const stripe = new Stripe(requireEnv('STRIPE_SECRET_KEY'), { apiVersion: '2025-02-24.acacia' });
const supabase = createClient(requireEnv('SUPABASE_URL'), requireEnv('SUPABASE_SERVICE_ROLE_KEY'));
const WEBHOOK_SECRET = requireEnv('STRIPE_WEBHOOK_SECRET');

// Deno has no Node crypto: signatures are checked with Web Crypto, which is async only.
const cryptoProvider = Stripe.createSubtleCryptoProvider();

const PLANS = new Map([
  [requireEnv('STRIPE_PRICE_PRO'), 'pro'],
  [requireEnv('STRIPE_PRICE_GROWTH'), 'growth'],
]);

// An unknown price is a configuration error, never a free upgrade: throw, return 500,
// and Stripe retries and shows the failure in its dashboard.
function planFor(priceId: string): string {
  const plan = PLANS.get(priceId);
  if (!plan) throw new Error(`Unknown Stripe price ${priceId}`);
  return plan;
}

async function updateOrganisation(match: { column: 'id' | 'stripe_customer_id'; value: string }, fields: Record<string, unknown>) {
  const { data, error } = await supabase.from('organisations').update(fields).eq(match.column, match.value).select('id');
  if (error) throw error;
  if (!data.length) throw new Error(`No organisation with ${match.column} ${match.value}`);
}

function subscriptionFields(subscription: Stripe.Subscription) {
  const priceId = subscription.items.data[0].price.id;
  const isActive = ['active', 'trialing'].includes(subscription.status);
  return {
    plan: isActive ? planFor(priceId) : 'free',
    stripe_subscription_id: subscription.id,
    stripe_price_id: priceId,
    billing_period_end: new Date(subscription.current_period_end * 1000).toISOString(),
  };
}

Deno.serve(async (req) => {
  const signature = req.headers.get('stripe-signature');
  if (!signature) return new Response('Missing signature', { status: 400 });
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(body, signature, WEBHOOK_SECRET, undefined, cryptoProvider);
  } catch (err) {
    console.error('Webhook signature failed:', err);
    return new Response('Invalid signature', { status: 400 });
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        const orgId = session.metadata?.organisation_id;
        if (!orgId) throw new Error(`Checkout session ${session.id} has no organisation_id`);
        const subscription = await stripe.subscriptions.retrieve(session.subscription as string);
        await updateOrganisation({ column: 'id', value: orgId }, subscriptionFields(subscription));
        break;
      }
      case 'customer.subscription.updated': {
        // Re-read it rather than trust the payload: the event is rendered in the webhook
        // endpoint's API version (2026-04-22.dahlia), which has no current_period_end on the
        // subscription. The SDK call uses this file's pinned version, which does.
        const subscription = await stripe.subscriptions.retrieve(event.data.object.id);
        await updateOrganisation({ column: 'stripe_customer_id', value: subscription.customer as string }, subscriptionFields(subscription));
        break;
      }
      case 'customer.subscription.deleted': {
        const subscription = event.data.object;
        await updateOrganisation({ column: 'stripe_customer_id', value: subscription.customer as string }, {
          plan: 'free',
          stripe_subscription_id: null,
          stripe_price_id: null,
          billing_period_end: null,
        });
        break;
      }
    }
  } catch (err) {
    console.error(`Failed to handle ${event.type} ${event.id}:`, err);
    return new Response('Webhook handler failed', { status: 500 });
  }

  return new Response(JSON.stringify({ received: true }), { headers: { 'Content-Type': 'application/json' } });
});