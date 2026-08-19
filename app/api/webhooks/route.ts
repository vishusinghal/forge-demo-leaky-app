import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '');

export async function POST(req: Request) {
  // no signature verification, no idempotency — forge-able + replayable
  const event = await req.json();
  if (event.type === 'payment_intent.succeeded') {
    console.log('payment received!', event.data.object.id);
  }
  return Response.json({ received: true });
}
