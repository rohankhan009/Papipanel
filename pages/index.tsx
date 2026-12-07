import { useEffect } from 'react';
import { useRouter } from 'next/router';

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('papi_token');
    if (token) {
      router.replace('/dashboard');
    } else {
      router.replace('/login');
    }
  }, [router]);

  return (
    <div style={{ minHeight: '100vh', background: '#0A0F0D', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ color: '#00FF41', fontSize: '24px' }}>PAPI PANEL</h1>
    </div>
  );
}
