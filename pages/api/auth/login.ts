import type { NextApiRequest, NextApiResponse } from 'next';
import { ADMIN_USERS } from '../../../config';
import { SessionManager, RateLimiter, ActivityLogger, HMACSigner } from '../../../lib/security';

const sessionManager = new SessionManager();
const rateLimiter = new RateLimiter();
const logger = new ActivityLogger();
const hmac = new HMACSigner();

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const ip = (req.headers['x-forwarded-for'] as string) || 'unknown';

  if (rateLimiter.isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = ADMIN_USERS.find(u => u.username === username && u.password === password);

  if (!user) {
    logger.log(username, 'failed_login', ip);
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = sessionManager.createSession(user.id, ip);
  logger.log(user.id, 'login', ip);

  res.status(200).json({
    success: true,
    token,
    user: { id: user.id, username: user.username, role: user.role },
  });
}
