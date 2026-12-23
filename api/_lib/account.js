// Accounts live in Supabase, payments in Stripe. The plan is kept in the user's
// app_metadata, which only the server can change, and is checked against Stripe
// at most once a day. That covers renewals, cancellations and refunds without a
// webhook: a cancelled plan simply stops being renewed here.
const SUPABASE_URL = 'https://utcruwpakpwkwcpnyvwt.supabase.co';
const SUPABASE_PUBLIC_KEY = 'sb_publishable_O9Xn_Qsc22wJ0XJfkw7hPg_7W5Ct7Pd';
const CHECK_EVERY = 24 * 60 * 60;

const stripeKey = () => process.env.STRIPE_SECRET_KEY || '';
const secretKey = () => process.env.SUPABASE_SECRET_KEY || '';
const isPreview = () => process.env.VERCEL_ENV === 'preview';
const now = () => Math.floor(Date.now() / 1000);

// Test and live payments are kept apart, so a test payment never unlocks the live site.
const isLiveKey = () => /^(sk|rk)_live_/.test(stripeKey());
const planField = () => (isLiveKey() ? 'playai_live' : 'playai_test');

export const storageReady = () => Boolean(secretKey());
// Previews never take real money, even if a live key is saved there by mistake.
export const paymentsReady = () => Boolean(stripeKey() && secretKey()) && !(isPreview() && isLiveKey());
export const previewHasLiveKey = () => isPreview() && isLiveKey();

export function sameSite(req) {
  try {
    const host = new URL(req.headers.origin).host;
    return ['playai.live', 'www.playai.live'].includes(host) || host === req.headers.host;
  } catch {
    return false;
  }
}

export async function getUser(req) {
  const token = /^Bearer (.+)$/.exec(req.headers.authorization || '')?.[1];
  if (!token) return null;
  const response = await fetch(`${SUPABASE_URL}/auth/v1/user`, {
    headers: { apikey: SUPABASE_PUBLIC_KEY, Authorization: `Bearer ${token}` }
  });
  if (response.status >= 500) throw new Error(`Supabase answered ${response.status}`);
  return response.ok ? response.json() : null;
}

// Supabase merges app_metadata by top-level key, so other keys stay as they are.
export async function saveToAccount(user, field, value) {
  const response = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${encodeURIComponent(user.id)}`, {
    method: 'PUT',
    headers: { apikey: secretKey(), 'Content-Type': 'application/json' },
    body: JSON.stringify({ app_metadata: { [field]: value } })
  });
  if (!response.ok) throw new Error(`Could not save to the account: ${response.status}`);
  user.app_metadata = { ...user.app_metadata, [field]: value };
}

export async function stripe(method, path, params) {
  const body = params ? new URLSearchParams(params).toString() : undefined;
  const response = await fetch(`https://api.stripe.com/v1/${path}${method === 'GET' && body ? `?${body}` : ''}`, {
    method,
    headers: {
      Authorization: `Bearer ${stripeKey()}`,
      'Stripe-Version': '2024-06-20',
      ...(method === 'POST' && { 'Content-Type': 'application/x-www-form-urlencoded' })
    },
    body: method === 'POST' ? body : undefined
  });
  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data?.error?.message || `Stripe answered ${response.status}`);
    error.code = data?.error?.code;
    throw error;
  }
  return data;
}

export const savedPlan = user => user.app_metadata?.[planField()] || {};
export const savePlan = (user, plan) => saveToAccount(user, planField(), plan);

export async function isPro(req, user) {
  // Lets the owner try Pro on a preview link. It can't be switched on for the live site.
  if (isPreview() && req.headers['x-preview-pro'] === '1') return true;
  if (!paymentsReady()) return false;

  const plan = savedPlan(user);
  if (!plan.customer) return false;
  const paidUp = (plan.pro_until || 0) > now();
  if (paidUp && now() - (plan.checked || 0) < CHECK_EVERY) return true;

  let paidUntil = 0;
  try {
    const { data } = await stripe('GET', 'subscriptions', { customer: plan.customer, status: 'all', limit: '20' });
    for (const sub of data) {
      if (sub.metadata?.app !== 'playai' || !['active', 'trialing'].includes(sub.status)) continue;
      paidUntil = Math.max(paidUntil, sub.current_period_end || sub.items?.data?.[0]?.current_period_end || 0);
    }
  } catch (error) {
    console.error('Could not check the plan with Stripe', error.message);
    return paidUp; // Stripe is unreachable: trust what was already paid for.
  }
  if (paidUntil || plan.pro_until) {
    await savePlan(user, { ...plan, pro_until: paidUntil, checked: now() })
      .catch(error => console.error(error.message));
  }
  return paidUntil > now();
}

export const canTryPreview = isPreview;
