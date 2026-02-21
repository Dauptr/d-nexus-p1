import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'd-nexus-p',
  description: 'Cloned project from Mind Key',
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
