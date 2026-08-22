import type { Metadata } from 'next';

const siteUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : 'https://wedding-invitation-vijay-saranya.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Vijay & Saranya — Wedding Invitation',
  description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
  openGraph: {
    title: 'Vijay & Saranya — Wedding Invitation',
    description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
    url: '/',
    siteName: 'Vijay & Saranya Wedding',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Vijay & Saranya Wedding Invitation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vijay & Saranya — Wedding Invitation',
    description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}