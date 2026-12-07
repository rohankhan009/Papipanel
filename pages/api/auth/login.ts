import { NextApiRequest, NextApiResponse } from 'next';
import { SessionManager, RateLimiter, TwoFactorAuth, ActivityLogger } from '@/lib/security';
import { ADMIN_USERS } from '@/config';

const sessionManager = new SessionManager();
const rateLimiter = new RateLimiter();
const twoFA = new TwoFactorAuth();
const logger = new ActivityLogger();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const ip = (req.headers['x-forwarded-for'] as string) || 'unknown';

  // Rate limiting
  if (rateLimiter.isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Try again later.' });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password } = req.body;

  // Input validation
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = ADMIN_USERS.find(u => u.username === username);
  if (!user || user.password !== password) {
    logger.log(username, 'failed_login', ip);
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Create session directly (2FA disabled)
  const session = sessionManager.createSession(user.id, ip, req.headers['user-agent'] || '');
  logger.log(user.id, 'login', ip);

  res.status(200).json({
    success: true,
    token: session.token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      permissions: user.permissions,
    },
  });
}
