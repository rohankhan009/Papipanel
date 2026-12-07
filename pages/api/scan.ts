import type { NextApiRequest, NextApiResponse } from 'next';
import { detectBank, detectSMSType, extractAmount, isEasyHit, estimateBalance } from '../../lib/sms';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const smsEntries = [
    { id: '1', deviceId: '1', from: 'HDFC', body: 'Rs.5000 credited', type: 'credit', bank: 'HDFC Bank', amount: 5000 },
    { id: '2', deviceId: '1', from: 'SBI', body: 'Rs.2000 debited', type: 'debit', bank: 'SBI', amount: 2000 },
    { id: '3', deviceId: '3', from: 'ICICI', body: 'Rs.10000 credited', type: 'credit', bank: 'ICICI Bank', amount: 10000 },
  ];

  const results = smsEntries.map(sms => ({
    ...sms,
    easyHit: isEasyHit(sms as any),
    balance: estimateBalance([sms as any]).balance,
    accuracy: estimateBalance([sms as any]).accuracy,
  }));

  const totalBalance = results.reduce((sum, r) => sum + r.balance, 0);

  res.status(200).json({
    success: true,
    results,
    totalBalance,
    totalRecords: results.length,
    easyHits: results.filter(r => r.easyHit).length,
  });
}
