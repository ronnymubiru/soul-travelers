import Stripe from 'stripe';
const stripe = new Stripe('YOUR_STRIPE_SECRET_KEY', { apiVersion: '2022-11-15' });

export async function POST(req: Request) {
  const { amount } = await req.json();

  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency: 'usd',
  });

  return new Response(JSON.stringify({ clientSecret: paymentIntent.client_secret }), {
    status: 200,
  });
}
