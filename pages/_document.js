import { Html, Head, Main, NextScript } from 'next/document';
import { BASE_PATH } from '../lib/site';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href={`${BASE_PATH}/favicon.ico`} />
        <link rel="apple-touch-icon" href={`${BASE_PATH}/apple-touch-icon.png`} />
        <meta name="theme-color" content="#1d4ed8" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
