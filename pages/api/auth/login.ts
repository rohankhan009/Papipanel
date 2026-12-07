import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

const USERS = [
  {
    id: 'admin_001',
    username: 'papiatma',
    password: 'Papia@PAPI2024!',
    role: 'super_admin',
  },
  {
    id: 'admin_002',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
  },
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password required' });
  }

  const user = USERS.find(u => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = crypto.randomBytes(32).toString('hex');

  res.status(200).json({
    success: true,
    token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  });
}
