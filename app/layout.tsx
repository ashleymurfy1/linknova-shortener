import './globals.css';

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

        {/* Skrip Iklan Popunder Adsterra */}
        <script src="https://pl31879658.profitablerateecpnetwork.com/4f/bf/91/4fbf91988c1f25c73884bb487ee94.js"></script>
      </head>
      <body>
        {/* Skrip Iklan Social Bar Adsterra */}
        <script data-cfasync="false" src="https://brijmohan.org/14/61369f51f53aa1b77e21533250f4ac18.async"></script>

        {children}
      </body>
    </html>
  );
}
