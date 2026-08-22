export const metadata = {
  title: 'Saranya & Vijay - Wedding Invitation',
  description: 'Holy Marriage of Saranya & Vijay',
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
