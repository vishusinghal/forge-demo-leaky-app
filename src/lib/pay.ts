// stripe key read from env — but no webhook verification (see api/webhooks)
import Stripe from 'stripe';
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? '');
export async function charge(amountCents: number) {
  return stripe.paymentIntents.create({ amount: amountCents, currency: 'usd' });
}
