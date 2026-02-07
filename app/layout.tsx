import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SecurityLearn - Security Education Platform',
  description: 'Comprehensive platform for learning cybersecurity through interactive tools and challenges',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-security-dark text-white">
        {children}
      </body>
    </html>
  );
}
