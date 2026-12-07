import type { NextApiRequest, NextApiResponse } from 'next';
import { TelegramBot } from '../../lib/telegram';

const bot = new TelegramBot();

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const { action, data } = req.body;

    if (action === 'send_sms') {
      await bot.sendMessage(`📤 Send SMS Request\nDevice: ${data.deviceId}\nTo: ${data.to}\nBody: ${data.body}`);
      return res.status(200).json({ success: true, message: 'SMS sent via Telegram' });
    }

    if (action === 'send_alert') {
      await bot.sendMessage(`🚨 Alert\n${data.message}`);
      return res.status(200).json({ success: true, message: 'Alert sent' });
    }

    return res.status(400).json({ error: 'Invalid action' });
  }

  res.status(200).json({ success: true, message: 'Telegram bot active' });
}
