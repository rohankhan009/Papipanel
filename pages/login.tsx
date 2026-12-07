import { useState } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';

export default function Login() {
  const router = useRouter();
  const [step, setStep] = useState<'credentials' | '2fa'>('credentials');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [twoFAToken, setTwoFAToken] = useState('');
  const [twoFAMethod, setTwoFAMethod] = useState<'google' | 'telegram'>('google');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('papi_token', data.token);
        toast.success('Login successful!');
        setTimeout(() => router.replace('/dashboard'), 100);
      } else {
        toast.error(data.error || 'Login failed');
      }
    } catch (error) {
      toast.error('Connection error');
    } finally {
      setLoading(false);
    }
  };

  const handle2FA = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/auth/2fa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, token: twoFAToken, method: twoFAMethod }),
      });
      const data = await response.json();
      if (data.success) {
        localStorage.setItem('papi_token', data.token);
        router.push('/dashboard');
        toast.success('2FA verified!');
      } else {
        toast.error(data.error || 'Invalid 2FA code');
      }
    } catch (error) {
      toast.error('Connection error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#FFE4E1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ background: '#FFC0CB', border: '2px solid #000', borderRadius: '20px', padding: '40px', width: '400px', maxWidth: '90%' }}>
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{ width: '60px', height: '60px', background: '#000', borderRadius: '12px', margin: '0 auto 15px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '30px', color: '#fff' }}>☢️</span>
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#000', margin: 0, letterSpacing: '1px' }}>PAPI PANEL</h1>
          <span style={{ display: 'inline-block', background: '#FF4081', color: '#fff', padding: '4px 16px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', border: '2px solid #000', marginTop: '8px' }}>CONTROL CENTER</span>
        </div>

        {step === 'credentials' ? (
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: '15px' }}>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>👤</span>
                <input
                  type="text"
                  placeholder="Username / Operator ID"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  style={{ width: '100%', padding: '12px 12px 12px 40px', borderRadius: '10px', border: '2px solid #000', background: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                  required
                />
              </div>
            </div>
            <div style={{ marginBottom: '20px' }}>
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}>🔒</span>
                <input
                  type="password"
                  placeholder="Master Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ width: '100%', padding: '12px 40px 12px 40px', borderRadius: '10px', border: '2px solid #000', background: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={loading}
              style={{ width: '100%', padding: '14px', background: '#FF4081', color: '#fff', border: '2px solid #000', borderRadius: '25px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '1px' }}
            >
              {loading ? '...' : 'SIGN IN'}
            </button>
          </form>
        ) : (
          <form onSubmit={handle2FA}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', background: '#FFE4E1', borderRadius: '10px', padding: '5px', border: '2px solid #000' }}>
              <button
                type="button"
                onClick={() => setTwoFAMethod('google')}
                style={{ flex: 1, padding: '10px', background: twoFAMethod === 'google' ? '#FF4081' : 'transparent', color: twoFAMethod === 'google' ? '#fff' : '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                🔐 Google Auth
              </button>
              <button
                type="button"
                onClick={() => setTwoFAMethod('telegram')}
                style={{ flex: 1, padding: '10px', background: twoFAMethod === 'telegram' ? '#FF4081' : 'transparent', color: twoFAMethod === 'telegram' ? '#fff' : '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                📱 Telegram OTP
              </button>
            </div>

            <p style={{ textAlign: 'center', color: '#666', fontSize: '12px', marginBottom: '15px' }}>
              {twoFAMethod === 'google' ? 'Enter the 6-digit code from Google Authenticator' : 'Enter the 6-digit OTP sent to your Telegram'}
            </p>

            <input
              type="text"
              placeholder="000000"
              value={twoFAToken}
              onChange={(e) => setTwoFAToken(e.target.value.replace(/\D/g, '').slice(0, 6))}
              maxLength={6}
              style={{ width: '100%', padding: '15px', borderRadius: '10px', border: '2px solid #FF4081', background: '#fff', fontSize: '24px', textAlign: 'center', letterSpacing: '8px', boxSizing: 'border-box', marginBottom: '20px' }}
              required
            />

            <button
              type="submit"
              disabled={loading}
              style={{ width: '100%', padding: '14px', background: '#FF4081', color: '#fff', border: '2px solid #000', borderRadius: '25px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}
            >
              {loading ? '...' : 'VERIFY & SIGN IN'}
            </button>

            <button
              type="button"
              onClick={() => setStep('credentials')}
              style={{ width: '100%', padding: '10px', background: 'transparent', color: '#000', border: 'none', fontSize: '14px', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
