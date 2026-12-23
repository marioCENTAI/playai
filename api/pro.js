// Pro content. It is sent only to accounts with a paid plan.
import { getUser, isPro } from './_lib/account.js';
import { CAREER_KIT } from './_lib/career-kit.js';
import { CASTLE_TOWER, COIN_LEVELS } from './_lib/game-content.js';

const ITEMS = { 'career-kit': CAREER_KIT, 'castle-tower': CASTLE_TOWER, 'coin-levels': COIN_LEVELS };

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const name = req.query?.item;
  if (!Object.hasOwn(ITEMS, name)) return res.status(404).json({ error: 'Not found' });
  try {
    const user = await getUser(req);
    if (!user) return res.status(401).json({ error: 'Please sign in.' });
    if (!await isPro(req, user)) return res.status(402).json({ error: 'This is part of Pro.' });
    return res.status(200).json(ITEMS[name]);
  } catch (error) {
    console.error('Pro request failed', error.message);
    return res.status(502).json({ error: 'Something went wrong. Please try again in a moment.' });
  }
}
