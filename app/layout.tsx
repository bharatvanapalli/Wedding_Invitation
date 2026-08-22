import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Vijay & Saranya — Wedding Invitation',
  description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
  openGraph: {
    title: 'Vijay & Saranya — Wedding Invitation',
    description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Vijay & Saranya Wedding Invitation',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vijay & Saranya — Wedding Invitation',
    description: 'Together with our families, Vijay & Saranya joyfully request the honour of your presence and blessings at their Holy Marriage on August 27, 2026.',
    images: ['/og-image.png'],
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