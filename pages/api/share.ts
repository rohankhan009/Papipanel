import type { NextApiRequest, NextApiResponse } from 'next';
import crypto from 'crypto';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const { deviceId, permissions, expiryHours } = req.body;
    const shareToken = crypto.randomBytes(16).toString('hex');
    const shareLink = `https://papi-panel.railway.app/share/${shareToken}`;

    return res.status(200).json({
      success: true,
      shareLink,
      shareToken,
      deviceId,
      permissions,
      expiryHours: expiryHours || 24,
    });
  }

  res.status(200).json({ success: true, message: 'Share API active' });
}
