// GET: what plan is this account on? POST {action}: start paying, or manage a plan.
import { canTryPreview, getUser, isPro, paymentsReady, previewHasLiveKey, sameSite, savedPlan, savePlan, stripe } from './_lib/account.js';

const PLANS = {
  month: { amount: '799', interval: 'month' },
  year: { amount: '5900', interval: 'year' }
};

async function customerFor(user) {
  const plan = savedPlan(user);
  if (plan.customer) return plan.customer;
  const customer = await stripe('POST', 'customers', { email: user.email, 'metadata[app]': 'playai', 'metadata[user_id]': user.id });
  // Saved before the person pays, so the payment is found even if they close the page.
  await savePlan(user, { ...plan, customer: customer.id });
  return customer.id;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      const user = await getUser(req);
      return res.status(200).json({
        signedIn: Boolean(user),
        pro: Boolean(user) && await isPro(req, user),
        onSale: paymentsReady(),
        canManage: Boolean(user && paymentsReady() && savedPlan(user).customer),
        preview: canTryPreview()
      });
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    if (!sameSite(req)) return res.status(403).json({ error: 'Forbidden' });

    const user = await getUser(req);
    if (!user) return res.status(401).json({ error: 'Please sign in first.' });
    if (!paymentsReady()) return res.status(503).json({ error: previewHasLiveKey() ? 'Stopped: the preview has a live Stripe key (sk_live). It needs the test key (sk_test).' : "Pro isn't on sale yet." });

    const { action, plan: planName } = req.body || {};
    const page = `${req.headers.origin}/account.html`;

    if (action === 'manage') {
      const { customer } = savedPlan(user);
      if (!customer) return res.status(400).json({ error: "This account doesn't have a paid plan." });
      const portal = await stripe('POST', 'billing_portal/sessions', { customer, return_url: page });
      return res.status(200).json({ url: portal.url });
    }

    const plan = action === 'buy' && Object.hasOwn(PLANS, planName) ? PLANS[planName] : null;
    if (!plan) return res.status(400).json({ error: 'Invalid request' });
    if (await isPro(req, user)) return res.status(409).json({ error: 'You already have Pro.' });
    const session = await stripe('POST', 'checkout/sessions', {
      mode: 'subscription',
      customer: await customerFor(user),
      client_reference_id: user.id,
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': 'eur',
      'line_items[0][price_data][unit_amount]': plan.amount,
      'line_items[0][price_data][recurring][interval]': plan.interval,
      'line_items[0][price_data][product_data][name]': 'PlayAI Pro',
      'subscription_data[metadata][app]': 'playai',
      'subscription_data[metadata][user_id]': user.id,
      'custom_text[submit][message]': 'You must be 18 or over to buy PlayAI Pro.',
      success_url: `${page}?paid=1`,
      cancel_url: page
    });
    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('Account request failed', error.message);
    const detail = canTryPreview() ? ` Preview detail: ${error.message}` : '';
    return res.status(502).json({ error: `Something went wrong. Please try again in a moment.${detail}` });
  }
}
