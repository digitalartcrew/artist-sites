import Stripe from 'stripe';

let _stripe: Stripe | null = null;
function getStripe() {
  if (!_stripe) _stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? 'sk_test_placeholder');
  return _stripe;
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const stripe: Stripe = new Proxy({} as Stripe, { get: (_t, prop) => { const s = getStripe(); const v = (s as any)[prop]; return typeof v === 'function' ? v.bind(s) : v; } });

export const HOSTING_PRICE_ID = process.env.STRIPE_HOSTING_PRICE_ID ?? '';

/** Create or retrieve a Stripe customer for an artist. */
export async function getOrCreateCustomer(email: string, artistId: string) {
  const existing = await stripe.customers.search({
    query: `metadata['artistId']:'${artistId}'`,
  });
  if (existing.data.length > 0) return existing.data[0];

  return stripe.customers.create({
    email,
    metadata: { artistId },
  });
}

/** Create a Stripe Checkout session for the hosting subscription. */
export async function createCheckoutSession({
  customerId,
  artistId,
  successUrl,
  cancelUrl,
}: {
  customerId: string;
  artistId: string;
  successUrl: string;
  cancelUrl: string;
}) {
  return stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    line_items: [{ price: HOSTING_PRICE_ID, quantity: 1 }],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: { artistId },
    subscription_data: { metadata: { artistId } },
  });
}

/** Create a Stripe Billing Portal session for subscription management. */
export async function createPortalSession(customerId: string, returnUrl: string) {
  return stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: returnUrl,
  });
}
