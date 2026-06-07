import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Payment Gateway',
  description: 'Stripe payment gateway demo',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0 }}>{children}</body>
    </html>
  );
}
