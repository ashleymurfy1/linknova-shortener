import './globals.css';
import Script from 'next/script';

export const metadata = {
  title: 'LinkNova Shortener',
  description: 'Safelink shortener untuk monetisasi',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        {/* Kode Verifikasi Monetag */}
        <meta name="monetag" content="1815ccd911d4ee6734066164a07676a8" />
      </head>
      <body>
        {/* Skrip Iklan Onclick (Popunder) Monetag */}
        <Script id="monetag-onclick" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12270524',s.src='https://al5sm.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>

        {/* Skrip Iklan In-Page Push Monetag */}
        <Script id="monetag-inpage-push" strategy="afterInteractive">
          {`(function(s){s.dataset.zone='12270547',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`}
        </Script>

        {children}
      </body>
    </html>
  );
}
