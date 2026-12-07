import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const devices = [
    { id: '1', phone: '+91 9876543210', battery: '85%', is_online: true, model: 'Samsung Galaxy M32', network: 'Jio 4G', sms_count: 150 },
    { id: '2', phone: '+91 9876543211', battery: '60%', is_online: false, model: 'Redmi Note 10', network: 'Airtel 4G', sms_count: 89 },
    { id: '3', phone: '+91 9876543212', battery: '92%', is_online: true, model: 'OnePlus Nord', network: 'Vi 4G', sms_count: 200 },
  ];

  res.status(200).json({ success: true, devices, total: devices.length });
}
