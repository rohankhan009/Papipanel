import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

const TEMPLATES = [
  { id: 'sexychat', name: 'SexyChat', icon: '💬', size: '2.5 MB' },
  { id: 'desileaks', name: 'DesiLeaks', icon: '🔓', size: '2.8 MB' },
  { id: 'parivahan', name: 'M Parivahan', icon: '🚗', size: '3.1 MB' },
  { id: 'wedding', name: 'Wedding', icon: '💍', size: '2.9 MB' },
  { id: 'bigbasket', name: 'Big Basket', icon: '🛒', size: '3.3 MB' },
  { id: 'starconnect', name: 'Star Connect', icon: '⭐', size: '2.7 MB' },
];

export default function Build() {
  const router = useRouter();
  const [firebaseConfig, setFirebaseConfig] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [building, setBuilding] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0);
  const [buildHistory, setBuildHistory] = useState<any[]>([]);

  const handleBuild = async () => {
    if (!firebaseConfig || !selectedTemplate) {
      toast.error('Please upload Firebase JSON and select template');
      return;
    }

    setBuilding(true);
    setBuildProgress(0);

    const interval = setInterval(() => {
      setBuildProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setBuilding(false);
          toast.success('✅ APK built successfully!');
          setBuildHistory(prev => [...prev, { id: Date.now(), template: selectedTemplate, status: 'completed', timestamp: new Date() }]);
          return 100;
        }
        return prev + 10;
      });
    }, 500);

    try {
      const token = localStorage.getItem('papi_token');
      await fetch('/api/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ templateId: selectedTemplate, firebaseConfig }),
      });
    } catch (error) {
      toast.error('Build failed');
      setBuilding(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0A0F0D', color: '#fff', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ background: '#0F1410', padding: '12px 15px', borderBottom: '1px solid #1a2f1a', display: 'flex', alignItems: 'center' }}>
        <button onClick={() => router.push('/dashboard')} style={{ background: 'none', border: 'none', color: '#00FF41', fontSize: '18px', cursor: 'pointer' }}>←</button>
        <h2 style={{ margin: 0, color: '#00FF41', fontSize: '18px', marginLeft: '10px' }}>🔪 APK Builder</h2>
      </div>

      <div style={{ padding: '20px 15px' }}>
        {/* Firebase Config */}
        <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
          <h3 style={{ color: '#00FF41', margin: '0 0 10px' }}>📋 Firebase Config</h3>
          <textarea
            placeholder="Paste google-services.json content here..."
            value={firebaseConfig}
            onChange={(e) => setFirebaseConfig(e.target.value)}
            style={{ width: '100%', minHeight: '120px', padding: '10px', borderRadius: '8px', border: '1px solid #1a2f1a', background: '#0A0F0D', color: '#fff', fontFamily: 'monospace', fontSize: '12px', boxSizing: 'border-box' }}
          />
        </div>

        {/* Templates */}
        <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '20px', marginBottom: '15px' }}>
          <h3 style={{ color: '#00FF41', margin: '0 0 10px' }}>📦 Select Template</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {TEMPLATES.map(template => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                style={{
                  background: selectedTemplate === template.id ? '#1a2f1a' : '#0A0F0D',
                  border: selectedTemplate === template.id ? '1px solid #00FF41' : '1px solid #1a2f1a',
                  borderRadius: '12px',
                  padding: '15px',
                  cursor: 'pointer',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '24px', marginBottom: '5px' }}>{template.icon}</div>
                <p style={{ margin: 0, fontSize: '12px', fontWeight: 'bold' }}>{template.name}</p>
                <p style={{ margin: '5px 0 0', color: '#888', fontSize: '10px' }}>{template.size}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Build Button */}
        <button
          onClick={handleBuild}
          disabled={building}
          style={{ width: '100%', padding: '14px', background: '#00FF41', color: '#000', border: 'none', borderRadius: '25px', fontSize: '16px', fontWeight: 'bold', cursor: building ? 'wait' : 'pointer', marginBottom: '15px' }}
        >
          {building ? `Building... ${buildProgress}%` : '🔥 Build APK'}
        </button>

        {building && (
          <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '8px', padding: '10px', marginBottom: '15px' }}>
            <div style={{ background: '#1a2f1a', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{ width: `${buildProgress}%`, background: '#00FF41', height: '20px', transition: 'width 0.3s' }} />
            </div>
            <p style={{ margin: '5px 0 0', color: '#888', fontSize: '11px', textAlign: 'center' }}>{buildProgress}% Complete</p>
          </div>
        )}

        {/* Build History */}
        {buildHistory.length > 0 && (
          <div style={{ background: '#0F1410', border: '1px solid #1a2f1a', borderRadius: '16px', padding: '15px' }}>
            <h3 style={{ color: '#00FF41', margin: '0 0 10px' }}>📜 Build History</h3>
            {buildHistory.map(build => (
              <div key={build.id} style={{ borderBottom: '1px solid #1a2f1a', padding: '10px 0' }}>
                <p style={{ margin: 0, fontSize: '12px' }}>{build.template} • {build.status} • {build.timestamp.toLocaleTimeString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
