import { NextApiRequest, NextApiResponse } from 'next';
import { SessionManager, TwoFactorAuth, ActivityLogger } from '@/lib/security';
import { ADMIN_USERS } from '@/config';

const sessionManager = new SessionManager();
const twoFA = new TwoFactorAuth();
const logger = new ActivityLogger();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, token } = req.body;

  if (!username || !token) {
    return res.status(400).json({ error: 'Username and token required' });
  }

  const user = ADMIN_USERS.find(u => u.username === username);
  if (!user) {
    return res.status(401).json({ error: 'User not found' });
  }

  if (!user.twoFAEnabled || !user.twoFASecret) {
    return res.status(400).json({ error: '2FA not enabled for this user' });
  }

  const isValid = twoFA.verifyToken(token, user.twoFASecret);

  if (!isValid) {
    logger.log(user.id, 'failed_2fa', req.headers['x-forwarded-for'] as string || 'unknown');
    return res.status(401).json({ error: 'Invalid 2FA code' });
  }

  const ip = (req.headers['x-forwarded-for'] as string) || 'unknown';
  const session = sessionManager.createSession(user.id, ip, req.headers['user-agent'] || '');
  logger.log(user.id, 'login_2fa_success', ip);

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
