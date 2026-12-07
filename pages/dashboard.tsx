import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

interface Device {
  id: string;
  phone: string;
  battery: string;
  is_online: boolean;
  model: string;
  network: string;
  sms_count: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const token = localStorage.getItem('papi_token');
    if (!token) {
      router.replace('/login');
      return;
    }
    loadDevices(token);
  }, [router]);

  const loadDevices = async (token: string) => {
    try {
      const res = await fetch('/api/devices', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setDevices(data.devices || []);
    } catch (error) {
      toast.error('Failed to load devices');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('papi_token');
    router.replace('/login');
  };

  const onlineCount = devices.filter(d => d.is_online).length;
  const offlineCount = devices.length - onlineCount;

  return (
    <div style={{ minHeight: '100vh', background: '#0A0F0D', color: '#fff', fontFamily: 'system-ui, sans-serif', paddingBottom: '80px' }}>
      {/* Top Bar */}
      <div style={{ background: '#0F1410', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #1a2f1a' }}>
        <h2 style={{ margin: 0, color: '#00FF41', fontSize: '18px' }}>PAPI PANEL</h2>
        <button onClick={handleLogout} style={{ marginLeft: 'auto', padding: '6px 12px', background: '#FF4081', color: '#fff', border: 'none', borderRadius: '15px', fontSize: '12px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '20px 15px' }}>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>Loading...</p>
        ) : (
          <>
            {/* Stats */}
            <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
              <p style={{ margin: 0, color: '#888', fontSize: '14px' }}>Total Devices</p>
              <h2 style={{ margin: '5px 0 0', color: '#00FF41', fontSize: '32px' }}>{devices.length}</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
              <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '16px' }}>
                <p style={{ margin: 0, color: '#888', fontSize: '12px' }}>Online</p>
                <h3 style={{ margin: '5px 0 0', color: '#00FF41', fontSize: '24px' }}>{onlineCount}</h3>
              </div>
              <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '16px' }}>
                <p style={{ margin: 0, color: '#888', fontSize: '12px' }}>Offline</p>
                <h3 style={{ margin: '5px 0 0', color: '#FF4081', fontSize: '24px' }}>{offlineCount}</h3>
              </div>
            </div>

            {/* Devices List */}
            <h3 style={{ color: '#00FF41', marginBottom: '10px' }}>Devices</h3>
            {devices.map(device => (
              <div key={device.id} style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '12px', padding: '15px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 'bold' }}>{device.phone}</p>
                    <p style={{ margin: '5px 0 0', color: '#888', fontSize: '12px' }}>{device.model} • {device.network}</p>
                  </div>
                  <span style={{ background: device.is_online ? '#00FF41' : '#FF4081', color: '#000', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold' }}>
                    {device.is_online ? 'ONLINE' : 'OFFLINE'}
                  </span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* Bottom Nav */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0F1410', borderTop: '1px solid #1a2f1a', display: 'flex', justifyContent: 'space-around', padding: '10px 0' }}>
        {[
          { id: 'home', icon: '🏠', label: 'Home' },
          { id: 'devices', icon: '📱', label: 'Devices' },
          { id: 'sms', icon: '💬', label: 'SMS' },
          { id: 'settings', icon: '⚙️', label: 'Settings' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{ background: 'none', border: 'none', color: activeTab === tab.id ? '#00FF41' : '#888', fontSize: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <span style={{ fontSize: '18px' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
