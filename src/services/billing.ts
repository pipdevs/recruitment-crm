import { supabase } from '../lib/supabase';

// The server picks the price and the organisation (the caller's own); the browser only names the plan.
export type CheckoutPlan = 'pro' | 'growth';

export const billingService = {
  async createCheckoutSession(plan: CheckoutPlan) {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error('Not authenticated');

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout-session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ plan }),
      }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to create checkout session');
    return data.url as string;
  },

  async createPortalSession() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) throw new Error('Not authenticated');

    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-portal-session`,
      { method: 'POST', headers: { 'Authorization': `Bearer ${session.access_token}` } }
    );

    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Failed to open subscription settings');
    return data.url as string;
  },
};