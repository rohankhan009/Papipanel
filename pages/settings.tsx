import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

export default function Settings() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('password');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSavePassword = () => {
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    toast.success('✓ Password updated successfully');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0a1f14 0%, #0d2818 100%)', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      {/* Top Nav */}
      <div style={{ background: 'rgba(10,31,20,0.9)', backdropFilter: 'blur(10px)', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid rgba(0,255,136,0.1)' }}>
        <button onClick={() => setActiveTab('dashboard')} style={{ padding: '6px 16px', background: activeTab === 'dashboard' ? '#00ff88' : 'transparent', color: activeTab === 'dashboard' ? '#000' : '#fff', border: activeTab === 'dashboard' ? '1px solid #00ff88' : 'none', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer' }}>Dashboard</button>
        <button onClick={() => setActiveTab('devices')} style={{ padding: '6px 16px', background: activeTab === 'devices' ? '#00ff88' : 'transparent', color: activeTab === 'devices' ? '#000' : '#fff', border: 'none', borderRadius: '20px', fontSize: '14px', cursor: 'pointer' }}>Devices</button>
        <div style={{ marginLeft: 'auto', padding: '6px 12px', background: 'rgba(0,255,136,0.1)', borderRadius: '20px', fontSize: '11px', color: '#00ff88' }}>● 377ms • 10s</div>
      </div>

      {/* Settings Modal */}
      <div style={{ padding: '20px 15px' }}>
        <div style={{ background: 'rgba(13,40,24,0.8)', backdropFilter: 'blur(10px)', border: '1px solid rgba(0,255,136,0.2)', borderRadius: '24px', padding: '24px', boxShadow: '0 0 40px rgba(0,255,136,0.1)' }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ width: '40px', height: '40px', background: 'rgba(0,255,136,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '12px' }}>
              <span style={{ fontSize: '20px' }}>⚙️</span>
            </div>
            <div style={{ flex: 1 }}>
              <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Control Center Settings</h2>
              <p style={{ margin: '4px 0 0', color: '#00ff88', fontSize: '11px' }}>Liquid Glass UI • System Configuration</p>
            </div>
            <button onClick={() => router.push('/dashboard')} style={{ width: '30px', height: '30px', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', color: '#fff', fontSize: '18px', cursor: 'pointer' }}>×</button>
          </div>

          {/* Sub Tabs */}
          <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.3)', borderRadius: '50px', padding: '5px', marginBottom: '25px' }}>
            <button onClick={() => setActiveTab('password')} style={{ flex: 1, padding: '8px', background: activeTab === 'password' ? 'rgba(0,255,136,0.2)' : 'transparent', color: activeTab === 'password' ? '#00ff88' : '#888', border: 'none', borderRadius: '50px', fontSize: '11px', cursor: 'pointer' }}>▶ TG Forwarding</button>
            <button onClick={() => setActiveTab('2fa')} style={{ flex: 1, padding: '8px', background: activeTab === '2fa' ? 'rgba(0,255,136,0.2)' : 'transparent', color: activeTab === '2fa' ? '#00ff88' : '#888', border: 'none', borderRadius: '50px', fontSize: '11px', cursor: 'pointer' }}>🛡 2FA Security</button>
            <button onClick={() => setActiveTab('database')} style={{ flex: 1, padding: '8px', background: activeTab === 'database' ? 'rgba(0,255,136,0.2)' : 'transparent', color: activeTab === 'database' ? '#00ff88' : '#888', border: 'none', borderRadius: '50px', fontSize: '11px', cursor: 'pointer' }}>🗄 Database</button>
          </div>

          {/* Password Change Form */}
          <h3 style={{ margin: '0 0 8px', fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}>Change Account Password</h3>
          <p style={{ margin: '0 0 20px', color: '#00ff88', fontSize: '11px' }}>Update your panel login password. Changes will immediately sync to Firebase credentials.</p>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', color: '#ccc' }}>Current Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                style={{ width: '100%', padding: '12px 40px 12px 14px', borderRadius: '14px', border: '1px solid rgba(0,255,136,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#888' }}>👁️</span>
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', color: '#ccc' }}>New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                style={{ width: '100%', padding: '12px 40px 12px 14px', borderRadius: '14px', border: '1px solid rgba(0,255,136,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#888' }}>👁️</span>
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '6px', fontSize: '12px', color: '#ccc' }}>Confirm New Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                style={{ width: '100%', padding: '12px 40px 12px 14px', borderRadius: '14px', border: '1px solid rgba(0,255,136,0.2)', background: 'rgba(0,0,0,0.3)', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
              />
              <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: '#888' }}>👁️</span>
            </div>
          </div>

          <button
            onClick={handleSavePassword}
            style={{ width: '100%', padding: '14px', background: 'linear-gradient(135deg, #00ff88 0%, #10e07a 100%)', color: '#0a1f14', border: 'none', borderRadius: '50px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 0 20px rgba(0,255,136,0.3)', textTransform: 'uppercase', letterSpacing: '1px' }}
          >
            ✓ SAVE NEW PASSWORD
          </button>
        </div>
      </div>

      {/* Bottom Nav */}
      <div style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: 'rgba(10,31,20,0.95)', backdropFilter: 'blur(10px)', borderTop: '1px solid rgba(0,255,136,0.1)', display: 'flex', justifyContent: 'space-around', padding: '10px 0' }}>
        {[
          { id: 'home', icon: '🏠', label: 'Home' },
          { id: 'devices', icon: '📱', label: 'Devices' },
          { id: 'quick', icon: '⚡', label: 'Quick' },
          { id: 'sms', icon: '💬', label: 'SMS' },
          { id: 'pulse', icon: '📊', label: 'Pulse' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => router.push('/dashboard')}
            style={{ background: 'none', border: 'none', color: tab.id === 'home' ? '#00ff88' : '#888', fontSize: '10px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <span style={{ fontSize: '18px' }}>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}
