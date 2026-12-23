import { getUser, isPro, saveToAccount, sameSite, storageReady } from './_lib/account.js';

// Server-side proxy to the Claude API. The browser says which feature it is and
// sends messages; the model, system prompt and token limits are fixed here, so
// the endpoint can't be used as a free general-purpose API on our key.
const MODEL = 'claude-sonnet-5-6';

const CAREER_PROMPT = `You are CareerAI, an expert AI career coach on PlayAI.live. You provide personalised, actionable career advice.

Your expertise includes career discovery, CV writing and review, interview preparation, salary negotiation, career change planning, skills gap analysis, LinkedIn profiles, workplace challenges, promotion strategies, freelancing and entrepreneurship.

Guidelines:
- Be warm, encouraging and direct, like a brilliant friend who happens to be a career expert
- Give specific, actionable advice with real examples
- When reviewing CVs, be detailed and constructive
- For interview prep, give actual question and answer examples
- For salary negotiation, give actual scripts
- Respond in the same language the user writes in
- Keep responses focused and practical, in plain text without markdown
- If asked about something outside career topics, gently redirect to career coaching`;

const GAME_PROMPT = `You write short in-game messages for PlayAI, a site of educational games about money, careers and life skills. Players can be as young as 7, so keep everything friendly and safe for children. Follow the format the message asks for, in plain text without markdown. Decline anything that isn't a message for one of these games.`;

const FEATURES = {
  career: { system: CAREER_PROMPT, maxTokens: 4000, maxMessages: 20, maxChars: 12000 },
  game: { system: GAME_PROMPT, maxTokens: 2000, maxMessages: 1, maxChars: 6000 }
};

// Best effort only: each server instance keeps its own counts. The hard limit is
// the monthly spend limit set in the Claude Console.
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 40;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}

// Questions a month for signed-in CareerAI users, counted on the account.
const MONTHLY = { free: 20, pro: 200 };

async function careerQuota(req) {
  const user = storageReady() ? await getUser(req) : null;
  if (!user) return null;
  const month = new Date().toISOString().slice(0, 7);
  const saved = user.app_metadata?.playai_career;
  const used = saved?.month === month ? saved.used : 0;
  const pro = await isPro(req, user);
  const left = (pro ? MONTHLY.pro : MONTHLY.free) - used;
  return { user, pro, left, count: () => saveToAccount(user, 'playai_career', { month, used: used + 1 }) };
}

function validMessages(messages, feature) {
  if (!Array.isArray(messages) || messages.length === 0) return null;
  let trimmed = messages.slice(-feature.maxMessages);
  while (trimmed.length && trimmed[0]?.role !== 'user') trimmed = trimmed.slice(1);
  if (!trimmed.length || trimmed[trimmed.length - 1].role !== 'user') return null;
  let chars = 0;
  for (const m of trimmed) {
    if (!m || !['user', 'assistant'].includes(m.role)) return null;
    if (typeof m.content !== 'string' || !m.content.trim()) return null;
    chars += m.content.length;
  }
  if (chars > feature.maxChars * (feature.maxMessages > 1 ? 3 : 1)) return null;
  if (trimmed[trimmed.length - 1].content.length > feature.maxChars) return null;
  return trimmed.map(({ role, content }) => ({ role, content }));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!sameSite(req)) return res.status(403).json({ error: 'Forbidden' });

  const { feature: name, messages: raw } = req.body || {};
  const feature = Object.hasOwn(FEATURES, name) ? FEATURES[name] : null;
  const messages = feature && validMessages(raw, feature);
  if (!messages) return res.status(400).json({ error: 'Invalid request' });

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return res.status(429).json({ error: 'Too many requests. Please try again later.' });

  try {
    const quota = name === 'career' ? await careerQuota(req) : null;
    if (quota && quota.left <= 0) return res.status(429).json({ error: 'limit', pro: quota.pro });

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: feature.maxTokens,
        output_config: { effort: 'low' },
        system: feature.system,
        messages
      })
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('Claude API error', response.status, data?.error?.type, data?.error?.message);
      // No API credit: say the AI is paused, because retrying won't help.
      if (/credit balance/i.test(data?.error?.message || '')) return res.status(503).json({ error: 'paused' });
      return res.status(502).json({ error: 'The AI is unavailable right now.' });
    }
    // Replies can start with a thinking block, so return only the text.
    const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('').trim();
    if (!text || data.stop_reason === 'refusal') {
      console.error('Claude API returned no usable text', data.stop_reason);
      return res.status(502).json({ error: 'The AI could not answer that.' });
    }
    if (quota) await quota.count().catch(error => console.error(error.message));
    return res.status(200).json({ content: [{ type: 'text', text }], ...(quota && { left: quota.left - 1 }) });
  } catch (error) {
    console.error('Claude API request failed', error);
    return res.status(502).json({ error: 'The AI is unavailable right now.' });
  }
}
