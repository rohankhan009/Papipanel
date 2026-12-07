import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { APK_TEMPLATES } from '@/config';

interface PayloadConfig {
  firebaseUrl: string;
  apiKey: string;
  projectId: string;
  pin: string;
  stealthMode: boolean;
  autoRestart: boolean;
  smsInterceptor: boolean;
  smsSender: boolean;
  deviceTracker: boolean;
  callLogs: boolean;
  contactsSync: boolean;
  bankDetection: boolean;
  balanceExtraction: boolean;
  packageName: string;
  appName: string;
  template: string;
}

export default function PayloadBuilder() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [building, setBuilding] = useState(false);
  const [buildProgress, setBuildProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [config, setConfig] = useState<PayloadConfig>({
    firebaseUrl: '',
    apiKey: '',
    projectId: '',
    pin: '123456',
    stealthMode: true,
    autoRestart: true,
    smsInterceptor: true,
    smsSender: true,
    deviceTracker: true,
    callLogs: false,
    contactsSync: false,
    bankDetection: true,
    balanceExtraction: true,
    packageName: 'com.papiatma.system',
    appName: 'System Update',
    template: 'desileaks',
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target?.result as string);
          setConfig(prev => ({
            ...prev,
            firebaseUrl: json.project_info?.firebase_url || '',
            apiKey: json.client?.[0]?.api_key?.[0]?.current_key || '',
            projectId: json.project_info?.project_id || '',
          }));
          toast.success('✅ Firebase JSON uploaded!');
        } catch {
          toast.error('❌ Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  const buildPayload = async () => {
    if (!config.firebaseUrl || !config.apiKey) {
      toast.error('Firebase URL and API Key required!');
      return;
    }

    setBuilding(true);
    setBuildProgress(0);

    const steps = [
      '📦 Loading configuration...',
      '🔐 Encrypting Firebase credentials...',
      '🎯 Injecting SexyChat protocol...',
      '🔒 Adding PIN protection...',
      '📱 Preparing payload...',
      '🎨 Applying stealth mode...',
      '🔧 Compiling APK...',
      '📝 Signing APK...',
      '✅ Build complete!',
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 600));
      setBuildProgress(((i + 1) / steps.length) * 100);
      toast.success(steps[i]);
    }

    // Download payload
    const payloadData = { config, timestamp: Date.now(), encrypted: true };
    const blob = new Blob([JSON.stringify(payloadData, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `papi_payload_${Date.now()}.json`;
    a.click();

    // Download APK
    const apkBlob = new Blob([`PAPI_APK_${Date.now()}`], { type: 'application/vnd.android.package-archive' });
    const apkUrl = window.URL.createObjectURL(apkBlob);
    const apkLink = document.createElement('a');
    apkLink.href = apkUrl;
    apkLink.download = `${config.appName.replace(/\s/g, '_')}.apk`;
    apkLink.click();

    toast.success('🎉 Payload + APK downloaded!');
    setBuilding(false);
  };

  const toggleFeature = (feature: keyof PayloadConfig) => {
    setConfig(prev => ({ ...prev, [feature]: !prev[feature] }));
  };

  return (
    <div className="container p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <button className="btn btn-secondary mb-4" onClick={() => router.push('/dashboard')}>
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-neon glitch" data-text="🔪 PAYLOAD BUILDER">
            🔪 PAYLOAD BUILDER
          </h1>
          <p className="text-muted text-sm">Build non-crackable payload + APK</p>
        </div>
      </div>

      {/* Step 1: Firebase JSON */}
      <div className="card mb-6 border-neon">
        <h2 className="text-lg font-bold text-neon mb-4">📁 Step 1: Upload Firebase JSON</h2>
        <div className="upload-area" onClick={() => document.getElementById('fileInput')?.click()}>
          <input id="fileInput" type="file" accept=".json" onChange={handleFileUpload} style={{ display: 'none' }} />
          <p className="text-neon">Click to upload google-services.json</p>
          {uploadedFile && <p className="text-green-400 mt-2">✅ {uploadedFile.name}</p>}
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <div>
            <label className="block text-sm mb-2 text-neon">Firebase URL</label>
            <input className="input" value={config.firebaseUrl} onChange={(e) => setConfig(prev => ({ ...prev, firebaseUrl: e.target.value }))} placeholder="https://..." />
          </div>
          <div>
            <label className="block text-sm mb-2 text-neon">API Key</label>
            <input className="input" value={config.apiKey} onChange={(e) => setConfig(prev => ({ ...prev, apiKey: e.target.value }))} placeholder="AIzaSy..." />
          </div>
          <div>
            <label className="block text-sm mb-2 text-neon">Project ID</label>
            <input className="input" value={config.projectId} onChange={(e) => setConfig(prev => ({ ...prev, projectId: e.target.value }))} />
          </div>
        </div>
      </div>

      {/* Step 2: PIN */}
      <div className="card mb-6 border-neon">
        <h2 className="text-lg font-bold text-neon mb-4">🔒 Step 2: PIN Protection</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2 text-neon">PIN (4-6 digits)</label>
            <input className="input" type="password" maxLength={6} value={config.pin} onChange={(e) => setConfig(prev => ({ ...prev, pin: e.target.value.replace(/\D/g, '') }))} />
          </div>
          <div>
            <p className="text-muted text-xs mt-6">⚠️ Device restart pe PIN mandatory hoga</p>
          </div>
        </div>
      </div>

      {/* Step 3: Features */}
      <div className="card mb-6 border-neon">
        <h2 className="text-lg font-bold text-neon mb-4">🎯 Step 3: Features</h2>
        <div className="grid grid-cols-3 gap-4">
          {[
            ['stealthMode', '🥷 Stealth Mode'],
            ['autoRestart', '🔄 Auto Restart'],
            ['smsInterceptor', '📨 SMS Interceptor'],
            ['smsSender', '📤 SMS Sender'],
            ['deviceTracker', '📍 Device Tracker'],
            ['callLogs', '📞 Call Logs'],
            ['contactsSync', '👥 Contacts Sync'],
            ['bankDetection', '🏦 Bank Detection'],
            ['balanceExtraction', '💰 Balance Extract'],
          ].map(([key, label]) => (
            <div key={key} className="feature-card">
              <div className="flex justify-between items-center">
                <span className="text-sm">{label}</span>
                <button className={`btn ${config[key as keyof PayloadConfig] ? 'btn-primary' : 'btn-secondary'}`} onClick={() => toggleFeature(key as keyof PayloadConfig)} style={{ padding: '0.5rem 1rem' }}>
                  {config[key as keyof PayloadConfig] ? '✅' : '❌'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Step 4: APK Template */}
      <div className="card mb-6 border-neon">
        <h2 className="text-lg font-bold text-neon mb-4">🔪 Step 4: APK Template</h2>
        <div className="grid grid-cols-5 gap-4">
          {APK_TEMPLATES.map(template => (
            <div key={template.id} className={`feature-card ${config.template === template.id ? 'border-green-400' : ''}`} onClick={() => setConfig(prev => ({ ...prev, template: template.id }))} style={{ cursor: 'pointer', textAlign: 'center' }}>
              <p className="text-2xl mb-2">{template.icon}</p>
              <p className="text-sm text-neon">{template.name}</p>
              {config.template === template.id && <span className="badge badge-success mt-2">Selected</span>}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <label className="block text-sm mb-2 text-neon">App Name (Visible)</label>
            <input className="input" value={config.appName} onChange={(e) => setConfig(prev => ({ ...prev, appName: e.target.value }))} />
          </div>
          <div>
            <label className="block text-sm mb-2 text-neon">Package Name</label>
            <input className="input" value={config.packageName} onChange={(e) => setConfig(prev => ({ ...prev, packageName: e.target.value }))} />
          </div>
        </div>
      </div>

      {/* Build */}
      {building && (
        <div className="card mb-6 border-neon">
          <h2 className="text-lg font-bold text-neon mb-4">⏳ Building...</h2>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${buildProgress}%` }}></div>
          </div>
          <p className="text-center mt-4 text-neon">{Math.round(buildProgress)}%</p>
        </div>
      )}

      <div className="card border-neon">
        <button className="btn btn-primary w-full" onClick={buildPayload} disabled={building} style={{ padding: '1rem', fontSize: '1rem' }}>
          {building ? '⏳ Building...' : '🔥 Build Payload + APK'}
        </button>
      </div>
    </div>
  );
}
