import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabase } from '@/lib/supabase';
import type Stripe from 'stripe';

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature') ?? '';
  const body = await req.text();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET ?? '');
  } catch {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const artistId = (event.data.object as { metadata?: Record<string, string> }).metadata?.artistId;
  if (!artistId) return NextResponse.json({ received: true });

  switch (event.type) {
    case 'customer.subscription.created':
    case 'customer.subscription.updated': {
      const sub = event.data.object as Stripe.Subscription;
      await supabase.from('subscriptions').upsert({
        artist_id:              artistId,
        stripe_subscription_id: sub.id,
        stripe_customer_id:     String(sub.customer),
        plan:                   'hosting',
        status:                 sub.status === 'active' ? 'active' : sub.status,
        updated_at:             new Date().toISOString(),
      }, { onConflict: 'artist_id' });
      break;
    }
    case 'customer.subscription.deleted': {
      await supabase.from('subscriptions')
        .update({ plan: 'free', status: 'canceled', updated_at: new Date().toISOString() })
        .eq('artist_id', artistId);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
