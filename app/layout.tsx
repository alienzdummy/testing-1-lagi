import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'testing-1-lagi',
  description: 'testing testing',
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
