import type { NextApiRequest, NextApiResponse } from 'next';
import { APK_TEMPLATES } from '../../config';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const { templateId, firebaseConfig } = req.body;
    const buildId = Date.now().toString(36);

    return res.status(200).json({
      success: true,
      buildId,
      templateId,
      status: 'queued',
      progress: 0,
      message: 'Build queued successfully',
    });
  }

  res.status(200).json({ success: true, templates: APK_TEMPLATES });
}
