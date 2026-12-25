require('dotenv').config();
const express = require('express');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// ─── Config ───
const STORE = process.env.STORE_NAME || 'mystore';
const CURRENCY = (process.env.STORE_CURRENCY || 'GBP').toLowerCase();
const COUNTRIES = (process.env.ALLOWED_COUNTRIES || 'GB').split(',').map(c => c.trim());
const SHIPPING_DEFAULT = parseFloat(process.env.SHIPPING_DEFAULT || '4.99');
const SHIPPING_FREE_OVER = parseFloat(process.env.SHIPPING_FREE_OVER || '50');

// Shipping by country (optional — add more in .env if needed)
const SHIPPING_BY_COUNTRY = {};
if (process.env.SHIPPING_BY_COUNTRY) {
  // Format: GB:3.99,US:9.99,DE:5.99
  process.env.SHIPPING_BY_COUNTRY.split(',').forEach(pair => {
    const [code, price] = pair.split(':');
    if (code && price) SHIPPING_BY_COUNTRY[code.trim()] = parseFloat(price);
  });
}

// ─── GET /config/:store ───
app.get('/config/:store', (req, res) => {
  res.json({
    publishableKey: process.env.STRIPE_PUBLISHABLE_KEY,
    countries: COUNTRIES,
    shipping: {
      default: SHIPPING_DEFAULT,
      freeOver: SHIPPING_FREE_OVER,
      byCountry: SHIPPING_BY_COUNTRY,
      label: 'Standard shipping'
    },
    enabled: true
  });
});

// ─── POST /intent/:store — Create Stripe PaymentIntent ───
app.post('/intent/:store', async (req, res) => {
  try {
    const { items, customer, billing } = req.body;

    if (!items || !items.length) {
      return res.status(400).json({ error: 'No items provided' });
    }
    if (!customer || !customer.email) {
      return res.status(400).json({ error: 'Customer email is required' });
    }

    // Calculate total from items
    // items = [{ variant_id, quantity, price }]
    // Note: price comes from Shopify product data on the frontend (in cents)
    // For security, you should verify prices server-side against Shopify API
    let subtotal = 0;
    items.forEach(item => {
      subtotal += (item.price || 0) * (item.quantity || 1);
    });

    // Calculate shipping
    const country = customer.country || '';
    let shippingCents = 0;
    if (SHIPPING_FREE_OVER && subtotal / 100 >= SHIPPING_FREE_OVER) {
      shippingCents = 0;
    } else if (SHIPPING_BY_COUNTRY[country] != null) {
      shippingCents = Math.round(SHIPPING_BY_COUNTRY[country] * 100);
    } else {
      shippingCents = Math.round(SHIPPING_DEFAULT * 100);
    }

    const totalCents = subtotal + shippingCents;

    if (totalCents < 100) {
      return res.status(400).json({ error: 'Order total is too low' });
    }

    // Build billing details
    const billingAddress = billing || customer;
    const billingDetails = {
      name: billingAddress.name || (customer.name || ''),
      email: customer.email,
      address: {
        line1: billingAddress.address1 || '',
        line2: billingAddress.address2 || '',
        city: billingAddress.city || '',
        postal_code: billingAddress.zip || '',
        country: billingAddress.country || country
      }
    };
    if (customer.phone) billingDetails.phone = customer.phone;

    // Build shipping details
    const shippingDetails = {
      name: customer.name || '',
      address: {
        line1: customer.address1 || '',
        line2: customer.address2 || '',
        city: customer.city || '',
        postal_code: customer.zip || '',
        country: country
      }
    };

    // Create PaymentIntent (digital product — no shipping object)
    const intentData = {
      amount: totalCents,
      currency: CURRENCY,
      metadata: {
        store: req.params.store,
        customer_email: customer.email,
        customer_name: customer.name || '',
        items: JSON.stringify(items.map(i => ({
          variant_id: i.variant_id,
          quantity: i.quantity,
          title: i.title || ''
        }))),
        product_type: 'digital',
        shipping_cost: shippingCents
      },
      receipt_email: customer.email
    };

    const intent = await stripe.paymentIntents.create(intentData);

    res.json({ client_secret: intent.client_secret });

  } catch (err) {
    console.error('Intent error:', err.message);
    res.status(500).json({ error: err.message || 'Payment failed' });
  }
});

// ─── POST /lead/:store — Save abandoned checkout data ───
const leads = new Map(); // In production, use a database
app.post('/lead/:store', (req, res) => {
  try {
    const { items, customer } = req.body;
    if (!customer || !customer.email) return res.status(400).json({ error: 'No email' });

    const key = `${req.params.store}:${customer.email}`;
    leads.set(key, {
      store: req.params.store,
      customer,
      items,
      timestamp: new Date().toISOString()
    });

    console.log(`Lead saved: ${customer.email} (${req.params.store})`);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Could not save lead' });
  }
});

// ─── POST /checkout/:store — Fallback: Stripe Checkout Session (redirect) ───
app.post('/checkout/:store', async (req, res) => {
  try {
    const { items, customer } = req.body;
    if (!items || !items.length) return res.status(400).json({ error: 'No items' });

    const lineItems = items.map(item => ({
      price_data: {
        currency: CURRENCY,
        product_data: { name: item.title || `Product ${item.variant_id}` },
        unit_amount: item.price || 0
      },
      quantity: item.quantity || 1
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      customer_email: customer ? customer.email : undefined,
      success_url: `${req.headers.origin || req.headers.referer || ''}/pages/secure-checkout?stripe_success=1`,
      cancel_url: `${req.headers.origin || req.headers.referer || ''}/pages/secure-checkout`
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error('Checkout error:', err.message);
    res.status(500).json({ error: err.message || 'Checkout failed' });
  }
});

// ─── Health check ───
app.get('/', (req, res) => {
  res.json({ status: 'ok', store: STORE });
});

// ─── Start ───
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Checkout API running on port ${PORT}`);
});
