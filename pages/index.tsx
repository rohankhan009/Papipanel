import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content="0;url=/login" />
        <title>PAPI PANEL - Redirecting</title>
      </Head>
      <div className="min-h-screen flex items-center justify-center">
        <div className="matrix-bg"></div>
        <div className="text-center relative z-10">
          <h1 className="text-3xl font-bold text-neon glitch" data-text="PAPI PANEL">
            PAPI PANEL
          </h1>
          <p className="text-muted mt-4">⏳ Redirecting to login...</p>
          <a href="/login" className="text-neon underline mt-4 inline-block">
            Click here if not redirected
          </a>
        </div>
      </div>
    </>
  );
}
