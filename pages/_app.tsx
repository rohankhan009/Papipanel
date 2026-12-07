import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0d0d0d',
            color: '#00ff00',
            border: '1px solid #00ff00',
            fontFamily: 'Courier New, monospace',
          },
        }}
      />
      <Component {...pageProps} />
    </>
  );
}
