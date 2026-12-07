import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const smsEntries = [
    { id: '1', deviceId: '1', from: 'HDFC', body: 'Rs.5000 credited to your account', timestamp: new Date(), type: 'credit', bank: 'HDFC Bank', amount: 5000 },
    { id: '2', deviceId: '1', from: 'SBI', body: 'Rs.2000 debited from your account', timestamp: new Date(), type: 'debit', bank: 'SBI', amount: 2000 },
    { id: '3', deviceId: '2', from: 'Paytm', body: 'Your OTP is 123456', timestamp: new Date(), type: 'otp', bank: 'Paytm' },
    { id: '4', deviceId: '3', from: 'ICICI', body: 'Rs.10000 credited', timestamp: new Date(), type: 'credit', bank: 'ICICI Bank', amount: 10000 },
  ];

  res.status(200).json({ success: true, sms: smsEntries, total: smsEntries.length });
}
