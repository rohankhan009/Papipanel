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
  balance: number;
}

export default function Dashboard() {
  const router = useRouter();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [pulseMessages, setPulseMessages] = useState<string[]>([]);
  const [pulseCount, setPulseCount] = useState(65);
  const [showMenu, setShowMenu] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('papi_token');
    if (!token) {
      router.replace('/login');
      return;
    }
    loadDevices(token);
    addPulseMessage('Fleet Synced — Fetched /clients telemetry');
  }, [router]);

  const addPulseMessage = (msg: string) => {
    setPulseMessages(prev => [`${new Date().toLocaleTimeString()} • ${msg}`, ...prev].slice(0, 10));
    setPulseCount(prev => prev + 1);
  };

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
    <div style={{ minHeight: '100vh', background: '#050a05', color: '#fff', fontFamily: 'system-ui, sans-serif', paddingBottom: '140px' }}>
      {/* Top Tab Bar */}
      <div style={{ background: '#0a120a', padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #1e3a24', flexWrap: 'wrap' }}>
        <button onClick={() => setActiveTab('dashboard')} style={{ padding: '6px 14px', background: activeTab === 'dashboard' ? 'rgba(0,255,136,0.1)' : 'transparent', color: activeTab === 'dashboard' ? '#00ff88' : '#888', border: activeTab === 'dashboard' ? '1px solid #00ff88' : 'none', borderRadius: '20px', fontSize: '13px', cursor: 'pointer' }}>▦ Dashboard</button>
        <button onClick={() => setActiveTab('devices')} style={{ padding: '6px 14px', background: 'transparent', color: '#888', border: 'none', borderRadius: '20px', fontSize: '13px', cursor: 'pointer' }}>📱 Devices</button>
        <button onClick={() => setActiveTab('chat')} style={{ padding: '6px 14px', background: 'transparent', color: '#888', border: 'none', borderRadius: '20px', fontSize: '13px', cursor: 'pointer' }}>💬</button>
        <div style={{ padding: '6px 12px', background: 'rgba(0,255,136,0.05)', borderRadius: '20px', fontSize: '11px', color: '#00ff88' }}>● {Math.floor(Math.random() * 2000 + 500)}ms • 10s</div>
        <div style={{ marginLeft: 'auto', position: 'relative' }}>
          <span style={{ fontSize: '18px' }}>🔔</span>
          <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ff4444', color: '#fff', fontSize: '9px', padding: '1px 4px', borderRadius: '8px' }}>9+</span>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '16px' }}>
        {loading ? (
          <p style={{ textAlign: 'center', color: '#888', padding: '40px' }}>Loading...</p>
        ) : (
          <>
            {/* Total Devices Card */}
            <div style={{ background: 'linear-gradient(135deg, #0f1f12 0%, #122418 100%)', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', marginBottom: '12px', boxShadow: '0 0 20px rgba(0,255,136,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '56px', height: '56px', background: 'rgba(0,255,136,0.15)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>📱</div>
              <div>
                <h2 style={{ margin: 0, fontSize: '48px', fontWeight: '700', color: '#fff', lineHeight: 1 }}>{devices.length}</h2>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '16px' }}>Total Devices</p>
              </div>
            </div>

            {/* Online/Offline Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', boxShadow: '0 0 20px rgba(0,255,136,0.05)' }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '10px' }}>📶</div>
                <h3 style={{ margin: 0, fontSize: '40px', fontWeight: '700', color: '#fff' }}>{onlineCount}</h3>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>Online</p>
              </div>
              <div style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', boxShadow: '0 0 20px rgba(0,255,136,0.05)' }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '10px' }}>📴</div>
                <h3 style={{ margin: 0, fontSize: '40px', fontWeight: '700', color: '#fff' }}>{offlineCount}</h3>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>Offline</p>
              </div>
            </div>

            {/* Devices/Messages Row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div onClick={() => setActiveTab('devices')} style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', cursor: 'pointer', boxShadow: '0 0 20px rgba(0,255,136,0.05)' }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '10px' }}>📱</div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>Devices</p>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>{devices.length} connected</p>
              </div>
              <div onClick={() => setActiveTab('sms')} style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', cursor: 'pointer', boxShadow: '0 0 20px rgba(0,255,136,0.05)' }}>
                <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '10px' }}>💬</div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>Messages</p>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>View all SMS</p>
              </div>
            </div>

            {/* Settings Card */}
            <div onClick={() => router.push('/settings')} style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', marginBottom: '12px', cursor: 'pointer', boxShadow: '0 0 20px rgba(0,255,136,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>⚙️</div>
              <div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>Settings</p>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>Configure</p>
              </div>
            </div>

            {/* View All Devices */}
            <div onClick={() => setActiveTab('devices')} style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', marginBottom: '12px', cursor: 'pointer', boxShadow: '0 0 20px rgba(0,255,136,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>📋</div>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>View All Devices</p>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>{onlineCount} active, {offlineCount} idle • Tap to manage</p>
              </div>
              <span style={{ color: '#00ff88', fontSize: '20px' }}>›</span>
            </div>

            {/* Extend Access */}
            <div style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '20px', padding: '20px', marginBottom: '12px', boxShadow: '0 0 20px rgba(0,255,136,0.05)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(234,179,8,0.15)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>🔑</div>
              <div>
                <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fff' }}>Extend Access</p>
                <p style={{ margin: '5px 0 0', color: '#00ff88', fontSize: '14px' }}>Plans from $250</p>
              </div>
            </div>

            {/* Capabilities Section */}
            <h3 style={{ color: '#00ff88', margin: '20px 0 10px', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>CAPABILITIES</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              {[
                { icon: '🎮', title: 'Device Control', desc: 'Full remote access & management' },
                { icon: '🛡️', title: '2FA Security', desc: 'OTP & PIN verification' },
                { icon: '🔄', title: 'Real-time Sync', desc: 'Live database streaming & BYODB' },
                { icon: '🛡️', title: 'Auto Safeguard', desc: 'Continuous health check' },
              ].map(cap => (
                <div key={cap.title} style={{ background: '#0f1f12', border: '1px solid #1e3a24', borderRadius: '16px', padding: '16px', boxShadow: '0 0 20px rgba(0,255,136,0.05)' }}>
                  <div style={{ fontSize: '20px', marginBottom: '8px' }}>{cap.icon}</div>
                  <p style={{ margin: 0, fontSize: '13px', fontWeight: 'bold', color: '#fff' }}>{cap.title}</p>
                  <p style={{ margin: '5px 0 0', color: '#888', fontSize: '11px' }}>{cap.desc}</p>
                </div>
              ))}
            </div>

            <p style={{ textAlign: 'center', color: '#00ff88', fontSize: '11px', marginTop: '20px', letterSpacing: '1px' }}>NUCLEAR CONTROL CENTER • v2.5 ENTERPRISE</p>
          </>
        )}
      </div>

      {/* Live Pulse Bar */}
      <div style={{ position: 'fixed', bottom: '60px', left: 0, right: 0, background: '#0a120a', borderTop: '1px solid #1e3a24', padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ background: '#00ff88', color: '#000', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold' }}>LIVE PULSE</span>
        <span style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88', padding: '2px 8px', borderRadius: '10px', fontSize: '10px' }}>{pulseCount}</span>
        <span style={{ color: '#888', fontSize: '11px', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {pulseMessages[0] || 'Waiting for updates...'}
        </span>
        <span style={{ color: '#888' }}>⌃</span>
      </div>

      {/* Bottom Navigation */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#0a120a', borderTop: '1px solid #1e3a24', display: 'flex', justifyContent: 'space-around', padding: '8px 0' }}>
        {[
          { id: 'home', icon: '🏠', label: 'Home' },
          { id: 'devices', icon: '📱', label: 'Devices' },
          { id: 'quick', icon: '🔍', label: 'Quick' },
          { id: 'sms', icon: '💬', label: 'SMS' },
          { id: 'pulse', icon: '📊', label: 'Pulse' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === 'quick') setShowMenu(!showMenu);
            }}
            style={{ background: activeTab === tab.id ? 'rgba(0,255,136,0.1)' : 'none', border: 'none', color: activeTab === tab.id ? '#00ff88' : '#888', fontSize: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '5px 12px', borderRadius: '12px' }}
          >
            <span style={{ fontSize: '18px' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Side Menu Drawer */}
      {showMenu && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.7)', zIndex: 100 }} onClick={() => setShowMenu(false)}>
          <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '85%', background: 'linear-gradient(135deg, #0a140a 0%, #0d1a0d 100%)', borderRight: '1px solid #1e3a24', boxShadow: '5px 0 20px rgba(0,0,0,0.5)', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div style={{ padding: '20px', borderBottom: '1px solid #1e3a24', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '48px', height: '48px', background: 'rgba(0,255,136,0.1)', border: '1px solid #00ff88', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px' }}>☢️</div>
              <div>
                <h2 style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#fff', textTransform: 'uppercase' }}>Nuclear</h2>
                <p style={{ margin: '3px 0 0', color: '#00ff88', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '2px' }}>Control Center</p>
              </div>
            </div>

            {/* Menu Content */}
            <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
              {/* MAIN Section */}
              <p style={{ color: '#00ff88', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '12px' }}>MAIN</p>
              {[
                { icon: '▦', label: 'Dashboard' },
                { icon: '📱', label: 'Devices' },
                { icon: '💬', label: 'Messages', active: true },
                { icon: '📡', label: 'Auto Token' },
                { icon: '⚙️', label: 'Settings' },
              ].map(item => (
                <div key={item.label} onClick={() => { setShowMenu(false); if (item.label === 'Settings') router.push('/settings'); }} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', background: item.active ? 'rgba(0,255,136,0.05)' : 'transparent', border: item.active ? '1px solid #00ff88' : '1px solid transparent', borderRadius: '12px', color: '#fff', cursor: 'pointer', marginBottom: '5px' }}>
                  <span style={{ fontSize: '18px' }}>{item.icon}</span>
                  <span style={{ fontSize: '16px' }}>{item.label}</span>
                </div>
              ))}

              {/* TOOLS Section */}
              <p style={{ color: '#00ff88', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '24px', marginBottom: '12px' }}>TOOLS</p>
              {[
                { icon: '🔗', label: 'Manage Links', badge: '1-Day Share' },
                { icon: '📤', label: 'All Sent SMS' },
                { icon: '✉️', label: 'Bulk SMS' },
                { icon: '📥', label: 'Export Data' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', color: '#fff', cursor: 'pointer', marginBottom: '5px', border: '1px solid transparent' }}>
                  <span style={{ fontSize: '18px' }}>{item.icon}</span>
                  <span style={{ fontSize: '16px', flex: 1 }}>{item.label}</span>
                  {item.badge && (
                    <span style={{ background: '#00ff88', color: '#000', padding: '2px 8px', borderRadius: '10px', fontSize: '10px', fontWeight: 'bold' }}>{item.badge}</span>
                  )}
                </div>
              ))}

              {/* ADVANCED Section */}
              <p style={{ color: '#00ff88', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '24px', marginBottom: '12px' }}>ADVANCED</p>
              {[
                { icon: '✦', label: 'Magic Clear' },
                { icon: '🔍', label: 'Magic Scan' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 20px', borderRadius: '12px', color: '#fff', cursor: 'pointer', marginBottom: '5px', border: '1px solid transparent' }}>
                  <span style={{ fontSize: '18px' }}>{item.icon}</span>
                  <span style={{ fontSize: '16px' }}>{item.label}</span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ padding: '15px 20px', borderTop: '1px solid #1e3a24', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button style={{ width: '32px', height: '32px', background: 'rgba(0,255,136,0.1)', border: '1px solid #00ff88', borderRadius: '50%', color: '#00ff88', cursor: 'pointer', fontSize: '16px' }}>?</button>
              <span style={{ background: 'rgba(0,255,136,0.1)', color: '#00ff88', padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 'bold' }}>🛡 v2.5 PRO</span>
              <button onClick={handleLogout} style={{ marginLeft: 'auto', width: '32px', height: '32px', background: 'rgba(255,68,68,0.1)', border: '1px solid #ff4444', borderRadius: '8px', color: '#ff4444', cursor: 'pointer', fontSize: '16px' }}>🚪</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
