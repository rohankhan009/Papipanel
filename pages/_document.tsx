import { Html, Head, Main } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Courier+New:wght@400;700&display=swap" rel="stylesheet" />
        <meta name="theme-color" content="#000000" />
        <title>PAPI PANEL · E2E Encrypted Admin</title>
      </Head>
      <body>
        <Main />
      </body>
    </Html>
  );
}
