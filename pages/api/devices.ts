import { NextApiRequest, NextApiResponse } from 'next';
import { firebaseConfig } from '@/config';

interface Device {
  id: string;
  phone: string;
  battery: string;
  is_online: boolean;
  model: string;
  network: string;
  last_seen: string;
  notes: string;
  folder: string;
  locked: boolean;
  upi_pin: string;
  cc_details: string;
  debit_card: string;
  sms_count: number;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    try {
      // In real implementation, fetch from Firebase
      // Filter locked devices
      const mockDevices: Device[] = [
        {
          id: 'device_001',
          phone: '9876543210',
          battery: '85%',
          is_online: true,
          model: 'Samsung Galaxy M32',
          network: 'Jio 4G',
          last_seen: new Date().toISOString(),
          notes: 'Easy target',
          folder: 'favorites',
          locked: false,
          upi_pin: '1234',
          cc_details: '',
          debit_card: '',
          sms_count: 150,
        },
        {
          id: 'device_002',
          phone: '9876543211',
          battery: '60%',
          is_online: false,
          model: 'Redmi Note 10',
          network: 'Airtel 4G',
          last_seen: '2 hours ago',
          notes: '',
          folder: 'checked',
          locked: false,
          upi_pin: '',
          cc_details: '4111 **** **** 5678',
          debit_card: '',
          sms_count: 89,
        },
      ];

      // Filter out locked devices
      const visibleDevices = mockDevices.filter(d => !d.locked);

      res.status(200).json({
        success: true,
        devices: visibleDevices,
        total: visibleDevices.length,
        online: visibleDevices.filter(d => d.is_online).length,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch devices' });
    }
  } else if (req.method === 'POST') {
    // Ping device
    const { deviceId } = req.body;
    res.status(200).json({ success: true, message: 'Ping sent' });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
