import express from 'express';
import Stripe from 'stripe';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripePublishable = process.env.STRIPE_PUBLISHABLE_KEY;

if (!stripeSecret) {
  console.warn('STRIPE_SECRET_KEY not set. Checkout endpoint will fail until you set it.');
}

const stripe = new Stripe(stripeSecret || '', { apiVersion: '2023-08-16' });

// Simple product lookup - in production, validate prices server-side and lookup from DB
const PRODUCTS = {
  '1': { name: 'NPK Complex Fertilizer 16-16-16', price: 85000 },
  '2': { name: 'Organic Neem Pesticide', price: 32000 },
  '3': { name: 'Hybrid Tomato Seeds - Roma', price: 45000 },
  '4': { name: 'Professional Pruning Shears', price: 120000 },
  '5': { name: 'Organic Compost Fertilizer', price: 18000 },
  '6': { name: 'Fungicide Spray - Copper Based', price: 67500 }
};

app.post('/api/create-checkout-session', async (req, res) => {
  const { items } = req.body || {};
  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'No items provided' });
  }

  try {
    const line_items = items.map(({ id, qty }) => {
      const p = PRODUCTS[id];
      if (!p) throw new Error(`Unknown product id: ${id}`);
      return {
        price_data: {
          currency: 'inr',
          product_data: { name: p.name },
          unit_amount: p.price // price in paisa
        },
        quantity: qty
      };
    });

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items,
      mode: 'payment',
      success_url: (req.headers.origin || 'http://localhost:5173') + '/?checkout=success',
      cancel_url: (req.headers.origin || 'http://localhost:5173') + '/?checkout=cancel'
    });

    // Return the full URL so client can redirect
    return res.json({ url: session.url, sessionId: session.id, publishableKey: stripePublishable });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: err.message || 'Server error' });
  }
});

const port = process.env.PORT || 4242;
app.listen(port, () => console.log(`Stripe server listening on http://localhost:${port}`));
